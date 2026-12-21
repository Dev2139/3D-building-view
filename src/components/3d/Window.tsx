import React from 'react';
import { WallOpening } from '../../data/floorPlan';

interface WindowProps {
  opening: WallOpening;
  wallThickness: number;
}

export const Window: React.FC<WindowProps> = ({ opening, wallThickness }) => {
  const frameThick = 0.045;
  const frameDepth = wallThickness + 0.02;
  const innerW = opening.width - frameThick * 2;
  const innerH = opening.height - frameThick * 2;
  const panes = opening.width > 1.5 ? 3 : opening.width > 0.9 ? 2 : 1;

  return (
    <group position={[opening.offset + opening.width / 2, opening.sillHeight + opening.height / 2, 0]}>
      {/* Window Sill */}
      <mesh position={[0, -opening.height / 2 + 0.015, 0]} castShadow receiveShadow>
        <boxGeometry args={[opening.width + 0.04, 0.035, wallThickness + 0.06]} />
        <meshStandardMaterial color="#d6d3cd" roughness={0.5} />
      </mesh>

      {/* Top, Left, Right Frame */}
      <mesh position={[0, opening.height / 2 - frameThick / 2, 0]} castShadow>
        <boxGeometry args={[opening.width, frameThick, frameDepth]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[-opening.width / 2 + frameThick / 2, 0, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[opening.width / 2 - frameThick / 2, 0, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.55} roughness={0.35} />
      </mesh>

      {/* Vertical Mullions */}
      {panes > 1 &&
        Array.from({ length: panes - 1 }).map((_, idx) => {
          const x = -innerW / 2 + ((idx + 1) * innerW) / panes;
          return (
            <mesh key={idx} position={[x, 0, 0]} castShadow>
              <boxGeometry args={[0.032, innerH, frameDepth * 0.75]} />
              <meshStandardMaterial color="#3f3f46" metalness={0.55} roughness={0.35} />
            </mesh>
          );
        })}

      {/* Glazing Pane */}
      <mesh>
        <boxGeometry args={[innerW, innerH, 0.016]} />
        <meshPhysicalMaterial
          color="#cde6f2"
          transparent
          opacity={0.32}
          roughness={0.05}
          metalness={0.12}
          reflectivity={0.95}
        />
      </mesh>
    </group>
  );
};
