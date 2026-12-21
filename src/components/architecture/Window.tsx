import React from 'react';
import { WallOpening } from '../../types/property';

interface WindowProps {
  opening: WallOpening;
  wallThickness: number;
  frameColor: string;
  wireframe?: boolean;
}

export const Window: React.FC<WindowProps> = ({
  opening,
  wallThickness,
  frameColor,
  wireframe = false,
}) => {
  const frameThick = 0.048;
  const frameDepth = wallThickness + 0.024;
  const innerW = opening.width - frameThick * 2;
  const innerH = opening.height - frameThick * 2;
  const panes = opening.width > 1.6 ? 3 : opening.width > 0.9 ? 2 : 1;

  return (
    <group
      position={[
        opening.offset + opening.width / 2,
        opening.sillHeight + opening.height / 2,
        0,
      ]}
    >
      {/* Bevelled Architectural Stone Sill */}
      <mesh position={[0, -opening.height / 2 + 0.016, 0]} castShadow receiveShadow>
        <boxGeometry args={[opening.width + 0.06, 0.036, wallThickness + 0.075]} />
        <meshStandardMaterial color="#dbd6ce" roughness={0.42} wireframe={wireframe} />
      </mesh>

      {/* Outer Aluminum/Bronze Frame */}
      <mesh position={[0, opening.height / 2 - frameThick / 2, 0]} castShadow>
        <boxGeometry args={[opening.width, frameThick, frameDepth]} />
        <meshStandardMaterial color={frameColor} metalness={0.58} roughness={0.32} wireframe={wireframe} />
      </mesh>
      <mesh position={[-opening.width / 2 + frameThick / 2, 0, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color={frameColor} metalness={0.58} roughness={0.32} wireframe={wireframe} />
      </mesh>
      <mesh position={[opening.width / 2 - frameThick / 2, 0, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color={frameColor} metalness={0.58} roughness={0.32} wireframe={wireframe} />
      </mesh>

      {/* Mullions */}
      {panes > 1 &&
        Array.from({ length: panes - 1 }).map((_, idx) => {
          const x = -innerW / 2 + ((idx + 1) * innerW) / panes;
          return (
            <mesh key={idx} position={[x, 0, 0]} castShadow>
              <boxGeometry args={[0.034, innerH, frameDepth * 0.78]} />
              <meshStandardMaterial color={frameColor} metalness={0.58} roughness={0.32} wireframe={wireframe} />
            </mesh>
          );
        })}

      {/* Glazing Pane */}
      <mesh>
        <boxGeometry args={[innerW, innerH, 0.016]} />
        <meshPhysicalMaterial
          color="#cde6f2"
          transparent
          opacity={0.3}
          roughness={0.05}
          metalness={0.12}
          reflectivity={0.95}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
};
