import React from 'react';
import { FurnitureConfig } from '../../data/floorPlan';

export const ToiletBowl: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Cistern Tank */}
      <mesh position={[0, 0.56, -0.18]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.38, 0.16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.2} />
      </mesh>
      {/* Pedestal */}
      <mesh position={[0, 0.2, 0.04]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.13, 0.4, 18]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.2} />
      </mesh>
      {/* Bowl Rim & Lid */}
      <mesh position={[0, 0.41, 0.06]} scale={[0.92, 0.35, 1.15]} castShadow>
        <cylinderGeometry args={[0.19, 0.16, 0.14, 20]} />
        <meshStandardMaterial color="#ffffff" roughness={0.18} />
      </mesh>
      {/* Chrome Flush Button */}
      <mesh position={[0, 0.76, -0.18]}>
        <cylinderGeometry args={[0.025, 0.025, 0.015, 12]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
};

export const WashbasinVanity: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Floating Vanity Counter */}
      <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.68, 0.28, 0.46]} />
        <meshStandardMaterial color="#b39475" roughness={0.5} />
      </mesh>
      {/* Stone Top */}
      <mesh position={[0, 0.83, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.035, 0.48]} />
        <meshStandardMaterial color="#f4f2ed" roughness={0.22} />
      </mesh>
      {/* Ceramic Counter Basin */}
      <mesh position={[0, 0.88, 0.02]} castShadow>
        <cylinderGeometry args={[0.19, 0.15, 0.11, 22]} />
        <meshStandardMaterial color="#ffffff" roughness={0.15} />
      </mesh>
      {/* Chrome Faucet */}
      <mesh position={[0, 0.94, -0.14]} castShadow>
        <cylinderGeometry args={[0.014, 0.016, 0.18, 10]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Mirror */}
      <mesh position={[0, 1.48, -0.22]} castShadow>
        <boxGeometry args={[0.6, 0.78, 0.025]} />
        <meshStandardMaterial color="#dce8ef" metalness={0.92} roughness={0.08} />
      </mesh>
    </group>
  );
};

export const ShowerEnclosure: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Raised Wet Tray */}
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <boxGeometry args={[0.76, 0.05, 0.76]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.35} />
      </mesh>
      {/* Frameless Glass Partition */}
      <mesh position={[-0.37, 1.05, 0.1]} castShadow>
        <boxGeometry args={[0.018, 2.05, 0.56]} />
        <meshPhysicalMaterial
          color="#d8ecf2"
          transparent
          opacity={0.3}
          roughness={0.06}
          metalness={0.1}
        />
      </mesh>
      {/* Chrome Shower Column & Rain Head */}
      <mesh position={[0, 1.35, -0.28]}>
        <cylinderGeometry args={[0.014, 0.014, 1.5, 10]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 2.1, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.28, 10]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 2.08, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.018, 20]} />
        <meshStandardMaterial color="#e4e4e7" metalness={0.9} roughness={0.18} />
      </mesh>
    </group>
  );
};

export const BalconyChair: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Lounge Seat Base */}
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.66, 0.1, 0.66]} />
        <meshStandardMaterial color="#8f6c4f" roughness={0.65} />
      </mesh>
      {/* Cushion */}
      <mesh position={[0, 0.44, 0.02]} castShadow>
        <boxGeometry args={[0.6, 0.08, 0.58]} />
        <meshStandardMaterial color="#ece5da" roughness={0.88} />
      </mesh>
      {/* Angled Backrest */}
      <mesh position={[0, 0.68, -0.26]} rotation={[-0.22, 0, 0]} castShadow>
        <boxGeometry args={[0.64, 0.48, 0.1]} />
        <meshStandardMaterial color="#ece5da" roughness={0.88} />
      </mesh>
      {/* Legs */}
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

export const BalconyTable: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.035, 24]} />
        <meshStandardMaterial color="#e5ded3" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.26, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.5, 12]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.025, 20]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
};
