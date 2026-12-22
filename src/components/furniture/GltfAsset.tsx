import React, { Component, Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { MODEL_REGISTRY } from '../../data/assetRegistry';

interface ErrorBoundaryState {
  hasError: boolean;
}

class GltfErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface GltfInnerProps {
  modelId: string;
  targetDimensions?: { width?: number; depth?: number; height?: number };
  tintColor?: string;
  roughnessOverride?: number;
  metalnessOverride?: number;
  wireframe?: boolean;
  spinYSpeed?: number;
  groundToZero?: boolean;
}

const GltfInner: React.FC<GltfInnerProps> = ({
  modelId,
  targetDimensions,
  tintColor,
  roughnessOverride,
  metalnessOverride,
  wireframe = false,
  spinYSpeed = 0,
  groundToZero = true,
}) => {
  const entry = MODEL_REGISTRY[modelId];
  const { scene } = useGLTF(entry.url);
  const spinRef = useRef<THREE.Group>(null);

  const { clonedScene, scaleVec, offsetVec } = useMemo(() => {
    const clone = scene.clone(true);

    // Clone materials so per-instance color/roughness edits never mutate cached GLTF materials
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else if (mesh.material) {
          mesh.material = mesh.material.clone();
        }
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const tgtW = targetDimensions?.width ?? entry.defaultDimensions.width;
    const tgtD = targetDimensions?.depth ?? entry.defaultDimensions.depth;
    const tgtH = targetDimensions?.height ?? entry.defaultDimensions.height;

    const sx = size.x > 0.001 ? tgtW / size.x : 1;
    const sy = size.y > 0.001 ? tgtH / size.y : 1;
    const sz = size.z > 0.001 ? tgtD / size.z : 1;

    // Preserve natural aspect ratio if uniform fit requested, or fit target footprint
    const offset = new THREE.Vector3(
      -center.x * sx,
      groundToZero ? -box.min.y * sy : -center.y * sy,
      -center.z * sz
    );

    return {
      clonedScene: clone,
      scaleVec: [sx, sy, sz] as [number, number, number],
      offsetVec: [offset.x, offset.y, offset.z] as [number, number, number],
    };
  }, [scene, entry.defaultDimensions, targetDimensions?.width, targetDimensions?.depth, targetDimensions?.height, groundToZero]);

  // Apply optional tint / PBR overrides / wireframe cleanly
  useMemo(() => {
    clonedScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if (m && (m as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
            const std = m as THREE.MeshStandardMaterial;
            std.wireframe = wireframe;
            if (tintColor) {
              std.color.lerp(new THREE.Color(tintColor), 0.55);
            }
            if (roughnessOverride !== undefined) std.roughness = roughnessOverride;
            if (metalnessOverride !== undefined) std.metalness = metalnessOverride;
            std.needsUpdate = true;
          }
        }
      }
    });
  }, [clonedScene, tintColor, roughnessOverride, metalnessOverride, wireframe]);

  useFrame((_, delta) => {
    if (spinRef.current && Math.abs(spinYSpeed) > 0.001) {
      spinRef.current.rotation.y += spinYSpeed * Math.min(delta, 0.05);
    }
  });

  return (
    <group ref={spinRef}>
      <primitive object={clonedScene} position={offsetVec} scale={scaleVec} />
    </group>
  );
};

interface GltfAssetProps extends GltfInnerProps {
  fallback: React.ReactNode;
}

export const GltfAsset: React.FC<GltfAssetProps> = ({ fallback, ...props }) => {
  const entry = MODEL_REGISTRY[props.modelId];
  if (!entry) return <>{fallback}</>;

  return (
    <GltfErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GltfInner {...props} />
      </Suspense>
    </GltfErrorBoundary>
  );
};
