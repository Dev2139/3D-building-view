import React from 'react';
import { FurnitureConfig } from '../../data/floorPlan';

const DiningChair: React.FC<{ position: [number, number, number]; rotationY: number }> = ({
  position,
  rotationY,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Seat cushion */}
    <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.42, 0.06, 0.42]} />
      <meshStandardMaterial color="#d8cfc3" roughness={0.82} />
    </mesh>
    {/* Backrest */}
    <mesh position={[0, 0.72, -0.19]} rotation={[-0.08, 0, 0]} castShadow>
      <boxGeometry args={[0.4, 0.44, 0.05]} />
      <meshStandardMaterial color="#8f6f52" roughness={0.55} />
    </mesh>
    {/* 4 Legs */}
    {[
      [-0.17, 0.22, -0.17],
      [0.17, 0.22, -0.17],
      [-0.17, 0.22, 0.17],
      [0.17, 0.22, 0.17],
    ].map((p, idx) => (
      <mesh key={idx} position={p as [number, number, number]} castShadow>
        <cylinderGeometry args={[0.018, 0.014, 0.44, 8]} />
        <meshStandardMaterial color="#6e543d" roughness={0.55} />
      </mesh>
    ))}
  </group>
);

export const DiningSet: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Tabletop (vertical orientation matching floor plan) */}
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.05, 1.48]} />
        <meshStandardMaterial color="#a68362" roughness={0.45} />
      </mesh>
      {/* Pedestal / Legs */}
      {[
        [-0.36, 0.37, -0.6],
        [0.36, 0.37, -0.6],
        [-0.36, 0.37, 0.6],
        [0.36, 0.37, 0.6],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]} castShadow>
          <boxGeometry args={[0.06, 0.74, 0.06]} />
          <meshStandardMaterial color="#6b513b" roughness={0.6} />
        </mesh>
      ))}
      {/* Centerpiece bowl */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.08, 0.07, 16]} />
        <meshStandardMaterial color="#e5e0d8" roughness={0.4} />
      </mesh>

      {/* 4 Chairs: 2 West, 2 East */}
      <DiningChair position={[-0.6, 0, -0.36]} rotationY={Math.PI / 2} />
      <DiningChair position={[-0.6, 0, 0.36]} rotationY={Math.PI / 2} />
      <DiningChair position={[0.6, 0, -0.36]} rotationY={-Math.PI / 2} />
      <DiningChair position={[0.6, 0, 0.36]} rotationY={-Math.PI / 2} />
    </group>
  );
};

export const KitchenCounter: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  // Runs along East kitchen wall, length 2.86m, depth 0.64m
  const length = 2.86;
  const depth = 0.64;

  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Base Cabinets */}
      <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
        <boxGeometry args={[depth, 0.86, length]} />
        <meshStandardMaterial color="#e4ddd3" roughness={0.55} />
      </mesh>

      {/* Quartz Countertop */}
      <mesh position={[-0.01, 0.88, 0]} castShadow receiveShadow>
        <boxGeometry args={[depth + 0.04, 0.045, length + 0.02]} />
        <meshStandardMaterial color="#f2efe9" roughness={0.25} metalness={0.05} />
      </mesh>

      {/* Upper Wall Cabinets (above stove & prep) */}
      <mesh position={[0.12, 2.02, 0.42]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.72, 1.95]} />
        <meshStandardMaterial color="#b99e82" roughness={0.52} />
      </mesh>

      {/* Stainless Steel Sink Bowl (North end, z ~ -1.05) */}
      <group position={[-0.02, 0.905, -1.02]}>
        <mesh>
          <boxGeometry args={[0.44, 0.02, 0.56]} />
          <meshStandardMaterial color="#a1a1aa" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.38, 0.02, 0.48]} />
          <meshStandardMaterial color="#52525b" metalness={0.8} roughness={0.35} />
        </mesh>
        {/* Gooseneck Faucet */}
        <mesh position={[0.2, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.018, 0.26, 12]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0.1, 0.26, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.2, 10]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
        </mesh>
      </group>

      {/* 4-Burner Glass Hob / Stove (South half, z ~ 0.65) */}
      <group position={[-0.02, 0.91, 0.65]}>
        <mesh castShadow>
          <boxGeometry args={[0.5, 0.022, 0.72]} />
          <meshStandardMaterial color="#18181b" roughness={0.15} metalness={0.4} />
        </mesh>
        {[
          [-0.12, -0.18],
          [0.12, -0.18],
          [-0.12, 0.18],
          [0.12, 0.18],
        ].map(([bx, bz], i) => (
          <mesh key={i} position={[bx, 0.016, bz]}>
            <cylinderGeometry args={[0.075, 0.08, 0.015, 16]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Range Chimney Hood */}
      <mesh position={[0.04, 1.72, 0.65]} castShadow>
        <boxGeometry args={[0.48, 0.12, 0.76]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0.14, 2.32, 0.65]} castShadow>
        <boxGeometry args={[0.26, 1.1, 0.28]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
};

export const Refrigerator: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Main Body */}
      <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 1.84, 0.68]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.55} roughness={0.28} />
      </mesh>
      {/* Top Freezer Door Seam */}
      <mesh position={[0, 1.38, -0.345]}>
        <boxGeometry args={[0.7, 0.85, 0.015]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.24} />
      </mesh>
      {/* Lower Fridge Door Seam */}
      <mesh position={[0, 0.48, -0.345]}>
        <boxGeometry args={[0.7, 0.88, 0.015]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.24} />
      </mesh>
      {/* Door Handles (facing North -Z into Kitchen) */}
      <mesh position={[-0.26, 1.38, -0.37]}>
        <boxGeometry args={[0.025, 0.42, 0.03]} />
        <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.26, 0.56, -0.37]}>
        <boxGeometry args={[0.025, 0.52, 0.03]} />
        <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
};

export const WashingMachine: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.86, 0.6]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.35} />
      </mesh>
      {/* Front Drum Window */}
      <mesh position={[0, 0.4, 0.305]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.03, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.2} />
      </mesh>
      {/* Control Panel Strip */}
      <mesh position={[0, 0.76, 0.305]}>
        <boxGeometry args={[0.58, 0.12, 0.02]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
      </mesh>
    </group>
  );
};

export const StoreShelving: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  const levels = [0.15, 0.65, 1.15, 1.65];
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* South Wall Shelving */}
      {levels.map((y, i) => (
        <mesh key={`ss-${i}`} position={[0, y, 0.32]} castShadow receiveShadow>
          <boxGeometry args={[1.46, 0.03, 0.34]} />
          <meshStandardMaterial color="#a68a6d" roughness={0.65} />
        </mesh>
      ))}
      {/* West Wall Shelving */}
      {levels.map((y, i) => (
        <mesh key={`ws-${i}`} position={[-0.58, y, -0.08]} castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.03, 0.76]} />
          <meshStandardMaterial color="#a68a6d" roughness={0.65} />
        </mesh>
      ))}
      {/* Vertical Uprights */}
      {[
        [-0.72, 0.46],
        [0.72, 0.46],
        [-0.72, -0.44],
      ].map(([x, z], i) => (
        <mesh key={`post-${i}`} position={[x, 0.9, z]} castShadow>
          <boxGeometry args={[0.04, 1.8, 0.04]} />
          <meshStandardMaterial color="#52525b" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {/* Storage Bins */}
      <mesh position={[0.25, 0.78, 0.32]} castShadow>
        <boxGeometry args={[0.34, 0.22, 0.26]} />
        <meshStandardMaterial color="#d6cfc4" roughness={0.8} />
      </mesh>
      <mesh position={[-0.25, 1.28, 0.32]} castShadow>
        <boxGeometry args={[0.34, 0.22, 0.26]} />
        <meshStandardMaterial color="#c4bba9" roughness={0.8} />
      </mesh>
    </group>
  );
};
