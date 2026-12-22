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

      {/* Sliding Track Bottom Rail */}
      <mesh position={[0, -opening.height / 2 + 0.036, 0]}>
        <boxGeometry args={[opening.width - 0.02, 0.014, frameDepth * 0.85]} />
        <meshStandardMaterial color="#71717a" metalness={0.75} roughness={0.28} wireframe={wireframe} />
      </mesh>

      {/* Mullions */}
      {panes > 1 &&
        Array.from({ length: panes - 1 }).map((_, idx) => {
          const x = -innerW / 2 + ((idx + 1) * innerW) / panes;
          return (
            <group key={idx} position={[x, 0, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.034, innerH, frameDepth * 0.78]} />
                <meshStandardMaterial color={frameColor} metalness={0.58} roughness={0.32} wireframe={wireframe} />
              </mesh>
              <mesh position={[0.018, -0.1, 0.02]}>
                <boxGeometry args={[0.016, 0.075, 0.016]} />
                <meshStandardMaterial color="#e4e4e7" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          );
        })}

      {/* Physical Glazing Pane */}
      <mesh>
        <boxGeometry args={[innerW, innerH, 0.016]} />
        <meshPhysicalMaterial
          color="#cde6f2"
          transparent
          opacity={0.28}
          roughness={0.04}
          metalness={0.14}
          reflectivity={0.96}
          envMapIntensity={1.5}
          depthWrite={false}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
};
