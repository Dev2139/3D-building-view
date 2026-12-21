import React from 'react';
import { FurnitureConfig, PropertyCustomization } from '../../types/property';
import { FURNITURE_MATERIALS } from '../../data/materials';

interface ItemProps {
  config: FurnitureConfig;
  custom: PropertyCustomization;
  wireframe?: boolean;
}

export const DoubleBed: React.FC<ItemProps> = ({ config, custom, wireframe = false }) => {
  const w = config.dimensions?.width ?? 1.8;
  const d = config.dimensions?.depth ?? 2.02;
  const duvetColor = config.color ?? custom.bedUpholsteryColor;
  const matId = config.materialId ?? custom.bedMaterial;
  const matSpec = FURNITURE_MATERIALS.find((m) => m.id === matId) ?? FURNITURE_MATERIALS[0];

  return (
    <group>
      {/* Timber Plinth Base with Tapered Legs */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.04, 0.2, d + 0.02]} />
        <meshStandardMaterial color="#87664b" roughness={0.54} wireframe={wireframe} />
      </mesh>
      {[
        [-w / 2 + 0.08, 0.04, -d / 2 + 0.08],
        [w / 2 - 0.08, 0.04, -d / 2 + 0.08],
        [-w / 2 + 0.08, 0.04, d / 2 - 0.08],
        [w / 2 - 0.08, 0.04, d / 2 - 0.08],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.028, 0.02, 0.08, 12]} />
          <meshStandardMaterial color="#3f2e21" roughness={0.48} wireframe={wireframe} />
        </mesh>
      ))}

      {/* Channel-Tufted Upholstered Headboard */}
      <mesh position={[0, 0.58, -d / 2 + 0.05]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.1, 1.06, 0.1]} />
        <meshPhysicalMaterial
          color="#cbc2b5"
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.25}
          wireframe={wireframe}
        />
      </mesh>
      {[-0.6, -0.3, 0, 0.3, 0.6].map((cx, i) => (
        <mesh key={i} position={[cx * (w / 1.8), 0.62, -d / 2 + 0.105]} castShadow>
          <boxGeometry args={[w * 0.16, 0.66, 0.018]} />
          <meshStandardMaterial color="#dbd3c8" roughness={0.86} wireframe={wireframe} />
        </mesh>
      ))}

      {/* Mattress */}
      <mesh position={[0, 0.33, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.06, 0.22, d - 0.1]} />
        <meshStandardMaterial color="#f6f4f0" roughness={0.82} wireframe={wireframe} />
      </mesh>

      {/* Duvet Blanket */}
      <mesh position={[0, 0.37, 0.26]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.02, 0.2, d * 0.65]} />
        <meshPhysicalMaterial
          color={duvetColor}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.2}
          wireframe={wireframe}
        />
      </mesh>

      {/* Folded Runner Throw */}
      <mesh position={[0, 0.48, d * 0.34]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.01, 0.04, 0.42]} />
        <meshStandardMaterial color="#917862" roughness={0.86} wireframe={wireframe} />
      </mesh>

      {/* Contoured Pillows */}
      {[-w * 0.24, w * 0.24].map((px, i) => (
        <mesh key={i} position={[px, 0.49, -d / 2 + 0.32]} rotation={[0.16, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.12, 0.38]} />
          <meshStandardMaterial color="#faf8f5" roughness={0.8} wireframe={wireframe} />
        </mesh>
      ))}
    </group>
  );
};

export const BedsideTable: React.FC<ItemProps> = ({ config, wireframe = false }) => {
  const bodyColor = config.color ?? '#9b7b5e';
  return (
    <group>
      <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.42, 0.4]} />
        <meshStandardMaterial color={bodyColor} roughness={0.52} wireframe={wireframe} />
      </mesh>
      {[0.17, 0.35].map((y, idx) => (
        <group key={idx}>
          <mesh position={[0, y, 0.205]} castShadow>
            <boxGeometry args={[0.4, 0.15, 0.018]} />
            <meshStandardMaterial color="#b39274" roughness={0.48} wireframe={wireframe} />
          </mesh>
          <mesh position={[0, y, 0.22]}>
            <boxGeometry args={[0.09, 0.014, 0.018]} />
            <meshStandardMaterial color="#d4d4d8" metalness={0.85} roughness={0.22} />
          </mesh>
        </group>
      ))}
      {/* Sculpted Bedside Lamp */}
      <mesh position={[0, 0.52, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 0.1, 18]} />
        <meshStandardMaterial color="#b59461" metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.67, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.135, 0.19, 24]} />
        <meshStandardMaterial
          color="#f7f1e3"
          emissive="#ffdfa8"
          emissiveIntensity={0.45}
          roughness={0.72}
        />
      </mesh>
    </group>
  );
};

export const Wardrobe: React.FC<ItemProps> = ({ config, custom, wireframe = false }) => {
  const w = config.dimensions?.width ?? 2.1;
  const d = config.dimensions?.depth ?? 0.58;
  const h = config.dimensions?.height ?? 2.35;
  const panels = 4;
  const panelW = (w - 0.06) / panels;
  const doorCol = config.color ?? custom.cabinetColor;

  return (
    <group>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={doorCol} roughness={0.56} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.04, 0.01]}>
        <boxGeometry args={[w - 0.02, 0.08, d - 0.02]} />
        <meshStandardMaterial color="#7c6c5d" roughness={0.6} />
      </mesh>
      {Array.from({ length: panels }).map((_, i) => {
        const px = -w / 2 + 0.03 + panelW * (i + 0.5);
        const handleX = i % 2 === 0 ? panelW * 0.36 : -panelW * 0.36;
        const isMirrorPanel = i === 1;
        return (
          <group key={i} position={[px, h / 2 + 0.03, d / 2]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[panelW - 0.012, h - 0.1, 0.022]} />
              <meshStandardMaterial
                color={isMirrorPanel ? '#dbe6ec' : doorCol}
                metalness={isMirrorPanel ? 0.88 : 0.04}
                roughness={isMirrorPanel ? 0.08 : 0.52}
                wireframe={wireframe}
              />
            </mesh>
            <mesh position={[handleX, -0.04, 0.022]}>
              <boxGeometry args={[0.016, 0.52, 0.022]} />
              <meshStandardMaterial color="#52525b" metalness={0.75} roughness={0.28} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const TVUnit: React.FC<ItemProps> = ({ config, wireframe = false }) => {
  const w = config.dimensions?.width ?? 1.8;
  const d = config.dimensions?.depth ?? 0.38;
  const h = config.dimensions?.height ?? 0.5;
  const unitCol = config.color ?? '#967658';

  return (
    <group>
      <mesh position={[0, h / 2 + 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h - 0.1, d]} />
        <meshStandardMaterial color={unitCol} roughness={0.5} wireframe={wireframe} />
      </mesh>
      {/* Fluted center doors */}
      <mesh position={[0, h / 2 + 0.06, d / 2 + 0.01]} castShadow>
        <boxGeometry args={[w * 0.92, h - 0.15, 0.016]} />
        <meshStandardMaterial color="#a88869" roughness={0.52} wireframe={wireframe} />
      </mesh>
      {[
        [-w / 2 + 0.1, 0.05, -d / 2 + 0.06],
        [w / 2 - 0.1, 0.05, -d / 2 + 0.06],
        [-w / 2 + 0.1, 0.05, d / 2 - 0.06],
        [w / 2 - 0.1, 0.05, d / 2 - 0.06],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.018, 0.014, 0.1, 10]} />
          <meshStandardMaterial color="#27272a" metalness={0.65} roughness={0.3} />
        </mesh>
      ))}
      {/* Decorative books & ceramic vase on console */}
      <mesh position={[-w * 0.34, h + 0.04, 0.04]} castShadow>
        <boxGeometry args={[0.24, 0.05, 0.17]} />
        <meshStandardMaterial color="#e5e0d8" roughness={0.6} />
      </mesh>
      <mesh position={[w * 0.34, h + 0.1, 0.03]} castShadow>
        <cylinderGeometry args={[0.045, 0.065, 0.18, 16]} />
        <meshStandardMaterial color="#d4ccc0" roughness={0.35} />
      </mesh>
      {/* Wall-Mounted Slim OLED TV */}
      <mesh position={[0, h + 0.5, -0.05]} castShadow>
        <boxGeometry args={[Math.min(1.42, w * 0.74), 0.78, 0.036]} />
        <meshStandardMaterial color="#18181b" roughness={0.22} metalness={0.45} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, h + 0.5, -0.03]}>
        <boxGeometry args={[Math.min(1.36, w * 0.71), 0.72, 0.005]} />
        <meshStandardMaterial color="#09090b" roughness={0.08} metalness={0.88} />
      </mesh>
      {/* Soundbar */}
      <mesh position={[0, h + 0.045, 0.02]} castShadow>
        <boxGeometry args={[Math.min(0.88, w * 0.48), 0.06, 0.08]} />
        <meshStandardMaterial color="#27272a" roughness={0.45} metalness={0.3} />
      </mesh>
    </group>
  );
};
