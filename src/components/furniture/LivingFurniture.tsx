import React, { useMemo } from 'react';
import { FurnitureConfig, PropertyCustomization } from '../../types/property';
import { FURNITURE_MATERIALS } from '../../data/materials';
import { getRugTexture } from '../../utils/textures';

interface ItemProps {
  config: FurnitureConfig;
  custom: PropertyCustomization;
  wireframe?: boolean;
}

export const LShapedSofa: React.FC<ItemProps> = ({ config, custom, wireframe = false }) => {
  const seatColor = config.color ?? custom.sofaColor;
  const matId = config.materialId ?? custom.sofaMaterial;
  const matSpec = FURNITURE_MATERIALS.find((m) => m.id === matId) ?? FURNITURE_MATERIALS[0];

  return (
    <group>
      {/* South Wing Base + Plinth */}
      <mesh position={[0.45, 0.06, 0.56]} castShadow>
        <boxGeometry args={[3.04, 0.06, 0.84]} />
        <meshStandardMaterial color="#594534" roughness={0.55} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.45, 0.2, 0.56]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.22, 0.88]} />
        <meshPhysicalMaterial
          color={seatColor}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.2}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[0.45, 0.49, 0.91]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.56, 0.18]} />
        <meshPhysicalMaterial
          color={seatColor}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.2}
          wireframe={wireframe}
        />
      </mesh>
      {/* South Seat Cushions */}
      {[-0.68, 0.08, 0.84, 1.58].map((cx, i) => (
        <mesh key={`sc-${i}`} position={[cx, 0.36, 0.52]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.14, 0.68]} />
          <meshPhysicalMaterial
            color={seatColor}
            roughness={matSpec.roughness}
            metalness={matSpec.metalness}
            sheen={matSpec.sheen ?? 0.25}
            wireframe={wireframe}
          />
        </mesh>
      ))}
      {[-0.68, 0.08, 0.84, 1.58].map((cx, i) => (
        <mesh key={`sb-${i}`} position={[cx, 0.56, 0.78]} rotation={[-0.14, 0, 0]} castShadow>
          <boxGeometry args={[0.7, 0.36, 0.15]} />
          <meshPhysicalMaterial
            color={seatColor}
            roughness={matSpec.roughness}
            metalness={matSpec.metalness}
            sheen={matSpec.sheen ?? 0.25}
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* West Wing Base */}
      <mesh position={[-0.78, 0.2, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.22, 2.24]} />
        <meshPhysicalMaterial
          color={seatColor}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.2}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[-1.13, 0.49, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 0.56, 2.24]} />
        <meshPhysicalMaterial
          color={seatColor}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.2}
          wireframe={wireframe}
        />
      </mesh>
      {[-0.2, -0.96].map((cz, i) => (
        <mesh key={`wc-${i}`} position={[-0.74, 0.36, cz]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 0.14, 0.72]} />
          <meshPhysicalMaterial
            color={seatColor}
            roughness={matSpec.roughness}
            metalness={matSpec.metalness}
            sheen={matSpec.sheen ?? 0.25}
            wireframe={wireframe}
          />
        </mesh>
      ))}
      {[-0.2, -0.96].map((cz, i) => (
        <mesh key={`wb-${i}`} position={[-1.0, 0.56, cz]} rotation={[0, 0, -0.14]} castShadow>
          <boxGeometry args={[0.15, 0.36, 0.7]} />
          <meshPhysicalMaterial
            color={seatColor}
            roughness={matSpec.roughness}
            metalness={matSpec.metalness}
            sheen={matSpec.sheen ?? 0.25}
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* Accent Pillows */}
      <mesh position={[-0.86, 0.53, 0.64]} rotation={[-0.2, 0.45, 0]} castShadow>
        <boxGeometry args={[0.32, 0.28, 0.1]} />
        <meshStandardMaterial color="#a68c72" roughness={0.85} />
      </mesh>
      <mesh position={[1.5, 0.53, 0.68]} rotation={[-0.2, -0.3, 0]} castShadow>
        <boxGeometry args={[0.32, 0.28, 0.1]} />
        <meshStandardMaterial color="#7f8c7a" roughness={0.85} />
      </mesh>
      <mesh position={[-0.9, 0.53, -1.25]} rotation={[0.15, 0.3, -0.2]} castShadow>
        <boxGeometry args={[0.3, 0.26, 0.1]} />
        <meshStandardMaterial color="#b48d6f" roughness={0.85} />
      </mesh>
    </group>
  );
};

export const CoffeeTablePair: React.FC<ItemProps> = ({ config, wireframe = false }) => {
  const topColor = config.color ?? '#e7dfd3';
  return (
    <group>
      {/* Larger Stone Coffee Table */}
      <group position={[0.14, 0, -0.06]}>
        <mesh position={[0, 0.37, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.045, 0.54]} />
          <meshStandardMaterial color={topColor} roughness={0.26} metalness={0.05} wireframe={wireframe} />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 0.34, 24]} />
          <meshStandardMaterial color="#4b3f35" roughness={0.6} wireframe={wireframe} />
        </mesh>
        {/* Decorative tray */}
        <mesh position={[0.15, 0.405, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 0.02, 20]} />
          <meshStandardMaterial color="#8f755a" roughness={0.4} />
        </mesh>
      </group>
      {/* Nested Lower Oak/Glass Table */}
      <group position={[-0.28, 0, 0.16]}>
        <mesh position={[0, 0.29, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.04, 0.44]} />
          <meshStandardMaterial color="#a07e60" roughness={0.45} wireframe={wireframe} />
        </mesh>
        <mesh position={[0, 0.14, 0]} castShadow>
          <boxGeometry args={[0.56, 0.26, 0.34]} />
          <meshStandardMaterial color="#27272a" roughness={0.35} metalness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

export const AreaRug: React.FC<ItemProps> = ({ config, custom, wireframe = false }) => {
  const rugColor = config.color ?? custom.carpetColor;
  const tex = useMemo(() => getRugTexture(rugColor), [rugColor]);
  const w = config.dimensions?.width ?? 2.6;
  const d = config.dimensions?.depth ?? 1.9;

  return (
    <mesh receiveShadow>
      <boxGeometry args={[w, 0.016, d]} />
      <meshStandardMaterial map={tex} roughness={0.95} wireframe={wireframe} />
    </mesh>
  );
};

export const FloorLamp: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.02, 0]} receiveShadow>
      <cylinderGeometry args={[0.18, 0.19, 0.04, 24]} />
      <meshStandardMaterial color="#27272a" metalness={0.75} roughness={0.28} />
    </mesh>
    <mesh position={[0, 0.78, 0]} castShadow>
      <cylinderGeometry args={[0.016, 0.02, 1.5, 12]} />
      <meshStandardMaterial color="#b59461" metalness={0.78} roughness={0.24} />
    </mesh>
    <mesh position={[0, 1.55, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.22, 0.28, 24]} />
      <meshStandardMaterial
        color="#f5efe2"
        emissive="#ffe0a8"
        emissiveIntensity={0.6}
        roughness={0.75}
        wireframe={wireframe}
      />
    </mesh>
  </group>
);

export const Curtains: React.FC<ItemProps> = ({ config, custom, wireframe = false }) => {
  const w = config.dimensions?.width ?? 2.3;
  const h = config.dimensions?.height ?? 2.5;
  const curtainCol = config.color ?? custom.curtainColor;
  const panelW = w * 0.24;

  return (
    <group>
      {/* Brushed Metallic Curtain Rod */}
      <mesh position={[0, h + 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, w + 0.18, 12]} />
        <meshStandardMaterial color="#52525b" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Left & Right Pleated Drapes */}
      {[-w / 2 + panelW / 2, w / 2 - panelW / 2].map((px, sideIdx) => (
        <group key={sideIdx} position={[px, h / 2 + 0.05, 0]}>
          {[-0.14, -0.05, 0.05, 0.14].map((foldX, fIdx) => (
            <mesh key={fIdx} position={[foldX, 0, (fIdx % 2) * 0.018]} castShadow>
              <cylinderGeometry args={[0.042, 0.05, h, 10]} />
              <meshStandardMaterial color={curtainCol} roughness={0.92} wireframe={wireframe} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

export const PottedPlant: React.FC<ItemProps> = ({ config, wireframe = false }) => {
  const leafAngles = [0, 0.85, 1.7, 2.55, 3.4, 4.25, 5.1];
  const potCol = config.color ?? '#d8d2c7';
  return (
    <group>
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.145, 0.44, 20]} />
        <meshStandardMaterial color={potCol} roughness={0.62} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.03, 18]} />
        <meshStandardMaterial color="#4a3b2c" roughness={0.95} />
      </mesh>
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
              <meshStandardMaterial
                color={i % 2 === 0 ? '#4d7c43' : '#5e8c50'}
                roughness={0.72}
                wireframe={wireframe}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
