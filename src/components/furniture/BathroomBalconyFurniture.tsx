import React from 'react';
import { FurnitureConfig } from '../../types/property';

export const ToiletBowl: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.56, -0.18]} castShadow receiveShadow>
      <boxGeometry args={[0.38, 0.38, 0.16]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.18} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.2, 0.04]} castShadow receiveShadow>
      <cylinderGeometry args={[0.16, 0.13, 0.4, 20]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.18} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.41, 0.06]} scale={[0.92, 0.35, 1.15]} castShadow>
      <cylinderGeometry args={[0.19, 0.16, 0.14, 22]} />
      <meshStandardMaterial color="#ffffff" roughness={0.16} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.76, -0.18]}>
      <cylinderGeometry args={[0.025, 0.025, 0.015, 12]} />
      <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
    </mesh>
  </group>
);

export const WashbasinVanity: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.68, 0.28, 0.46]} />
      <meshStandardMaterial color="#b39475" roughness={0.5} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.83, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.7, 0.035, 0.48]} />
      <meshStandardMaterial color="#f4f2ed" roughness={0.22} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.88, 0.02]} castShadow>
      <cylinderGeometry args={[0.19, 0.15, 0.11, 24]} />
      <meshStandardMaterial color="#ffffff" roughness={0.14} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.94, -0.14]} castShadow>
      <cylinderGeometry args={[0.014, 0.016, 0.18, 12]} />
      <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
    </mesh>
    {/* Backlit Mirror */}
    <mesh position={[0, 1.48, -0.225]}>
      <boxGeometry args={[0.64, 0.82, 0.01]} />
      <meshStandardMaterial color="#fff7e6" emissive="#ffebc2" emissiveIntensity={0.28} />
    </mesh>
    <mesh position={[0, 1.48, -0.215]} castShadow>
      <boxGeometry args={[0.58, 0.76, 0.02]} />
      <meshStandardMaterial color="#dce8ef" metalness={0.94} roughness={0.06} />
    </mesh>
  </group>
);

export const ShowerEnclosure: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.025, 0]} receiveShadow>
      <boxGeometry args={[0.76, 0.05, 0.76]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.35} wireframe={wireframe} />
    </mesh>
    <mesh position={[-0.37, 1.05, 0.1]} castShadow>
      <boxGeometry args={[0.018, 2.05, 0.56]} />
      <meshPhysicalMaterial
        color="#d8ecf2"
        transparent
        opacity={0.3}
        roughness={0.06}
        metalness={0.1}
        wireframe={wireframe}
      />
    </mesh>
    <mesh position={[0, 1.35, -0.28]}>
      <cylinderGeometry args={[0.014, 0.014, 1.5, 10]} />
      <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
    </mesh>
    <mesh position={[0, 2.1, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.28, 10]} />
      <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
    </mesh>
    <mesh position={[0, 2.08, 0]}>
      <cylinderGeometry args={[0.11, 0.11, 0.018, 22]} />
      <meshStandardMaterial color="#e4e4e7" metalness={0.92} roughness={0.16} />
    </mesh>
    {/* Chrome Towel Holder & Folded Towel */}
    <mesh position={[0.34, 1.15, -0.16]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.01, 0.01, 0.38, 10]} />
      <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
    </mesh>
    <mesh position={[0.34, 1.04, -0.16]} castShadow>
      <boxGeometry args={[0.05, 0.24, 0.28]} />
      <meshStandardMaterial color="#f5f3ef" roughness={0.9} />
    </mesh>
  </group>
);

export const BalconyChair: React.FC<{ config: FurnitureConfig; wireframe?: boolean }> = ({
  config,
  wireframe = false,
}) => {
  const cushionCol = config.color ?? '#ece5da';
  return (
    <group>
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.66, 0.1, 0.66]} />
        <meshStandardMaterial color="#8f6c4f" roughness={0.62} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.44, 0.02]} castShadow>
        <boxGeometry args={[0.6, 0.08, 0.58]} />
        <meshStandardMaterial color={cushionCol} roughness={0.88} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.68, -0.26]} rotation={[-0.22, 0, 0]} castShadow>
        <boxGeometry args={[0.64, 0.48, 0.1]} />
        <meshStandardMaterial color={cushionCol} roughness={0.88} wireframe={wireframe} />
      </mesh>
      {[
        [-0.28, 0.18, -0.28],
        [0.28, 0.18, -0.28],
        [-0.28, 0.18, 0.28],
        [0.28, 0.18, 0.28],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.022, 0.018, 0.36, 10]} />
          <meshStandardMaterial color="#4a3728" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
};

export const AccentChair: React.FC<{ config: FurnitureConfig; wireframe?: boolean }> = ({
  config,
  wireframe = false,
}) => {
  const seatCol = config.color ?? '#dfd6c8';
  return (
    <group>
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.36, 0.34, 0.14, 24]} />
        <meshPhysicalMaterial color={seatCol} roughness={0.88} sheen={0.35} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.62, -0.22]} rotation={[-0.18, 0, 0]} castShadow>
        <boxGeometry args={[0.62, 0.46, 0.14]} />
        <meshPhysicalMaterial color={seatCol} roughness={0.88} sheen={0.35} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.14, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.26, 12]} />
        <meshStandardMaterial color="#27272a" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.025, 22]} />
        <meshStandardMaterial color="#27272a" metalness={0.75} roughness={0.28} />
      </mesh>
    </group>
  );
};

export const BalconyTable: React.FC<{ config: FurnitureConfig; wireframe?: boolean }> = ({
  config,
  wireframe = false,
}) => {
  const topCol = config.color ?? '#e5ded3';
  return (
    <group>
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.035, 24]} />
        <meshStandardMaterial color={topCol} roughness={0.38} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.26, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.5, 12]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.62} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.025, 20]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.62} roughness={0.32} />
      </mesh>
      {/* Ceramic Coffee Mug */}
      <mesh position={[0.06, 0.57, 0.04]} castShadow>
        <cylinderGeometry args={[0.032, 0.028, 0.065, 12]} />
        <meshStandardMaterial color="#fafaf9" roughness={0.3} />
      </mesh>
    </group>
  );
};
