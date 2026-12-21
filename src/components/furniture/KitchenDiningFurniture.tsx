import React from 'react';
import { FurnitureConfig, PropertyCustomization } from '../../types/property';
import { COUNTERTOP_MATERIALS } from '../../data/materials';

interface ItemProps {
  config: FurnitureConfig;
  custom: PropertyCustomization;
  wireframe?: boolean;
}

const DiningChair: React.FC<{ position: [number, number, number]; rotationY: number; wireframe?: boolean }> = ({
  position,
  rotationY,
  wireframe = false,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.42, 0.06, 0.42]} />
      <meshStandardMaterial color="#d8cfc3" roughness={0.82} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.72, -0.19]} rotation={[-0.08, 0, 0]} castShadow>
      <boxGeometry args={[0.4, 0.44, 0.05]} />
      <meshStandardMaterial color="#8f6f52" roughness={0.52} wireframe={wireframe} />
    </mesh>
    {[
      [-0.17, 0.22, -0.17],
      [0.17, 0.22, -0.17],
      [-0.17, 0.22, 0.17],
      [0.17, 0.22, 0.17],
    ].map((p, idx) => (
      <mesh key={idx} position={p as [number, number, number]} castShadow>
        <cylinderGeometry args={[0.018, 0.014, 0.44, 8]} />
        <meshStandardMaterial color="#6e543d" roughness={0.52} />
      </mesh>
    ))}
  </group>
);

export const DiningSet: React.FC<ItemProps> = ({ config, wireframe = false }) => {
  const tableTop = config.color ?? '#a68362';
  return (
    <group>
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.055, 1.48]} />
        <meshStandardMaterial color={tableTop} roughness={0.42} wireframe={wireframe} />
      </mesh>
      {[
        [-0.36, 0.37, -0.6],
        [0.36, 0.37, -0.6],
        [-0.36, 0.37, 0.6],
        [0.36, 0.37, 0.6],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]} castShadow>
          <boxGeometry args={[0.06, 0.74, 0.06]} />
          <meshStandardMaterial color="#6b513b" roughness={0.58} />
        </mesh>
      ))}
      {/* Centerpiece Ceramic Bowl + Runner */}
      <mesh position={[0, 0.792, 0]}>
        <boxGeometry args={[0.3, 0.008, 1.1]} />
        <meshStandardMaterial color="#e5ded3" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.83, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.08, 0.075, 18]} />
        <meshStandardMaterial color="#ebe6dd" roughness={0.35} />
      </mesh>

      <DiningChair position={[-0.6, 0, -0.36]} rotationY={Math.PI / 2} wireframe={wireframe} />
      <DiningChair position={[-0.6, 0, 0.36]} rotationY={Math.PI / 2} wireframe={wireframe} />
      <DiningChair position={[0.6, 0, -0.36]} rotationY={-Math.PI / 2} wireframe={wireframe} />
      <DiningChair position={[0.6, 0, 0.36]} rotationY={-Math.PI / 2} wireframe={wireframe} />
    </group>
  );
};

export const PendantLight: React.FC = () => (
  <group position={[0, 2.35, 0]}>
    <mesh position={[0, 0.32, 0]}>
      <cylinderGeometry args={[0.01, 0.01, 0.65, 8]} />
      <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0, 0]} castShadow>
      <coneGeometry args={[0.22, 0.16, 24]} />
      <meshStandardMaterial color="#b59461" metalness={0.72} roughness={0.26} />
    </mesh>
    <mesh position={[0, -0.05, 0]}>
      <sphereGeometry args={[0.055, 14, 14]} />
      <meshStandardMaterial color="#fff7e2" emissive="#ffdfa0" emissiveIntensity={1.2} />
    </mesh>
  </group>
);

export const KitchenCounter: React.FC<ItemProps> = ({ config, custom, wireframe = false }) => {
  const length = 2.86;
  const depth = 0.64;
  const cabinetCol = config.color ?? custom.cabinetColor;
  const counterSpec =
    COUNTERTOP_MATERIALS.find((c) => c.id === custom.countertopMaterial) ?? COUNTERTOP_MATERIALS[0];

  return (
    <group>
      {/* Base Cabinets */}
      <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
        <boxGeometry args={[depth, 0.86, length]} />
        <meshStandardMaterial color={cabinetCol} roughness={0.52} wireframe={wireframe} />
      </mesh>
      {/* Cabinet Drawer Seams & Handles */}
      {[-1.02, -0.34, 0.34, 1.02].map((cz, i) => (
        <mesh key={i} position={[-depth / 2 - 0.012, 0.56, cz]}>
          <boxGeometry args={[0.016, 0.018, 0.16]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.85} roughness={0.22} />
        </mesh>
      ))}

      {/* Countertop */}
      <mesh position={[-0.01, 0.885, 0]} castShadow receiveShadow>
        <boxGeometry args={[depth + 0.04, 0.05, length + 0.02]} />
        <meshStandardMaterial
          color={counterSpec.hex}
          roughness={counterSpec.roughness}
          metalness={0.06}
          wireframe={wireframe}
        />
      </mesh>

      {/* Backsplash */}
      <mesh position={[depth / 2 - 0.01, 1.24, 0]} receiveShadow>
        <boxGeometry args={[0.02, 0.66, length]} />
        <meshStandardMaterial color="#ece8e1" roughness={0.32} wireframe={wireframe} />
      </mesh>

      {/* Upper Wall Cabinets */}
      <mesh position={[0.12, 2.02, 0.42]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.72, 1.95]} />
        <meshStandardMaterial color={cabinetCol} roughness={0.5} wireframe={wireframe} />
      </mesh>

      {/* Stainless Steel Sink & Gooseneck Faucet */}
      <group position={[-0.02, 0.912, -1.02]}>
        <mesh>
          <boxGeometry args={[0.44, 0.02, 0.56]} />
          <meshStandardMaterial color="#a1a1aa" metalness={0.86} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.38, 0.02, 0.48]} />
          <meshStandardMaterial color="#52525b" metalness={0.82} roughness={0.32} />
        </mesh>
        <mesh position={[0.2, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.018, 0.26, 12]} />
          <meshStandardMaterial color="#e4e4e7" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh position={[0.1, 0.26, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.2, 10]} />
          <meshStandardMaterial color="#e4e4e7" metalness={0.92} roughness={0.16} />
        </mesh>
      </group>

      {/* 4-Burner Glass Hob */}
      <group position={[-0.02, 0.916, 0.65]}>
        <mesh castShadow>
          <boxGeometry args={[0.5, 0.022, 0.72]} />
          <meshStandardMaterial color="#18181b" roughness={0.14} metalness={0.42} />
        </mesh>
        {[
          [-0.12, -0.18],
          [0.12, -0.18],
          [-0.12, 0.18],
          [0.12, 0.18],
        ].map(([bx, bz], i) => (
          <mesh key={i} position={[bx, 0.016, bz]}>
            <cylinderGeometry args={[0.075, 0.08, 0.015, 16]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.72} roughness={0.34} />
          </mesh>
        ))}
      </group>

      {/* Range Chimney Hood */}
      <mesh position={[0.04, 1.72, 0.65]} castShadow>
        <boxGeometry args={[0.48, 0.12, 0.76]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.82} roughness={0.24} />
      </mesh>
      <mesh position={[0.14, 2.32, 0.65]} castShadow>
        <boxGeometry args={[0.26, 1.1, 0.28]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.82} roughness={0.24} />
      </mesh>

      {/* Countertop Coffee Maker Accent */}
      <mesh position={[0.12, 1.04, -0.25]} castShadow>
        <boxGeometry args={[0.22, 0.28, 0.18]} />
        <meshStandardMaterial color="#27272a" roughness={0.35} metalness={0.5} />
      </mesh>
    </group>
  );
};

export const Refrigerator: React.FC<ItemProps> = ({ config, wireframe = false }) => {
  const fridgeCol = config.color ?? '#cbd5e1';
  return (
    <group>
      <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 1.84, 0.68]} />
        <meshStandardMaterial color={fridgeCol} metalness={0.58} roughness={0.26} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 1.38, -0.345]}>
        <boxGeometry args={[0.7, 0.85, 0.015]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.54} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.48, -0.345]}>
        <boxGeometry args={[0.7, 0.88, 0.015]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.54} roughness={0.22} />
      </mesh>
      <mesh position={[-0.26, 1.38, -0.37]}>
        <boxGeometry args={[0.025, 0.42, 0.03]} />
        <meshStandardMaterial color="#64748b" metalness={0.82} roughness={0.18} />
      </mesh>
      <mesh position={[-0.26, 0.56, -0.37]}>
        <boxGeometry args={[0.025, 0.52, 0.03]} />
        <meshStandardMaterial color="#64748b" metalness={0.82} roughness={0.18} />
      </mesh>
    </group>
  );
};

export const WashingMachine: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.62, 0.86, 0.6]} />
      <meshStandardMaterial color="#f1f5f9" roughness={0.35} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.4, 0.305]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.19, 0.19, 0.03, 24]} />
      <meshStandardMaterial color="#334155" metalness={0.62} roughness={0.18} />
    </mesh>
    <mesh position={[0, 0.76, 0.305]}>
      <boxGeometry args={[0.58, 0.12, 0.02]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
    </mesh>
  </group>
);

export const StoreShelving: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => {
  const levels = [0.15, 0.65, 1.15, 1.65];
  return (
    <group>
      {levels.map((y, i) => (
        <mesh key={`ss-${i}`} position={[0, y, 0.32]} castShadow receiveShadow>
          <boxGeometry args={[1.28, 0.03, 0.32]} />
          <meshStandardMaterial color="#a68a6d" roughness={0.62} wireframe={wireframe} />
        </mesh>
      ))}
      {levels.map((y, i) => (
        <mesh key={`ws-${i}`} position={[-0.5, y, -0.06]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.03, 0.7]} />
          <meshStandardMaterial color="#a68a6d" roughness={0.62} wireframe={wireframe} />
        </mesh>
      ))}
      {[
        [-0.63, 0.45],
        [0.63, 0.45],
        [-0.63, -0.4],
      ].map(([x, z], i) => (
        <mesh key={`post-${i}`} position={[x, 0.9, z]} castShadow>
          <boxGeometry args={[0.04, 1.8, 0.04]} />
          <meshStandardMaterial color="#52525b" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0.22, 0.78, 0.32]} castShadow>
        <boxGeometry args={[0.32, 0.22, 0.25]} />
        <meshStandardMaterial color="#d6cfc4" roughness={0.8} />
      </mesh>
      <mesh position={[-0.22, 1.28, 0.32]} castShadow>
        <boxGeometry args={[0.32, 0.22, 0.25]} />
        <meshStandardMaterial color="#c4bba9" roughness={0.8} />
      </mesh>
    </group>
  );
};

export const PujaConsole: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.4, 0.84, 0.38]} />
      <meshStandardMaterial color="#9c7856" roughness={0.52} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 1.45, -0.15]} castShadow>
      <boxGeometry args={[1.35, 1.15, 0.04]} />
      <meshStandardMaterial color="#b9946d" roughness={0.5} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 1.35, -0.12]}>
      <boxGeometry args={[0.72, 0.85, 0.02]} />
      <meshStandardMaterial color="#fff3da" emissive="#ffd894" emissiveIntensity={0.45} />
    </mesh>
    {/* Brass diya accent */}
    <mesh position={[0, 0.91, 0.04]} castShadow>
      <cylinderGeometry args={[0.07, 0.04, 0.08, 16]} />
      <meshStandardMaterial color="#d4a24e" metalness={0.85} roughness={0.22} />
    </mesh>
  </group>
);
