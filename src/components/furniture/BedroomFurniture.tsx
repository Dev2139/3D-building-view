import React from 'react';
import { FurnitureConfig } from '../../data/floorPlan';

export const DoubleBed: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  const w = config.dimensions?.width ?? 1.8;
  const d = config.dimensions?.depth ?? 2.02;

  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Wooden Base Platform */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.24, d]} />
        <meshStandardMaterial color="#8d6e53" roughness={0.6} />
      </mesh>

      {/* Recessed Legs */}
      {[
        [-w / 2 + 0.08, 0.04, -d / 2 + 0.08],
        [w / 2 - 0.08, 0.04, -d / 2 + 0.08],
        [-w / 2 + 0.08, 0.04, d / 2 - 0.08],
        [w / 2 - 0.08, 0.04, d / 2 - 0.08],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.03, 0.025, 0.08, 12]} />
          <meshStandardMaterial color="#3f2e21" roughness={0.5} />
        </mesh>
      ))}

      {/* Upholstered Headboard (at -Z) */}
      <mesh position={[0, 0.56, -d / 2 + 0.05]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.08, 1.02, 0.1]} />
        <meshStandardMaterial color="#cfc6ba" roughness={0.85} />
      </mesh>
      {/* Headboard seam detail */}
      <mesh position={[0, 0.62, -d / 2 + 0.105]}>
        <boxGeometry args={[w * 0.88, 0.58, 0.015]} />
        <meshStandardMaterial color="#dfd8ce" roughness={0.88} />
      </mesh>

      {/* Crisp White Mattress */}
      <mesh position={[0, 0.34, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.08, 0.22, d - 0.12]} />
        <meshStandardMaterial color="#f5f3ef" roughness={0.82} />
      </mesh>

      {/* Duvet / Blanket covering lower 2/3 of bed */}
      <mesh position={[0, 0.38, 0.28]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.04, 0.2, d * 0.64]} />
        <meshStandardMaterial color="#dcd3c6" roughness={0.88} />
      </mesh>

      {/* Decorative Accent Throw */}
      <mesh position={[0, 0.485, d * 0.34]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.02, 0.035, 0.42]} />
        <meshStandardMaterial color="#9c836c" roughness={0.85} />
      </mesh>

      {/* Two Pillows */}
      {[-w * 0.24, w * 0.24].map((px, i) => (
        <mesh key={i} position={[px, 0.49, -d / 2 + 0.32]} rotation={[0.14, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.12, 0.38]} />
          <meshStandardMaterial color="#faf8f5" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
};

export const BedsideTable: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Main Cabinet */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.42, 0.4]} />
        <meshStandardMaterial color="#9b7b5e" roughness={0.55} />
      </mesh>
      {/* Drawer front */}
      <mesh position={[0, 0.32, 0.205]} castShadow>
        <boxGeometry args={[0.4, 0.16, 0.018]} />
        <meshStandardMaterial color="#b39274" roughness={0.5} />
      </mesh>
      {/* Handle */}
      <mesh position={[0, 0.32, 0.22]}>
        <boxGeometry args={[0.1, 0.015, 0.02]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Table Lamp */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.07, 0.08, 16]} />
        <meshStandardMaterial color="#57534e" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.13, 0.18, 20]} />
        <meshStandardMaterial
          color="#f7f1e3"
          emissive="#ffdfa8"
          emissiveIntensity={0.4}
          roughness={0.7}
        />
      </mesh>
    </group>
  );
};

export const Wardrobe: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  const w = config.dimensions?.width ?? 2.1;
  const d = config.dimensions?.depth ?? 0.58;
  const h = config.dimensions?.height ?? 2.35;
  const panels = 4;
  const panelW = (w - 0.06) / panels;

  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Main Carcass */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#e6dfd5" roughness={0.62} />
      </mesh>

      {/* Recessed Kickplate */}
      <mesh position={[0, 0.04, 0.01]}>
        <boxGeometry args={[w - 0.02, 0.08, d - 0.02]} />
        <meshStandardMaterial color="#8c7a68" roughness={0.6} />
      </mesh>

      {/* Wardrobe Doors + Vertical Handles */}
      {Array.from({ length: panels }).map((_, i) => {
        const px = -w / 2 + 0.03 + panelW * (i + 0.5);
        const handleX = i % 2 === 0 ? panelW * 0.36 : -panelW * 0.36;
        return (
          <group key={i} position={[px, h / 2 + 0.03, d / 2]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[panelW - 0.012, h - 0.1, 0.022]} />
              <meshStandardMaterial color="#ede7de" roughness={0.55} />
            </mesh>
            <mesh position={[handleX, -0.05, 0.022]}>
              <boxGeometry args={[0.016, 0.48, 0.022]} />
              <meshStandardMaterial color="#52525b" metalness={0.7} roughness={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const TVUnit: React.FC<{ config: FurnitureConfig }> = ({ config }) => {
  const w = config.dimensions?.width ?? 1.8;
  const d = config.dimensions?.depth ?? 0.38;
  const h = config.dimensions?.height ?? 0.5;

  return (
    <group position={config.position} rotation={[0, config.rotationY, 0]}>
      {/* Low Credenza Cabinet */}
      <mesh position={[0, h / 2 + 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h - 0.1, d]} />
        <meshStandardMaterial color="#967658" roughness={0.55} />
      </mesh>
      {/* Legs */}
      {[
        [-w / 2 + 0.1, 0.05, -d / 2 + 0.06],
        [w / 2 - 0.1, 0.05, -d / 2 + 0.06],
        [-w / 2 + 0.1, 0.05, d / 2 - 0.06],
        [w / 2 - 0.1, 0.05, d / 2 - 0.06],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.018, 0.014, 0.1, 10]} />
          <meshStandardMaterial color="#27272a" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
      {/* Flat-Screen Television */}
      <mesh position={[0, h + 0.48, -0.04]} castShadow>
        <boxGeometry args={[Math.min(1.38, w * 0.72), 0.76, 0.04]} />
        <meshStandardMaterial color="#18181b" roughness={0.25} metalness={0.4} />
      </mesh>
      <mesh position={[0, h + 0.48, -0.018]}>
        <boxGeometry args={[Math.min(1.32, w * 0.69), 0.7, 0.005]} />
        <meshStandardMaterial color="#09090b" roughness={0.1} metalness={0.85} />
      </mesh>
      {/* TV Stand neck */}
      <mesh position={[0, h + 0.08, -0.04]}>
        <boxGeometry args={[0.24, 0.14, 0.12]} />
        <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
};
