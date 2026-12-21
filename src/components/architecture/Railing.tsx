import React from 'react';
import { RailingConfig } from '../../types/property';

export const Railing: React.FC<{ railing: RailingConfig; wireframe?: boolean }> = ({
  railing,
  wireframe = false,
}) => {
  const dx = railing.end[0] - railing.start[0];
  const dz = railing.end[1] - railing.start[1];
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dz, dx);
  const midX = (railing.start[0] + railing.end[0]) / 2;
  const midZ = (railing.start[1] + railing.end[1]) / 2;
  const h = railing.height;
  const postCount = Math.max(2, Math.round(len / 1.1) + 1);

  return (
    <group position={[midX, 0, midZ]} rotation={[0, -angle, 0]}>
      <mesh position={[0, h, 0]} castShadow>
        <boxGeometry args={[len, 0.045, 0.06]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.68} roughness={0.28} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[len, 0.03, 0.04]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.68} roughness={0.28} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, h * 0.52, 0]}>
        <boxGeometry args={[len - 0.04, h - 0.14, 0.016]} />
        <meshPhysicalMaterial
          color="#cde6f0"
          transparent
          opacity={0.34}
          roughness={0.06}
          metalness={0.1}
          wireframe={wireframe}
        />
      </mesh>
      {Array.from({ length: postCount }).map((_, idx) => {
        const px = -len / 2 + (idx / (postCount - 1)) * len;
        return (
          <mesh key={idx} position={[px, h / 2, 0]} castShadow>
            <boxGeometry args={[0.04, h, 0.045]} />
            <meshStandardMaterial color="#27272a" metalness={0.72} roughness={0.28} wireframe={wireframe} />
          </mesh>
        );
      })}
    </group>
  );
};
