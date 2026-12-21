import React, { useMemo } from 'react';
import { FurnitureConfig } from '../../data/floorPlan';
import { getRugTexture } from '../../utils/textures';

export const LShapedSofa: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  // Exact L-orientation for Living Room bottom-left corner:
  // South wing extends along +X, West wing extends along -Z
  const seatColor = '#e2dcd2';
  const frameColor = '#cfc7bb';
  const cushionAccent1 = '#a68c72';
  const cushionAccent2 = '#7f8c7a';

  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* South Wing Base (along bottom wall) */}
      <mesh position={[0.45, 0.18, 0.56]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.28, 0.88]} />
        <meshStandardMaterial color={frameColor} roughness={0.86} />
      </mesh>
      {/* South Wing Backrest */}
      <mesh position={[0.45, 0.48, 0.91]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.56, 0.18]} />
        <meshStandardMaterial color={frameColor} roughness={0.86} />
      </mesh>
      {/* South Seat Cushions (4) */}
      {[-0.68, 0.08, 0.84, 1.58].map((cx, i) => (
        <mesh key={`sc-${i}`} position={[cx, 0.36, 0.52]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.14, 0.68]} />
          <meshStandardMaterial color={seatColor} roughness={0.9} />
        </mesh>
      ))}
      {/* South Back Cushions */}
      {[-0.68, 0.08, 0.84, 1.58].map((cx, i) => (
        <mesh key={`sb-${i}`} position={[cx, 0.55, 0.78]} rotation={[-0.14, 0, 0]} castShadow>
          <boxGeometry args={[0.7, 0.36, 0.15]} />
          <meshStandardMaterial color={seatColor} roughness={0.9} />
        </mesh>
      ))}

      {/* West Wing Base (along balcony sliding glass) */}
      <mesh position={[-0.78, 0.18, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.28, 2.24]} />
        <meshStandardMaterial color={frameColor} roughness={0.86} />
      </mesh>
      {/* West Wing Backrest */}
      <mesh position={[-1.13, 0.48, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 0.56, 2.24]} />
        <meshStandardMaterial color={frameColor} roughness={0.86} />
      </mesh>
      {/* West Seat Cushions */}
      {[-0.2, -0.96].map((cz, i) => (
        <mesh key={`wc-${i}`} position={[-0.74, 0.36, cz]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 0.14, 0.72]} />
          <meshStandardMaterial color={seatColor} roughness={0.9} />
        </mesh>
      ))}
      {/* West Back Cushions */}
      {[-0.2, -0.96].map((cz, i) => (
        <mesh key={`wb-${i}`} position={[-1.0, 0.55, cz]} rotation={[0, 0, -0.14]} castShadow>
          <boxGeometry args={[0.15, 0.36, 0.7]} />
          <meshStandardMaterial color={seatColor} roughness={0.9} />
        </mesh>
      ))}

      {/* Throw Pillows */}
      <mesh position={[-0.86, 0.52, 0.64]} rotation={[-0.2, 0.45, 0]} castShadow>
        <boxGeometry args={[0.32, 0.28, 0.1]} />
        <meshStandardMaterial color={cushionAccent1} roughness={0.85} />
      </mesh>
      <mesh position={[1.5, 0.52, 0.68]} rotation={[-0.2, -0.3, 0]} castShadow>
        <boxGeometry args={[0.32, 0.28, 0.1]} />
        <meshStandardMaterial color={cushionAccent2} roughness={0.85} />
      </mesh>
    </group>
  );
};

export const CoffeeTablePair: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Larger Coffee Table */}
      <group position={[0.14, 0, -0.06]}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.045, 0.52]} />
          <meshStandardMaterial color="#e7dfd3" roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.78, 0.32, 0.42]} />
          <meshStandardMaterial color="#4b3f35" roughness={0.65} wireframe={false} />
        </mesh>
      </group>
      {/* Nested Smaller Table */}
      <group position={[-0.28, 0, 0.16]}>
        <mesh position={[0, 0.29, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.64, 0.04, 0.42]} />
          <meshStandardMaterial color="#a07e60" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.14, 0]} castShadow>
          <boxGeometry args={[0.56, 0.26, 0.34]} />
          <meshStandardMaterial color="#27272a" roughness={0.4} metalness={0.5} />
        </mesh>
      </group>
    </group>
  );
};

export const AreaRug: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  const tex = useMemo(() => getRugTexture(), []);
  const w = config.dimensions?.width ?? 2.6;
  const d = config.dimensions?.depth ?? 1.9;

  return (
    <mesh position={config.position} rotation={[0, config.rotationY, 0]} receiveShadow>
      <boxGeometry args={[w, 0.015, d]} />
      <meshStandardMaterial map={tex} roughness={0.95} />
    </mesh>
  );
};

export const PottedPlant: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  const leafAngles = [0, 0.85, 1.7, 2.55, 3.4, 4.25, 5.1];
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Ceramic Planter Pot */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.15, 0.44, 18]} />
        <meshStandardMaterial color="#d8d2c7" roughness={0.65} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.03, 16]} />
        <meshStandardMaterial color="#4a3b2c" roughness={0.95} />
      </mesh>
      {/* Central Stems & Leaves */}
      {leafAngles.map((ang, i) => {
        const height = 0.55 + (i % 3) * 0.16;
        const tilt = 0.25 + (i % 2) * 0.18;
        return (
          <group key={i} position={[0, 0.42, 0]} rotation={[0, ang, 0]}>
            <mesh position={[0.08, height * 0.45, 0]} rotation={[0, 0, -tilt]} castShadow>
              <cylinderGeometry args={[0.01, 0.015, height, 6]} />
              <meshStandardMaterial color="#4c6b3c" roughness={0.8} />
            </mesh>
            <mesh
              position={[0.18, height * 0.85, 0]}
              rotation={[0.2, 0, -tilt * 1.4]}
              scale={[1.4, 0.45, 0.85]}
              castShadow
            >
              <sphereGeometry args={[0.12, 10, 8]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#4d7c43' : '#5e8c50'} roughness={0.72} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
