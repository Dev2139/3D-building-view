import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { WallConfig, WallMaterialId } from '../../types/property';
import { WALL_MATERIALS } from '../../data/materials';
import { useApartmentStore } from '../../store/useApartmentStore';
import { useWallPbrMaps } from '../../hooks/usePbrMaps';
import { getWallBumpTexture } from '../../utils/textures';
import { Door } from './Door';
import { Window } from './Window';

interface WallProps {
  wall: WallConfig;
  defaultWallHeight: number;
  wallColor: string;
  wallMaterialId: WallMaterialId;
  doorFinishColor: string;
  windowFrameColor: string;
  wireframe?: boolean;
}

export const Wall: React.FC<WallProps> = ({
  wall,
  defaultWallHeight,
  wallColor,
  wallMaterialId,
  doorFinishColor,
  windowFrameColor,
  wireframe = false,
}) => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const cutawayMode = useApartmentStore((s) => s.cutawayMode);
  const dollhouseWallHeightScale = useApartmentStore((s) => s.dollhouseWallHeightScale);
  const showCeiling = useApartmentStore((s) => s.showCeiling);
  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);
  const addMeasurementPoint = useApartmentStore((s) => s.addMeasurementPoint);

  const meshRef = useRef<THREE.Mesh>(null);
  const capRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const { camera } = useThree();

  const fullHeight = wall.height ?? defaultWallHeight;
  const isHalfHeight = cutawayMode === 'half-height' && wall.kind !== 'parapet';
  const isDollhouse = viewMode === 'dollhouse' && wall.kind !== 'parapet';
  const effectiveHeight = isHalfHeight
    ? Math.min(fullHeight, 1.32)
    : isDollhouse
    ? Math.max(1.05, fullHeight * dollhouseWallHeightScale)
    : fullHeight;

  const { length, angle, geometry, midpoint, normal, skirtingSegments } = useMemo(() => {
    const dx = wall.end[0] - wall.start[0];
    const dz = wall.end[1] - wall.start[1];
    const len = Math.hypot(dx, dz);
    const ang = Math.atan2(dz, dx);

    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(len, 0);
    shape.lineTo(len, effectiveHeight);
    shape.lineTo(0, effectiveHeight);
    shape.closePath();

    for (const op of wall.openings) {
      const x0 = Math.max(0.01, op.offset);
      const x1 = Math.min(len - 0.01, op.offset + op.width);
      const y0 = Math.max(0, op.sillHeight);
      const y1 = Math.min(effectiveHeight - 0.02, op.sillHeight + op.height);
      if (x1 > x0 && y1 > y0) {
        const hole = new THREE.Path();
        hole.moveTo(x0, y0);
        hole.lineTo(x1, y0);
        hole.lineTo(x1, y1);
        hole.lineTo(x0, y1);
        hole.closePath();
        shape.holes.push(hole);
      }
    }

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: wall.thickness,
      bevelEnabled: false,
      curveSegments: 1,
    });
    extrudeGeo.translate(0, 0, -wall.thickness / 2);

    const pos = extrudeGeo.attributes.position;
    const uv = extrudeGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, pos.getX(i) * 0.4, pos.getY(i) * 0.4);
    }
    extrudeGeo.computeVertexNormals();

    // Skirting board segments skipping door openings
    const skirts: { xCenter: number; width: number }[] = [];
    const sortedOps = [...wall.openings]
      .filter((o) => o.sillHeight < 0.1)
      .sort((a, b) => a.offset - b.offset);
    let cursor = 0;
    for (const op of sortedOps) {
      if (op.offset - cursor > 0.05) {
        skirts.push({ xCenter: (cursor + op.offset) / 2, width: op.offset - cursor });
      }
      cursor = Math.max(cursor, op.offset + op.width);
    }
    if (len - cursor > 0.05) {
      skirts.push({ xCenter: (cursor + len) / 2, width: len - cursor });
    }

    const mid = new THREE.Vector3(
      (wall.start[0] + wall.end[0]) / 2,
      effectiveHeight * 0.5,
      (wall.start[1] + wall.end[1]) / 2
    );

    const nx = -dz / (len || 1);
    const nz = dx / (len || 1);

    return {
      length: len,
      angle: ang,
      geometry: extrudeGeo,
      midpoint: mid,
      normal: new THREE.Vector3(nx, 0, nz),
      skirtingSegments: skirts,
    };
  }, [wall, effectiveHeight]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const bumpMap = useMemo(() => getWallBumpTexture(wallMaterialId), [wallMaterialId]);
  const wallPbrMaps = useWallPbrMaps(wallMaterialId, graphicsPreset);
  const matSpec = WALL_MATERIALS.find((m) => m.id === wallMaterialId) ?? WALL_MATERIALS[0];
  const hasRealNormal = Boolean(wallPbrMaps.normalMap);

  useFrame((_, delta) => {
    if (!matRef.current || !meshRef.current) return;

    let targetOpacity = 1.0;
    let shouldHide = false;

    const canCutaway =
      viewMode !== 'walkthrough' &&
      viewMode !== 'top' &&
      !showCeiling &&
      wall.kind === 'exterior' &&
      (cutawayMode === 'smart-transparent' || cutawayMode === 'camera-hide');

    if (canCutaway) {
      const toCam = new THREE.Vector3().subVectors(camera.position, midpoint);
      const centerToWall = midpoint.clone().setY(0);
      const outwardDot = normal.dot(centerToWall);
      const outwardNormal = outwardDot >= 0 ? normal : normal.clone().negate();
      const camFacing = outwardNormal.dot(toCam.clone().setY(0).normalize());

      if (camFacing > 0.3 && camera.position.y < 18) {
        if (cutawayMode === 'camera-hide') {
          shouldHide = true;
          targetOpacity = 0;
        } else {
          targetOpacity = 0.2;
        }
      }
    }

    const nextOpacity = THREE.MathUtils.lerp(
      matRef.current.opacity,
      targetOpacity,
      Math.min(1, delta * 9)
    );
    matRef.current.opacity = nextOpacity;
    matRef.current.transparent = nextOpacity < 0.98;
    matRef.current.depthWrite = nextOpacity > 0.85;
    meshRef.current.visible = !shouldHide && nextOpacity > 0.03;
    if (capRef.current) capRef.current.visible = meshRef.current.visible;
  });

  if (length < 0.01) return null;

  const isGlassPartition = wall.kind === 'glass-partition';
  const effectiveWallColor = isGlassPartition ? '#dce3e6' : wallColor;

  return (
    <group position={[wall.start[0], 0, wall.start[1]]} rotation={[0, -angle, 0]}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        castShadow
        receiveShadow
        onClick={(e) => {
          if (viewMode === 'measurement') {
            e.stopPropagation();
            addMeasurementPoint([e.point.x, Math.max(0.02, e.point.y), e.point.z]);
          }
        }}
      >
        <meshStandardMaterial
          ref={matRef}
          color={effectiveWallColor}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          envMapIntensity={0.42}
          normalMap={wallPbrMaps.normalMap}
          normalScale={new THREE.Vector2(0.38, 0.38)}
          roughnessMap={wallPbrMaps.roughnessMap}
          bumpMap={hasRealNormal ? null : bumpMap}
          bumpScale={hasRealNormal ? 0 : wallMaterialId === 'wood-panel' ? 0.015 : 0.006}
          wireframe={wireframe}
          transparent={false}
          opacity={1}
        />
      </mesh>

      {/* Architectural Wall Cap */}
      <mesh ref={capRef} position={[length / 2, effectiveHeight + 0.004, 0]} receiveShadow>
        <boxGeometry args={[length, 0.008, wall.thickness + 0.004]} />
        <meshStandardMaterial color="#3f3b37" roughness={0.68} wireframe={wireframe} />
      </mesh>

      {/* Skirting Boards along floor edge with crisp shadow-reveal trim */}
      {wall.kind !== 'parapet' &&
        !isGlassPartition &&
        skirtingSegments.map((seg, i) => (
          <group key={i} position={[seg.xCenter, 0, 0]}>
            <mesh position={[0, 0.048, 0]} receiveShadow>
              <boxGeometry args={[seg.width, 0.088, wall.thickness + 0.018]} />
              <meshStandardMaterial color="#c9c1b5" roughness={0.48} wireframe={wireframe} />
            </mesh>
            <mesh position={[0, 0.007, 0]} receiveShadow>
              <boxGeometry args={[seg.width, 0.014, wall.thickness + 0.022]} />
              <meshStandardMaterial color="#4a453f" roughness={0.55} wireframe={wireframe} />
            </mesh>
          </group>
        ))}

      {/* Doors & Windows inside geometric openings */}
      {wall.openings.map((opening) => {
        if (opening.sillHeight >= effectiveHeight - 0.1) return null;
        if (opening.type === 'window') {
          return (
            <Window
              key={opening.id}
              opening={opening}
              wallThickness={wall.thickness}
              frameColor={windowFrameColor}
              wireframe={wireframe}
            />
          );
        }
        return (
          <Door
            key={opening.id}
            opening={opening}
            wallThickness={wall.thickness}
            doorFinishColor={doorFinishColor}
            windowFrameColor={windowFrameColor}
            wireframe={wireframe}
          />
        );
      })}
    </group>
  );
};
