import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { FurnitureConfig, GraphicsPresetId, PropertyCustomization } from '../../types/property';
import { FURNITURE_MATERIALS } from '../../data/materials';
import { useFurniturePbrMaps } from '../../hooks/usePbrMaps';
import { getRugTexture } from '../../utils/textures';
import { GltfAsset } from './GltfAsset';

export interface FurnitureItemProps {
  config: FurnitureConfig;
  custom: PropertyCustomization;
  graphicsPreset?: GraphicsPresetId;
  isActive?: boolean;
  wireframe?: boolean;
}

export const LShapedSofa: React.FC<FurnitureItemProps> = ({
  config,
  custom,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const seatColor = config.color ?? custom.sofaColor;
  const matId = config.materialId ?? custom.sofaMaterial;
  const matSpec = FURNITURE_MATERIALS.find((m) => m.id === matId) ?? FURNITURE_MATERIALS[0];
  const pbr = useFurniturePbrMaps(matId, graphicsPreset);

  return (
    <group>
      {/* Timber Plinth + Brass-Tipped Legs */}
      <mesh position={[0.45, 0.08, 0.56]} castShadow receiveShadow>
        <boxGeometry args={[3.04, 0.06, 0.84]} />
        <meshStandardMaterial color="#594534" roughness={0.52} wireframe={wireframe} />
      </mesh>
      <mesh position={[-0.78, 0.08, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.84, 0.06, 2.2]} />
        <meshStandardMaterial color="#594534" roughness={0.52} wireframe={wireframe} />
      </mesh>
      {[
        [-1.12, 0.03, 0.92],
        [1.92, 0.03, 0.92],
        [1.92, 0.03, 0.2],
        [-1.12, 0.03, -1.52],
        [-0.4, 0.03, -1.52],
      ].map((p, i) => (
        <mesh key={`leg-${i}`} position={p as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.022, 0.016, 0.06, 10]} />
          <meshStandardMaterial color="#b59461" metalness={0.82} roughness={0.25} />
        </mesh>
      ))}

      {/* South Wing Frame + Back + Armrest */}
      <mesh position={[0.45, 0.21, 0.56]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.22, 0.88]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughnessMap={pbr.roughnessMap}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[0.45, 0.5, 0.91]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.58, 0.18]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>
      {/* Right Upholstered Armrest */}
      <mesh position={[1.91, 0.44, 0.54]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 0.42, 0.84]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.5, 0.5)}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>

      {/* Rounded South Seat + Back Cushions */}
      {[-0.68, 0.08, 0.84, 1.54].map((cx, i) => (
        <mesh key={`sc-${i}`} position={[cx, 0.37, 0.52]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 0.14, 0.68]} />
          <meshPhysicalMaterial
            color={seatColor}
            normalMap={pbr.normalMap}
            normalScale={new THREE.Vector2(0.55, 0.55)}
            roughness={Math.min(0.95, matSpec.roughness + 0.04)}
            metalness={matSpec.metalness}
            sheen={matSpec.sheen ?? 0.4}
            sheenRoughness={0.6}
            sheenColor="#f5f3ef"
            wireframe={wireframe}
          />
        </mesh>
      ))}
      {[-0.68, 0.08, 0.84, 1.54].map((cx, i) => (
        <mesh key={`sb-${i}`} position={[cx, 0.57, 0.77]} rotation={[-0.14, 0, 0]} castShadow>
          <boxGeometry args={[0.68, 0.36, 0.15]} />
          <meshPhysicalMaterial
            color={seatColor}
            normalMap={pbr.normalMap}
            normalScale={new THREE.Vector2(0.55, 0.55)}
            roughness={matSpec.roughness}
            metalness={matSpec.metalness}
            sheen={matSpec.sheen ?? 0.4}
            sheenRoughness={0.6}
            sheenColor="#f5f3ef"
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* West Chaise Wing + Armrest */}
      <mesh position={[-0.78, 0.21, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.22, 2.24]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[-1.13, 0.5, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 0.58, 2.24]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.5, 0.5)}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[-0.78, 0.44, -1.55]} castShadow receiveShadow>
        <boxGeometry args={[0.86, 0.42, 0.18]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.5, 0.5)}
          roughness={matSpec.roughness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>

      {[-0.2, -0.96].map((cz, i) => (
        <mesh key={`wc-${i}`} position={[-0.74, 0.37, cz]} castShadow receiveShadow>
          <boxGeometry args={[0.68, 0.14, 0.72]} />
          <meshPhysicalMaterial
            color={seatColor}
            normalMap={pbr.normalMap}
            normalScale={new THREE.Vector2(0.55, 0.55)}
            roughness={matSpec.roughness}
            sheen={matSpec.sheen ?? 0.4}
            sheenRoughness={0.6}
            sheenColor="#f5f3ef"
            wireframe={wireframe}
          />
        </mesh>
      ))}
      {[-0.2, -0.96].map((cz, i) => (
        <mesh key={`wb-${i}`} position={[-1.0, 0.57, cz]} rotation={[0, 0, -0.14]} castShadow>
          <boxGeometry args={[0.15, 0.36, 0.7]} />
          <meshPhysicalMaterial
            color={seatColor}
            normalMap={pbr.normalMap}
            normalScale={new THREE.Vector2(0.55, 0.55)}
            roughness={matSpec.roughness}
            sheen={matSpec.sheen ?? 0.4}
            sheenRoughness={0.6}
            sheenColor="#f5f3ef"
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* Decorative Accent Throw Pillows */}
      <mesh position={[-0.86, 0.54, 0.64]} rotation={[-0.2, 0.45, 0]} castShadow>
        <boxGeometry args={[0.32, 0.28, 0.1]} />
        <meshStandardMaterial color="#a68c72" roughness={0.86} />
      </mesh>
      <mesh position={[1.5, 0.54, 0.68]} rotation={[-0.2, -0.3, 0]} castShadow>
        <boxGeometry args={[0.32, 0.28, 0.1]} />
        <meshStandardMaterial color="#7f8c7a" roughness={0.86} />
      </mesh>
      <mesh position={[-0.9, 0.54, -1.25]} rotation={[0.15, 0.3, -0.2]} castShadow>
        <boxGeometry args={[0.3, 0.26, 0.1]} />
        <meshStandardMaterial color="#b48d6f" roughness={0.86} />
      </mesh>
    </group>
  );
};

const ProceduralCoffeeTablePair: React.FC<{ topColor: string; wireframe: boolean }> = ({
  topColor,
  wireframe,
}) => (
  <group>
    <group position={[0.14, 0, -0.06]}>
      <mesh position={[0, 0.37, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.045, 0.54]} />
        <meshStandardMaterial color={topColor} roughness={0.26} metalness={0.05} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.28, 0.34, 24]} />
        <meshStandardMaterial color="#4b3f35" roughness={0.6} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.15, 0.405, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.02, 20]} />
        <meshStandardMaterial color="#8f755a" roughness={0.4} />
      </mesh>
    </group>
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

export const CoffeeTablePair: React.FC<FurnitureItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const topColor = config.color ?? '#e7dfd3';
  if (graphicsPreset === 'performance') {
    return <ProceduralCoffeeTablePair topColor={topColor} wireframe={wireframe} />;
  }

  return (
    <group>
      <group position={[0.14, 0, -0.05]}>
        <GltfAsset
          modelId="modern_coffee_table_01"
          targetDimensions={{ width: 0.92, depth: 0.56, height: 0.38 }}
          tintColor={config.color}
          wireframe={wireframe}
          fallback={<ProceduralCoffeeTablePair topColor={topColor} wireframe={wireframe} />}
        />
        <group position={[0.18, 0.38, 0.02]}>
          <GltfAsset
            modelId="ceramic_vase_01"
            targetDimensions={{ width: 0.14, depth: 0.14, height: 0.22 }}
            wireframe={wireframe}
            fallback={null}
          />
        </group>
      </group>
      <group position={[-0.4, 0, 0.18]}>
        <GltfAsset
          modelId="coffee_table_round_01"
          targetDimensions={{ width: 0.48, depth: 0.48, height: 0.31 }}
          wireframe={wireframe}
          fallback={null}
        />
      </group>
    </group>
  );
};

export const AreaRug: React.FC<FurnitureItemProps> = ({ config, custom, wireframe = false }) => {
  const rugColor = config.color ?? custom.carpetColor;
  const tex = useMemo(() => getRugTexture(rugColor), [rugColor]);
  const w = config.dimensions?.width ?? 2.6;
  const d = config.dimensions?.depth ?? 1.9;

  return (
    <group>
      <mesh receiveShadow>
        <boxGeometry args={[w, 0.016, d]} />
        <meshStandardMaterial map={tex} roughness={0.95} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.002, 0]} receiveShadow>
        <boxGeometry args={[w + 0.03, 0.008, d + 0.03]} />
        <meshStandardMaterial color="#b5aa99" roughness={0.98} wireframe={wireframe} />
      </mesh>
    </group>
  );
};

export const FloorLamp: React.FC<{ isActive?: boolean; wireframe?: boolean }> = ({
  isActive = true,
  wireframe = false,
}) => (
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
        emissiveIntensity={isActive ? 0.85 : 0.05}
        roughness={0.75}
        wireframe={wireframe}
      />
    </mesh>
  </group>
);

export const Curtains: React.FC<FurnitureItemProps> = ({
  config,
  custom,
  isActive = false,
  wireframe = false,
}) => {
  const w = config.dimensions?.width ?? 2.3;
  const h = config.dimensions?.height ?? 2.5;
  const curtainCol = config.color ?? custom.curtainColor;
  const panelW = w * 0.24;
  const leftRef = useRef<THREE.Group>(null);
  const rightRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const speed = 1 - Math.exp(-6 * Math.min(delta, 0.05));
    // isActive === true draws curtains inward across the window; false opens them to the edges
    const leftX = isActive ? -w * 0.24 : -w / 2 + panelW / 2;
    const rightX = isActive ? w * 0.24 : w / 2 - panelW / 2;
    const scaleX = isActive ? 1.55 : 1.0;

    if (leftRef.current) {
      leftRef.current.position.x = THREE.MathUtils.lerp(leftRef.current.position.x, leftX, speed);
      leftRef.current.scale.x = THREE.MathUtils.lerp(leftRef.current.scale.x, scaleX, speed);
    }
    if (rightRef.current) {
      rightRef.current.position.x = THREE.MathUtils.lerp(rightRef.current.position.x, rightX, speed);
      rightRef.current.scale.x = THREE.MathUtils.lerp(rightRef.current.scale.x, scaleX, speed);
    }
  });

  return (
    <group>
      {/* Brushed Metallic Curtain Rod + Finials */}
      <mesh position={[0, h + 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, w + 0.22, 12]} />
        <meshStandardMaterial color="#52525b" metalness={0.82} roughness={0.24} />
      </mesh>
      {[-w / 2 - 0.12, w / 2 + 0.12].map((fx, idx) => (
        <mesh key={`fin-${idx}`} position={[fx, h + 0.06, 0]}>
          <sphereGeometry args={[0.026, 12, 12]} />
          <meshStandardMaterial color="#b59461" metalness={0.82} roughness={0.24} />
        </mesh>
      ))}
      <group ref={leftRef} position={[-w / 2 + panelW / 2, h / 2 + 0.05, 0]}>
        {[-0.14, -0.05, 0.05, 0.14].map((foldX, fIdx) => (
          <mesh key={fIdx} position={[foldX, 0, (fIdx % 2) * 0.018]} castShadow>
            <cylinderGeometry args={[0.042, 0.05, h, 10]} />
            <meshStandardMaterial color={curtainCol} roughness={0.92} wireframe={wireframe} />
          </mesh>
        ))}
      </group>
      <group ref={rightRef} position={[w / 2 - panelW / 2, h / 2 + 0.05, 0]}>
        {[-0.14, -0.05, 0.05, 0.14].map((foldX, fIdx) => (
          <mesh key={fIdx} position={[foldX, 0, (fIdx % 2) * 0.018]} castShadow>
            <cylinderGeometry args={[0.042, 0.05, h, 10]} />
            <meshStandardMaterial color={curtainCol} roughness={0.92} wireframe={wireframe} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const ProceduralPlant: React.FC<{ potCol: string; wireframe: boolean }> = ({
  potCol,
  wireframe,
}) => {
  const leafAngles = [0, 0.85, 1.7, 2.55, 3.4, 4.25, 5.1];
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

export const PottedPlant: React.FC<FurnitureItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const potCol = config.color ?? '#d8d2c7';
  const modelId = config.id.length % 2 === 0 ? 'potted_plant_02' : 'calathea_orbifolia_01';

  if (graphicsPreset === 'performance') {
    return <ProceduralPlant potCol={potCol} wireframe={wireframe} />;
  }

  return (
    <GltfAsset
      modelId={modelId}
      targetDimensions={{ width: 0.46, depth: 0.46, height: 0.88 }}
      wireframe={wireframe}
      fallback={<ProceduralPlant potCol={potCol} wireframe={wireframe} />}
    />
  );
};

export const CeilingFan: React.FC<FurnitureItemProps> = ({
  graphicsPreset = 'balanced',
  isActive = true,
  wireframe = false,
}) => {
  const rotorRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (rotorRef.current && isActive) {
      rotorRef.current.rotation.y += delta * 6.5;
    }
  });

  if (graphicsPreset !== 'performance') {
    return (
      <group position={[0, 2.55, 0]}>
        <GltfAsset
          modelId="ceiling_fan"
          targetDimensions={{ width: 1.18, depth: 1.18, height: 0.36 }}
          spinYSpeed={isActive ? 6.5 : 0}
          groundToZero={false}
          wireframe={wireframe}
          fallback={null}
        />
      </group>
    );
  }

  return (
    <group position={[0, 2.72, 0]}>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.28, 10]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.7} roughness={0.3} />
      </mesh>
      <group ref={rotorRef}>
        <mesh>
          <cylinderGeometry args={[0.11, 0.11, 0.07, 16]} />
          <meshStandardMaterial color="#785e46" metalness={0.4} roughness={0.35} />
        </mesh>
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, i) => (
          <group key={i} rotation={[0, ang, 0]}>
            <mesh position={[0.32, 0, 0]} castShadow>
              <boxGeometry args={[0.52, 0.012, 0.12]} />
              <meshStandardMaterial color="#87664b" roughness={0.48} wireframe={wireframe} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

export const WallArt: React.FC<FurnitureItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const w = config.dimensions?.width ?? 0.9;
  const h = config.dimensions?.height ?? 0.65;
  const accent = config.color ?? '#c28b5a';

  if (graphicsPreset !== 'performance') {
    return (
      <group position={[0, 1.38, 0]}>
        <GltfAsset
          modelId="fancy_picture_frame_01"
          targetDimensions={{ width: w, depth: 0.06, height: h }}
          groundToZero={false}
          wireframe={wireframe}
          fallback={
            <mesh castShadow>
              <boxGeometry args={[w, h, 0.035]} />
              <meshStandardMaterial color="#594534" roughness={0.48} wireframe={wireframe} />
            </mesh>
          }
        />
      </group>
    );
  }

  return (
    <group position={[0, 1.48, 0]}>
      <mesh castShadow>
        <boxGeometry args={[w, h, 0.035]} />
        <meshStandardMaterial color="#594534" roughness={0.48} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0, 0.015]}>
        <boxGeometry args={[w - 0.08, h - 0.08, 0.01]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, 0.022]}>
        <boxGeometry args={[w * 0.45, h * 0.45, 0.008]} />
        <meshStandardMaterial color={accent} roughness={0.7} />
      </mesh>
    </group>
  );
};

export const ElectricalPanel: React.FC<FurnitureItemProps> = () => (
  <group position={[0, 1.2, 0]}>
    <mesh>
      <boxGeometry args={[0.16, 0.1, 0.016]} />
      <meshStandardMaterial color="#f4f4f5" roughness={0.3} metalness={0.12} />
    </mesh>
    {[-0.045, -0.015, 0.015, 0.045].map((sx, i) => (
      <mesh key={i} position={[sx, 0, 0.01]}>
        <boxGeometry args={[0.018, 0.035, 0.008]} />
        <meshStandardMaterial color="#d4d4d8" roughness={0.28} />
      </mesh>
    ))}
  </group>
);

const LinearSofa: React.FC<FurnitureItemProps & { seats: 2 | 3 }> = ({
  config,
  custom,
  graphicsPreset = 'balanced',
  wireframe = false,
  seats,
}) => {
  const seatColor = config.color ?? custom.sofaColor;
  const matId = config.materialId ?? custom.sofaMaterial;
  const matSpec = FURNITURE_MATERIALS.find((m) => m.id === matId) ?? FURNITURE_MATERIALS[0];
  const pbr = useFurniturePbrMaps(matId, graphicsPreset);
  const w = config.dimensions?.width ?? (seats === 3 ? 2.25 : 1.62);
  const d = config.dimensions?.depth ?? 0.88;
  const seatW = (w - 0.36) / seats;

  return (
    <group>
      {/* Timber Plinth & Brass-Tipped Legs */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.04, 0.06, d - 0.04]} />
        <meshStandardMaterial color="#594534" roughness={0.5} wireframe={wireframe} />
      </mesh>
      {[
        [-w / 2 + 0.1, 0.04, -d / 2 + 0.1],
        [w / 2 - 0.1, 0.04, -d / 2 + 0.1],
        [-w / 2 + 0.1, 0.04, d / 2 - 0.1],
        [w / 2 - 0.1, 0.04, d / 2 - 0.1],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.022, 0.015, 0.08, 10]} />
          <meshStandardMaterial color="#b59461" metalness={0.82} roughness={0.25} />
        </mesh>
      ))}
      {/* Main Base & Backrest */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.2, d]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughnessMap={pbr.roughnessMap}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.38}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[0, 0.52, -d / 2 + 0.1]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.56, 0.18]} />
        <meshPhysicalMaterial
          color={seatColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughness={matSpec.roughness}
          sheen={matSpec.sheen ?? 0.38}
          sheenRoughness={0.6}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>
      {/* Left & Right Upholstered Armrests */}
      {[-w / 2 + 0.09, w / 2 - 0.09].map((ax, i) => (
        <mesh key={i} position={[ax, 0.44, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.18, 0.4, d - 0.04]} />
          <meshPhysicalMaterial
            color={seatColor}
            normalMap={pbr.normalMap}
            normalScale={new THREE.Vector2(0.5, 0.5)}
            roughness={matSpec.roughness}
            sheen={matSpec.sheen ?? 0.38}
            sheenRoughness={0.6}
            sheenColor="#f5f3ef"
            wireframe={wireframe}
          />
        </mesh>
      ))}
      {/* Individual Seat & Back Cushions */}
      {Array.from({ length: seats }).map((_, i) => {
        const cx = -w / 2 + 0.18 + seatW * (i + 0.5);
        return (
          <group key={i}>
            <mesh position={[cx, 0.38, 0.06]} castShadow receiveShadow>
              <boxGeometry args={[seatW - 0.025, 0.14, d - 0.24]} />
              <meshPhysicalMaterial
                color={seatColor}
                normalMap={pbr.normalMap}
                normalScale={new THREE.Vector2(0.55, 0.55)}
                roughness={Math.min(0.95, matSpec.roughness + 0.04)}
                sheen={matSpec.sheen ?? 0.42}
                sheenRoughness={0.58}
                sheenColor="#f5f3ef"
                wireframe={wireframe}
              />
            </mesh>
            <mesh position={[cx, 0.58, -d / 2 + 0.26]} rotation={[0.15, 0, 0]} castShadow>
              <boxGeometry args={[seatW - 0.04, 0.36, 0.14]} />
              <meshPhysicalMaterial
                color={seatColor}
                normalMap={pbr.normalMap}
                normalScale={new THREE.Vector2(0.55, 0.55)}
                roughness={matSpec.roughness}
                sheen={matSpec.sheen ?? 0.42}
                sheenRoughness={0.58}
                sheenColor="#f5f3ef"
                wireframe={wireframe}
              />
            </mesh>
          </group>
        );
      })}
      {/* Accent Throw Pillows */}
      <mesh position={[-w / 2 + 0.3, 0.55, -d / 2 + 0.36]} rotation={[0.18, 0.42, 0]} castShadow>
        <boxGeometry args={[0.3, 0.28, 0.1]} />
        <meshStandardMaterial color="#8f9c88" roughness={0.86} />
      </mesh>
      <mesh position={[w / 2 - 0.3, 0.55, -d / 2 + 0.36]} rotation={[0.18, -0.38, 0]} castShadow>
        <boxGeometry args={[0.3, 0.28, 0.1]} />
        <meshStandardMaterial color="#b48d6f" roughness={0.86} />
      </mesh>
    </group>
  );
};

export const TwoSeaterSofa: React.FC<FurnitureItemProps> = (props) => (
  <LinearSofa {...props} seats={2} />
);

export const ThreeSeaterSofa: React.FC<FurnitureItemProps> = (props) => (
  <LinearSofa {...props} seats={3} />
);

export const ConsoleTable: React.FC<FurnitureItemProps> = ({ config, wireframe = false }) => {
  const w = config.dimensions?.width ?? 1.65;
  const d = config.dimensions?.depth ?? 0.38;
  const h = config.dimensions?.height ?? 0.78;
  const col = config.color ?? '#8b6a4e';
  return (
    <group>
      <mesh position={[0, h - 0.025, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.05, d]} />
        <meshStandardMaterial color={col} roughness={0.44} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, h * 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.08, 0.28, d - 0.06]} />
        <meshStandardMaterial color="#ded6c9" roughness={0.55} wireframe={wireframe} />
      </mesh>
      {[-w / 2 + 0.12, w / 2 - 0.12].map((lx, i) => (
        <mesh key={i} position={[lx, h / 2 - 0.02, 0]} castShadow>
          <boxGeometry args={[0.045, h - 0.04, d - 0.08]} />
          <meshStandardMaterial color="#2c2e33" metalness={0.68} roughness={0.32} />
        </mesh>
      ))}
      <mesh position={[-w * 0.26, h + 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.055, 0.16, 16]} />
        <meshStandardMaterial color="#d8d1c5" roughness={0.35} />
      </mesh>
    </group>
  );
};
