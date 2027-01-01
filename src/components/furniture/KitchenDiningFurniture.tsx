import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { FurnitureConfig, GraphicsPresetId, PropertyCustomization } from '../../types/property';
import { COUNTERTOP_MATERIALS } from '../../data/materials';
import { GltfAsset } from './GltfAsset';

interface ItemProps {
  config: FurnitureConfig;
  custom: PropertyCustomization;
  graphicsPreset?: GraphicsPresetId;
  isActive?: boolean;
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

export const DiningSet: React.FC<ItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const tableTop = config.color ?? '#a68362';
  const useGltf = graphicsPreset !== 'performance';

  return (
    <group>
      {useGltf ? (
        <group rotation={[0, Math.PI / 2, 0]}>
          <GltfAsset
            modelId="dining_table"
            targetDimensions={{ width: 1.48, depth: 0.92, height: 0.76 }}
            tintColor={config.color}
            wireframe={wireframe}
            fallback={
              <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.48, 0.055, 0.92]} />
                <meshStandardMaterial color={tableTop} roughness={0.42} wireframe={wireframe} />
              </mesh>
            }
          />
        </group>
      ) : (
        <>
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
        </>
      )}

      {/* Linen Table Runner + Centerpiece Bowl + Place Settings */}
      <mesh position={[0, 0.77, 0]}>
        <boxGeometry args={[0.3, 0.008, 1.1]} />
        <meshStandardMaterial color="#e5ded3" roughness={0.85} />
      </mesh>
      {useGltf ? (
        <group position={[0, 0.775, 0]}>
          <GltfAsset
            modelId="wooden_bowl_01"
            targetDimensions={{ width: 0.28, depth: 0.28, height: 0.1 }}
            wireframe={wireframe}
            fallback={null}
          />
        </group>
      ) : null}

      {/* Ceramic Dinner Plates & Glasses */}
      {[
        [-0.28, -0.36],
        [-0.28, 0.36],
        [0.28, -0.36],
        [0.28, 0.36],
      ].map(([px, pz], idx) => (
        <group key={`plate-${idx}`} position={[px, 0.775, pz]}>
          <mesh>
            <cylinderGeometry args={[0.11, 0.09, 0.014, 18]} />
            <meshStandardMaterial color="#fafaf9" roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.045, 0.12]}>
            <cylinderGeometry args={[0.028, 0.022, 0.08, 12]} />
            <meshPhysicalMaterial color="#dceef5" transparent opacity={0.45} roughness={0.05} />
          </mesh>
        </group>
      ))}

      {/* 4 Chairs */}
      {[
        { pos: [-0.62, 0, -0.36] as [number, number, number], rot: Math.PI / 2 },
        { pos: [-0.62, 0, 0.36] as [number, number, number], rot: Math.PI / 2 },
        { pos: [0.62, 0, -0.36] as [number, number, number], rot: -Math.PI / 2 },
        { pos: [0.62, 0, 0.36] as [number, number, number], rot: -Math.PI / 2 },
      ].map((c, idx) =>
        useGltf ? (
          <group key={idx} position={c.pos} rotation={[0, c.rot, 0]}>
            <GltfAsset
              modelId="dining_chair_02"
              targetDimensions={{ width: 0.45, depth: 0.48, height: 0.88 }}
              wireframe={wireframe}
              fallback={<DiningChair position={[0, 0, 0]} rotationY={0} wireframe={wireframe} />}
            />
          </group>
        ) : (
          <DiningChair key={idx} position={c.pos} rotationY={c.rot} wireframe={wireframe} />
        )
      )}
    </group>
  );
};

export const PendantLight: React.FC<{ graphicsPreset?: GraphicsPresetId; wireframe?: boolean }> = ({
  graphicsPreset = 'balanced',
  wireframe = false,
}) => (
  <group position={[0, 2.32, 0]}>
    {graphicsPreset !== 'performance' ? (
      <GltfAsset
        modelId="modern_ceiling_lamp_01"
        targetDimensions={{ width: 0.44, depth: 0.44, height: 0.52 }}
        groundToZero={false}
        wireframe={wireframe}
        fallback={null}
      />
    ) : (
      <>
        <mesh position={[0, 0.32, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.65, 8]} />
          <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh castShadow>
          <coneGeometry args={[0.22, 0.16, 24]} />
          <meshStandardMaterial color="#b59461" metalness={0.72} roughness={0.26} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshStandardMaterial color="#fff7e2" emissive="#ffdfa0" emissiveIntensity={1.2} />
        </mesh>
      </>
    )}
  </group>
);

export const KitchenCounter: React.FC<ItemProps> = ({
  config,
  custom,
  graphicsPreset = 'balanced',
  isActive = false,
  wireframe = false,
}) => {
  const length = 2.86;
  const depth = 0.64;
  const cabinetCol = config.color ?? custom.cabinetColor;
  const counterSpec =
    COUNTERTOP_MATERIALS.find((c) => c.id === custom.countertopMaterial) ?? COUNTERTOP_MATERIALS[0];

  const spoutGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.2, 0.0, 0),
      new THREE.Vector3(0.2, 0.25, 0),
      new THREE.Vector3(0.11, 0.32, 0),
      new THREE.Vector3(0.03, 0.23, 0),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.013, 10, false);
  }, []);

  const lowerDoorsRef = useRef<(THREE.Group | null)[]>([]);

  useFrame((_, delta) => {
    const speed = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    lowerDoorsRef.current.forEach((d, i) => {
      if (!d) return;
      const dir = i % 2 === 0 ? -1 : 1;
      d.rotation.y = THREE.MathUtils.lerp(d.rotation.y, isActive ? dir * 0.72 : 0, speed);
    });
  });

  return (
    <group>
      {/* Base Carcass */}
      <mesh position={[0.04, 0.43, 0]} castShadow receiveShadow>
        <boxGeometry args={[depth - 0.06, 0.86, length - 0.04]} />
        <meshStandardMaterial color="#d4ccc0" roughness={0.58} wireframe={wireframe} />
      </mesh>
      {/* 4 Animated Hinged Lower Cabinet Doors */}
      {[-1.02, -0.34, 0.34, 1.02].map((cz, i) => {
        const doorW = 0.66;
        const hingeZ = i % 2 === 0 ? cz - doorW / 2 : cz + doorW / 2;
        const offsetZ = i % 2 === 0 ? doorW / 2 : -doorW / 2;
        return (
          <group
            key={`kdoor-${i}`}
            ref={(el) => {
              lowerDoorsRef.current[i] = el;
            }}
            position={[-depth / 2 + 0.01, 0.43, hingeZ]}
          >
            <group position={[0, 0, offsetZ]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.022, 0.8, doorW - 0.015]} />
                <meshStandardMaterial color={cabinetCol} roughness={0.5} wireframe={wireframe} />
              </mesh>
              <mesh position={[-0.02, 0.14, offsetZ > 0 ? 0.24 : -0.24]}>
                <boxGeometry args={[0.016, 0.018, 0.16]} />
                <meshStandardMaterial color="#d4d4d8" metalness={0.86} roughness={0.22} />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* Quartz / Granite Countertop */}
      <mesh position={[-0.01, 0.885, 0]} castShadow receiveShadow>
        <boxGeometry args={[depth + 0.04, 0.05, length + 0.02]} />
        <meshStandardMaterial
          color={counterSpec.hex}
          roughness={counterSpec.roughness}
          metalness={0.06}
          wireframe={wireframe}
        />
      </mesh>

      {/* Glazed Tile Backsplash + Electrical Outlets */}
      <mesh position={[depth / 2 - 0.01, 1.24, 0]} receiveShadow>
        <boxGeometry args={[0.02, 0.66, length]} />
        <meshStandardMaterial color="#ece8e1" roughness={0.28} wireframe={wireframe} />
      </mesh>
      <mesh position={[depth / 2 - 0.025, 1.12, -0.35]}>
        <boxGeometry args={[0.015, 0.08, 0.14]} />
        <meshStandardMaterial color="#e4e4e7" roughness={0.3} />
      </mesh>

      {/* Upper Wall Cabinets + Under-Cabinet LED Task Light */}
      <mesh position={[0.12, 2.02, 0.42]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.72, 1.95]} />
        <meshStandardMaterial color={cabinetCol} roughness={0.5} wireframe={wireframe} />
      </mesh>
      <mesh position={[0.06, 1.655, 0.42]}>
        <boxGeometry args={[0.05, 0.012, 1.85]} />
        <meshStandardMaterial color="#fff8e8" emissive="#ffe5b4" emissiveIntensity={1.25} />
      </mesh>

      {/* Built-in Microwave Oven in Tall Niche */}
      <group position={[0.1, 1.07, 1.22]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.3, 0.48]} />
          <meshStandardMaterial color="#27272a" metalness={0.55} roughness={0.26} />
        </mesh>
        <mesh position={[-0.195, 0, -0.05]}>
          <boxGeometry args={[0.01, 0.22, 0.32]} />
          <meshStandardMaterial color="#09090b" metalness={0.85} roughness={0.12} />
        </mesh>
      </group>

      {/* Stainless Double Sink + Curved TubeGeometry Faucet */}
      <group position={[-0.02, 0.912, -1.02]}>
        <mesh>
          <boxGeometry args={[0.44, 0.02, 0.56]} />
          <meshStandardMaterial color="#a1a1aa" metalness={0.86} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.38, 0.02, 0.48]} />
          <meshStandardMaterial color="#52525b" metalness={0.82} roughness={0.32} />
        </mesh>
        <mesh geometry={spoutGeo} castShadow>
          <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.14} />
        </mesh>
      </group>

      {/* Electric Stove / Glass Hob */}
      {graphicsPreset !== 'performance' ? (
        <group position={[-0.02, 0.91, 0.58]} rotation={[0, Math.PI / 2, 0]}>
          <GltfAsset
            modelId="electric_stove"
            targetDimensions={{ width: 0.68, depth: 0.52, height: 0.06 }}
            wireframe={wireframe}
            fallback={null}
          />
        </group>
      ) : (
        <group position={[-0.02, 0.916, 0.58]}>
          <mesh castShadow>
            <boxGeometry args={[0.5, 0.022, 0.72]} />
            <meshStandardMaterial color="#18181b" roughness={0.14} metalness={0.42} />
          </mesh>
        </group>
      )}

      {/* Range Chimney Hood */}
      <mesh position={[0.04, 1.72, 0.58]} castShadow>
        <boxGeometry args={[0.48, 0.12, 0.76]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.82} roughness={0.24} />
      </mesh>
      <mesh position={[0.14, 2.32, 0.58]} castShadow>
        <boxGeometry args={[0.26, 1.1, 0.28]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.82} roughness={0.24} />
      </mesh>

      {/* Wooden Cutting Board + Kettle / Coffee Maker */}
      <mesh position={[0.02, 0.918, -0.45]} castShadow>
        <boxGeometry args={[0.26, 0.022, 0.36]} />
        <meshStandardMaterial color="#b99368" roughness={0.58} />
      </mesh>
      <mesh position={[0.12, 1.04, -0.1]} castShadow>
        <boxGeometry args={[0.22, 0.26, 0.18]} />
        <meshStandardMaterial color="#27272a" roughness={0.35} metalness={0.5} />
      </mesh>
    </group>
  );
};

export const Refrigerator: React.FC<ItemProps> = ({
  config,
  isActive = false,
  wireframe = false,
}) => {
  const fridgeCol = config.color ?? '#cbd5e1';
  const topDoorRef = useRef<THREE.Group>(null);
  const bottomDoorRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const speed = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    const target = isActive ? -Math.PI * 0.42 : 0;
    if (topDoorRef.current) {
      topDoorRef.current.rotation.y = THREE.MathUtils.lerp(topDoorRef.current.rotation.y, target, speed);
    }
    if (bottomDoorRef.current) {
      bottomDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        bottomDoorRef.current.rotation.y,
        isActive ? target * 0.65 : 0,
        speed
      );
    }
  });

  return (
    <group>
      {/* Fridge Cabinet Body + Lit Interior */}
      <mesh position={[0, 0.92, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 1.84, 0.64]} />
        <meshStandardMaterial color={fridgeCol} metalness={0.58} roughness={0.26} wireframe={wireframe} />
      </mesh>
      {isActive && (
        <mesh position={[0, 1.25, -0.3]}>
          <boxGeometry args={[0.62, 1.05, 0.02]} />
          <meshStandardMaterial color="#dbeafe" emissive="#93c5fd" emissiveIntensity={0.6} />
        </mesh>
      )}
      {/* Animated Hinged Upper Door */}
      <group ref={topDoorRef} position={[0.35, 1.38, -0.33]}>
        <group position={[-0.35, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.7, 0.85, 0.032]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.58} roughness={0.22} wireframe={wireframe} />
          </mesh>
          <mesh position={[-0.26, 0, -0.028]}>
            <boxGeometry args={[0.025, 0.42, 0.03]} />
            <meshStandardMaterial color="#64748b" metalness={0.82} roughness={0.18} />
          </mesh>
        </group>
      </group>
      {/* Animated Hinged Lower Door */}
      <group ref={bottomDoorRef} position={[0.35, 0.48, -0.33]}>
        <group position={[-0.35, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.7, 0.88, 0.032]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.58} roughness={0.22} wireframe={wireframe} />
          </mesh>
          <mesh position={[-0.26, 0.08, -0.028]}>
            <boxGeometry args={[0.025, 0.52, 0.03]} />
            <meshStandardMaterial color="#64748b" metalness={0.82} roughness={0.18} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export const WashingMachine: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.62, 0.86, 0.6]} />
      <meshStandardMaterial color="#f1f5f9" roughness={0.32} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.4, 0.305]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.19, 0.19, 0.03, 24]} />
      <meshStandardMaterial color="#334155" metalness={0.62} roughness={0.18} />
    </mesh>
    <mesh position={[0, 0.4, 0.315]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.14, 0.14, 0.02, 22]} />
      <meshPhysicalMaterial color="#1e293b" metalness={0.7} roughness={0.12} />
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

export const PujaConsole: React.FC<{ graphicsPreset?: GraphicsPresetId; wireframe?: boolean }> = ({
  graphicsPreset = 'balanced',
  wireframe = false,
}) => (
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
      <meshStandardMaterial color="#fff3da" emissive="#ffd894" emissiveIntensity={0.55} />
    </mesh>
    {graphicsPreset !== 'performance' ? (
      <group position={[0, 0.87, 0.04]}>
        <GltfAsset
          modelId="brass_diya_lantern"
          targetDimensions={{ width: 0.16, depth: 0.16, height: 0.22 }}
          wireframe={wireframe}
          fallback={null}
        />
      </group>
    ) : (
      <mesh position={[0, 0.91, 0.04]} castShadow>
        <cylinderGeometry args={[0.07, 0.04, 0.08, 16]} />
        <meshStandardMaterial color="#d4a24e" metalness={0.85} roughness={0.22} />
      </mesh>
    )}
  </group>
);

export const SixSeaterDining: React.FC<ItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const tableTop = config.color ?? '#9d7a58';
  const useGltf = graphicsPreset !== 'performance';

  const chairs: { pos: [number, number, number]; rot: number }[] = [
    { pos: [-0.66, 0, -0.44], rot: Math.PI / 2 },
    { pos: [-0.66, 0, 0.44], rot: Math.PI / 2 },
    { pos: [0.66, 0, -0.44], rot: -Math.PI / 2 },
    { pos: [0.66, 0, 0.44], rot: -Math.PI / 2 },
    { pos: [0, 0, -1.16], rot: 0 },
    { pos: [0, 0, 1.16], rot: Math.PI },
  ];

  return (
    <group>
      {useGltf ? (
        <group rotation={[0, Math.PI / 2, 0]}>
          <GltfAsset
            modelId="dining_table"
            targetDimensions={{ width: 1.92, depth: 0.98, height: 0.76 }}
            tintColor={config.color}
            wireframe={wireframe}
            fallback={
              <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.92, 0.055, 0.98]} />
                <meshStandardMaterial color={tableTop} roughness={0.42} wireframe={wireframe} />
              </mesh>
            }
          />
        </group>
      ) : (
        <>
          <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.98, 0.055, 1.92]} />
            <meshStandardMaterial color={tableTop} roughness={0.42} wireframe={wireframe} />
          </mesh>
          {[
            [-0.38, 0.37, -0.78],
            [0.38, 0.37, -0.78],
            [-0.38, 0.37, 0.78],
            [0.38, 0.37, 0.78],
          ].map((p, idx) => (
            <mesh key={idx} position={p as [number, number, number]} castShadow>
              <boxGeometry args={[0.06, 0.74, 0.06]} />
              <meshStandardMaterial color="#6b513b" roughness={0.58} />
            </mesh>
          ))}
        </>
      )}

      {/* Linen Table Runner + Centerpiece Bowl */}
      <mesh position={[0, 0.772, 0]}>
        <boxGeometry args={[0.32, 0.008, 1.5]} />
        <meshStandardMaterial color="#e5ded3" roughness={0.85} />
      </mesh>
      {useGltf && (
        <group position={[0, 0.776, 0]}>
          <GltfAsset
            modelId="wooden_bowl_01"
            targetDimensions={{ width: 0.3, depth: 0.3, height: 0.11 }}
            wireframe={wireframe}
            fallback={null}
          />
        </group>
      )}

      {/* 6 Ceramic Dinner Plates & Glasses */}
      {[
        [-0.3, -0.44],
        [-0.3, 0.44],
        [0.3, -0.44],
        [0.3, 0.44],
        [0, -0.76],
        [0, 0.76],
      ].map(([px, pz], idx) => (
        <group key={`p6-${idx}`} position={[px, 0.775, pz]}>
          <mesh>
            <cylinderGeometry args={[0.105, 0.088, 0.014, 18]} />
            <meshStandardMaterial color="#fafaf9" roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* 6 Chairs (2 each long side + 1 each head) */}
      {chairs.map((c, idx) =>
        useGltf ? (
          <group key={idx} position={c.pos} rotation={[0, c.rot, 0]}>
            <GltfAsset
              modelId="dining_chair_02"
              targetDimensions={{ width: 0.45, depth: 0.48, height: 0.88 }}
              wireframe={wireframe}
              fallback={<DiningChair position={[0, 0, 0]} rotationY={0} wireframe={wireframe} />}
            />
          </group>
        ) : (
          <DiningChair key={idx} position={c.pos} rotationY={c.rot} wireframe={wireframe} />
        )
      )}
    </group>
  );
};

export const KitchenIsland: React.FC<ItemProps> = ({ config, custom, wireframe = false }) => {
  const length = config.dimensions?.depth ?? 2.15;
  const width = config.dimensions?.width ?? 0.92;
  const height = 0.9;
  const cabinetCol = config.color ?? custom.cabinetColor;
  const counterSpec =
    COUNTERTOP_MATERIALS.find((c) => c.id === custom.countertopMaterial) ?? COUNTERTOP_MATERIALS[0];

  const spoutGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.18, 0.0, 0),
      new THREE.Vector3(0.18, 0.25, 0),
      new THREE.Vector3(0.08, 0.32, 0),
      new THREE.Vector3(-0.02, 0.23, 0),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.013, 10, false);
  }, []);

  return (
    <group>
      {/* Island Base Cabinet (recessed on left for bar stool knee clearance) */}
      <mesh position={[0.1, (height - 0.05) / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.22, height - 0.05, length - 0.08]} />
        <meshStandardMaterial color={cabinetCol} roughness={0.5} wireframe={wireframe} />
      </mesh>
      {/* Dark recessed kickplate */}
      <mesh position={[0.1, 0.045, 0]}>
        <boxGeometry args={[width - 0.26, 0.09, length - 0.12]} />
        <meshStandardMaterial color="#3f3b37" roughness={0.65} />
      </mesh>
      {/* Quartz/Marble Overhang Countertop */}
      <mesh position={[0, height - 0.025, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.05, length]} />
        <meshStandardMaterial
          color={counterSpec.hex}
          roughness={counterSpec.roughness}
          metalness={0.05}
          wireframe={wireframe}
        />
      </mesh>
      {/* Integrated Stainless Sink + Gooseneck Faucet */}
      <group position={[0.12, height + 0.002, 0]}>
        <mesh>
          <boxGeometry args={[0.42, 0.018, 0.56]} />
          <meshStandardMaterial color="#a1a1aa" metalness={0.86} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.006, 0]}>
          <boxGeometry args={[0.36, 0.018, 0.48]} />
          <meshStandardMaterial color="#52525b" metalness={0.84} roughness={0.3} />
        </mesh>
        <mesh geometry={spoutGeo} castShadow>
          <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.14} />
        </mesh>
      </group>
      {/* 3 Realistic Bar Stools on the Left (-X) Side */}
      {[-0.64, 0, 0.64].map((sz, i) => (
        <group key={`stool-${i}`} position={[-width / 2 - 0.2, 0, sz]}>
          <mesh position={[0, 0.64, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.16, 0.06, 20]} />
            <meshPhysicalMaterial color="#6e5846" roughness={0.65} sheen={0.25} wireframe={wireframe} />
          </mesh>
          {/* Low backrest */}
          <mesh position={[-0.14, 0.77, 0]} rotation={[0, 0, 0.12]} castShadow>
            <boxGeometry args={[0.04, 0.2, 0.28]} />
            <meshPhysicalMaterial color="#6e5846" roughness={0.65} wireframe={wireframe} />
          </mesh>
          {/* 4 Tapered Black Metal Legs */}
          {[
            [-0.1, -0.1],
            [0.1, -0.1],
            [-0.1, 0.1],
            [0.1, 0.1],
          ].map(([lx, lz], li) => (
            <mesh key={li} position={[lx, 0.31, lz]} castShadow>
              <cylinderGeometry args={[0.014, 0.012, 0.62, 8]} />
              <meshStandardMaterial color="#27272a" metalness={0.78} roughness={0.28} />
            </mesh>
          ))}
          {/* Brass Footrest Ring */}
          <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.135, 0.009, 8, 20]} />
            <meshStandardMaterial color="#b59461" metalness={0.84} roughness={0.24} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
