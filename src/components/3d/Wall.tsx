import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { FLOOR_PLAN, WallConfig } from '../../data/floorPlan';
import { useApartmentStore } from '../../store/useApartmentStore';
import { getWallPlasterBump } from '../../utils/textures';
import { Door } from './Door';
import { Window } from './Window';

interface WallProps {
  wall: WallConfig;
  wallColor: string;
}

export const Wall: React.FC<WallProps> = ({ wall, wallColor }) => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const smartWallCutaway = useApartmentStore((s) => s.smartWallCutaway);
  const showCeiling = useApartmentStore((s) => s.showCeiling);
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const { camera } = useThree();

  const wallHeight = wall.height ?? FLOOR_PLAN.wallHeight;

  const { length, angle, geometry, midpoint, normal } = useMemo(() => {
    const dx = wall.end[0] - wall.start[0];
    const dz = wall.end[1] - wall.start[1];
    const len = Math.hypot(dx, dz);
    const ang = Math.atan2(dz, dx);

    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(len, 0);
    shape.lineTo(len, wallHeight);
    shape.lineTo(0, wallHeight);
    shape.closePath();

    // Carve real geometric holes for doors and windows
    for (const op of wall.openings) {
      const x0 = Math.max(0.01, op.offset);
      const x1 = Math.min(len - 0.01, op.offset + op.width);
      const y0 = Math.max(0, op.sillHeight);
      const y1 = Math.min(wallHeight - 0.02, op.sillHeight + op.height);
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

    // Normalize UV scale so plaster bump maps cleanly
    const pos = extrudeGeo.attributes.position;
    const uv = extrudeGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, pos.getX(i) * 0.4, pos.getY(i) * 0.4);
    }
    extrudeGeo.computeVertexNormals();

    const mid = new THREE.Vector3(
      (wall.start[0] + wall.end[0]) / 2,
      wallHeight * 0.5,
      (wall.start[1] + wall.end[1]) / 2
    );

    // Perpendicular unit normal in XZ plane
    const nx = -dz / (len || 1);
    const nz = dx / (len || 1);

    return {
      length: len,
      angle: ang,
      geometry: extrudeGeo,
      midpoint: mid,
      normal: new THREE.Vector3(nx, 0, nz),
    };
  }, [wall, wallHeight]);

  const bumpMap = useMemo(() => getWallPlasterBump(), []);

  // Smart cutaway: subtly fade outer walls between camera and apartment center
  useFrame((_, delta) => {
    if (!matRef.current) return;

    let targetOpacity = 1.0;
    if (
      smartWallCutaway &&
      viewMode === 'isometric' &&
      !showCeiling &&
      wall.kind === 'exterior'
    ) {
      // Check if wall lies on the camera-facing side of the apartment center
      const toCam = new THREE.Vector3().subVectors(camera.position, midpoint);
      const centerToWall = midpoint.clone().setY(0);
      // Outward normal points away from origin (apartment center ~0,0)
      const outwardDot = normal.dot(centerToWall);
      const outwardNormal = outwardDot >= 0 ? normal : normal.clone().negate();
      const camFacing = outwardNormal.dot(toCam.clone().setY(0).normalize());

      // When camera is looking through an exterior wall toward the interior
      if (camFacing > 0.3 && camera.position.y < 16.5) {
        targetOpacity = 0.2;
      }
    }

    const nextOpacity = THREE.MathUtils.lerp(
      matRef.current.opacity,
      targetOpacity,
      Math.min(1, delta * 8)
    );
    matRef.current.opacity = nextOpacity;
    matRef.current.transparent = nextOpacity < 0.98;
    matRef.current.depthWrite = nextOpacity > 0.85;
  });

  if (length < 0.01) return null;

  const isGlassPartition = wall.kind === 'glass-partition';
  const effectiveWallColor = isGlassPartition ? '#dce3e6' : wallColor;

  return (
    <group position={[wall.start[0], 0, wall.start[1]]} rotation={[0, -angle, 0]}>
      <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          ref={matRef}
          color={effectiveWallColor}
          roughness={0.86}
          metalness={0.02}
          bumpMap={bumpMap}
          bumpScale={0.004}
          transparent={false}
          opacity={1}
        />
      </mesh>

      {/* Subtle architectural dark-grey wall cap for clean floor-plan readability */}
      <mesh position={[length / 2, wallHeight + 0.004, 0]} receiveShadow>
        <boxGeometry args={[length, 0.008, wall.thickness + 0.004]} />
        <meshStandardMaterial color="#57534e" roughness={0.7} />
      </mesh>

      {/* Render interactive Doors & Windows inside this wall's openings */}
      {wall.openings.map((opening) => {
        if (opening.type === 'window') {
          return (
            <Window
              key={opening.id}
              opening={opening}
              wallThickness={wall.thickness}
            />
          );
        }
        return (
          <Door
            key={opening.id}
            opening={opening}
            wallThickness={wall.thickness}
          />
        );
      })}
    </group>
  );
};
