import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { FurnitureConfig, GraphicsPresetId, PropertyCustomization } from '../../types/property';
import { FURNITURE_MATERIALS } from '../../data/materials';
import { useFurniturePbrMaps } from '../../hooks/usePbrMaps';
import { GltfAsset } from './GltfAsset';

interface ItemProps {
  config: FurnitureConfig;
  custom: PropertyCustomization;
  graphicsPreset?: GraphicsPresetId;
  isActive?: boolean;
  wireframe?: boolean;
}

export const DoubleBed: React.FC<ItemProps> = ({
  config,
  custom,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const w = config.dimensions?.width ?? 1.8;
  const d = config.dimensions?.depth ?? 2.02;
  const duvetColor = config.color ?? custom.bedUpholsteryColor;
  const matId = config.materialId ?? custom.bedMaterial;
  const matSpec = FURNITURE_MATERIALS.find((m) => m.id === matId) ?? FURNITURE_MATERIALS[0];
  const pbr = useFurniturePbrMaps(matId, graphicsPreset);

  return (
    <group>
      {/* Timber Plinth Base + Tapered Hardwood Legs */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.04, 0.2, d + 0.02]} />
        <meshStandardMaterial color="#87664b" roughness={0.52} wireframe={wireframe} />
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
        <boxGeometry args={[w + 0.12, 1.08, 0.1]} />
        <meshPhysicalMaterial
          color="#b5aa9c"
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.5, 0.5)}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.62}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>
      {[-0.6, -0.3, 0, 0.3, 0.6].map((cx, i) => (
        <mesh key={i} position={[cx * (w / 1.8), 0.62, -d / 2 + 0.105]} castShadow>
          <boxGeometry args={[w * 0.16, 0.66, 0.018]} />
          <meshStandardMaterial color="#c9bfb2" roughness={0.86} wireframe={wireframe} />
        </mesh>
      ))}

      {/* Orthopedically Piped Mattress + Crisp Fitted Bedsheet */}
      <mesh position={[0, 0.33, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.06, 0.22, d - 0.1]} />
        <meshStandardMaterial color="#f6f4f0" roughness={0.82} wireframe={wireframe} />
      </mesh>

      {/* Draped Duvet Blanket */}
      <mesh position={[0, 0.37, 0.26]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.01, 0.2, d * 0.65]} />
        <meshPhysicalMaterial
          color={duvetColor}
          normalMap={pbr.normalMap}
          normalScale={new THREE.Vector2(0.5, 0.5)}
          roughnessMap={pbr.roughnessMap}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          sheen={matSpec.sheen ?? 0.35}
          sheenRoughness={0.62}
          sheenColor="#f5f3ef"
          wireframe={wireframe}
        />
      </mesh>

      {/* Folded Runner Throw */}
      <mesh position={[0, 0.48, d * 0.34]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.02, 0.042, 0.42]} />
        <meshStandardMaterial color="#917862" roughness={0.86} wireframe={wireframe} />
      </mesh>

      {/* Sleeping Pillows + Accent Cushion */}
      {[-w * 0.24, w * 0.24].map((px, i) => (
        <group key={i}>
          <mesh position={[px, 0.49, -d / 2 + 0.31]} rotation={[0.16, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.12, 0.38]} />
            <meshStandardMaterial color="#faf8f5" roughness={0.8} wireframe={wireframe} />
          </mesh>
          <mesh position={[px, 0.54, -d / 2 + 0.46]} rotation={[0.3, 0, 0]} castShadow>
            <boxGeometry args={[0.42, 0.09, 0.22]} />
            <meshStandardMaterial color={duvetColor} roughness={0.86} wireframe={wireframe} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const ProceduralNightstand: React.FC<{ bodyColor: string; wireframe: boolean }> = ({
  bodyColor,
  wireframe,
}) => (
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
  </group>
);

export const BedsideTable: React.FC<ItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  isActive = true,
  wireframe = false,
}) => {
  const bodyColor = config.color ?? '#9b7b5e';
  const modelId =
    config.id.length % 2 === 0 ? 'ClassicNightstand_01' : 'painted_wooden_nightstand';

  return (
    <group>
      {graphicsPreset !== 'performance' ? (
        <GltfAsset
          modelId={modelId}
          targetDimensions={{ width: 0.48, depth: 0.42, height: 0.52 }}
          tintColor={config.color}
          wireframe={wireframe}
          fallback={<ProceduralNightstand bodyColor={bodyColor} wireframe={wireframe} />}
        />
      ) : (
        <ProceduralNightstand bodyColor={bodyColor} wireframe={wireframe} />
      )}

      {/* Bedside Articulated Lamp */}
      {graphicsPreset !== 'performance' ? (
        <group position={[0, 0.52, -0.02]}>
          <GltfAsset
            modelId="desk_lamp_arm_01"
            targetDimensions={{ width: 0.22, depth: 0.22, height: 0.34 }}
            wireframe={wireframe}
            fallback={null}
          />
        </group>
      ) : (
        <group>
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.075, 0.1, 18]} />
            <meshStandardMaterial color="#b59461" metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.67, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.135, 0.19, 24]} />
            <meshStandardMaterial
              color="#f7f1e3"
              emissive="#ffdfa8"
              emissiveIntensity={isActive ? 0.55 : 0.05}
              roughness={0.72}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const Wardrobe: React.FC<ItemProps> = ({
  config,
  custom,
  isActive = false,
  wireframe = false,
}) => {
  const w = config.dimensions?.width ?? 2.1;
  const d = config.dimensions?.depth ?? 0.58;
  const h = config.dimensions?.height ?? 2.35;
  const panels = 4;
  const panelW = (w - 0.06) / panels;
  const doorCol = config.color ?? custom.cabinetColor;

  const doorRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((_, delta) => {
    const speed = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    doorRefs.current.forEach((grp, i) => {
      if (!grp) return;
      // Hinges on outer edges of pairs: 0 swings left (-), 1 swings right (+), 2 swings left (-), 3 swings right (+)
      const dir = i % 2 === 0 ? -1 : 1;
      const target = isActive ? dir * (Math.PI * 0.42) : 0;
      grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, target, speed);
    });
  });

  return (
    <group>
      {/* Wardrobe Carcass Back + Sides + Interior Shelves */}
      <mesh position={[0, h / 2, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d - 0.04]} />
        <meshStandardMaterial color={doorCol} roughness={0.58} wireframe={wireframe} />
      </mesh>
      {/* Interior Closet Compartment Details visible when doors swing open */}
      {[0.65, 1.25, 1.85].map((sy, idx) => (
        <mesh key={`shelf-${idx}`} position={[0, sy, 0.02]}>
          <boxGeometry args={[w - 0.08, 0.025, d - 0.1]} />
          <meshStandardMaterial color="#d4c7b4" roughness={0.62} />
        </mesh>
      ))}
      <mesh position={[0, 1.68, 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, w - 0.1, 10]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.88} roughness={0.2} />
      </mesh>

      {/* Base Plinth */}
      <mesh position={[0, 0.04, 0.01]}>
        <boxGeometry args={[w - 0.02, 0.08, d - 0.02]} />
        <meshStandardMaterial color="#7c6c5d" roughness={0.6} />
      </mesh>

      {/* 4 Animated Hinged Doors */}
      {Array.from({ length: panels }).map((_, i) => {
        const panelLeftX = -w / 2 + 0.03 + panelW * i;
        const hingeOnLeft = i % 2 === 0;
        const hingeX = hingeOnLeft ? panelLeftX : panelLeftX + panelW;
        const leafOffsetX = hingeOnLeft ? panelW / 2 : -panelW / 2;
        const handleX = hingeOnLeft ? panelW * 0.38 : -panelW * 0.38;
        const isMirrorPanel = i === 1;

        return (
          <group
            key={i}
            ref={(el) => {
              doorRefs.current[i] = el;
            }}
            position={[hingeX, h / 2 + 0.03, d / 2]}
          >
            <group position={[leafOffsetX, 0, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[panelW - 0.012, h - 0.1, 0.022]} />
                <meshStandardMaterial
                  color={isMirrorPanel ? '#dbe6ec' : doorCol}
                  metalness={isMirrorPanel ? 0.9 : 0.04}
                  roughness={isMirrorPanel ? 0.07 : 0.52}
                  wireframe={wireframe}
                />
              </mesh>
              <mesh position={[handleX, -0.04, 0.022]}>
                <boxGeometry args={[0.016, 0.52, 0.022]} />
                <meshStandardMaterial color="#52525b" metalness={0.78} roughness={0.26} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
};

export const TVUnit: React.FC<ItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  isActive = true,
  wireframe = false,
}) => {
  const w = config.dimensions?.width ?? 1.8;
  const d = config.dimensions?.depth ?? 0.38;
  const h = config.dimensions?.height ?? 0.5;
  const unitCol = config.color ?? '#967658';

  return (
    <group>
      {graphicsPreset !== 'performance' ? (
        <GltfAsset
          modelId="modern_wooden_cabinet"
          targetDimensions={{ width: w, depth: d, height: h }}
          tintColor={config.color}
          wireframe={wireframe}
          fallback={
            <mesh position={[0, h / 2 + 0.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, h - 0.1, d]} />
              <meshStandardMaterial color={unitCol} roughness={0.5} wireframe={wireframe} />
            </mesh>
          }
        />
      ) : (
        <mesh position={[0, h / 2 + 0.06, 0]} castShadow receiveShadow>
          <boxGeometry args={[w, h - 0.1, d]} />
          <meshStandardMaterial color={unitCol} roughness={0.5} wireframe={wireframe} />
        </mesh>
      )}

      {/* Ceramic Vase & Art Books */}
      <mesh position={[-w * 0.34, h + 0.03, 0.04]} castShadow>
        <boxGeometry args={[0.24, 0.05, 0.17]} />
        <meshStandardMaterial color="#e5e0d8" roughness={0.6} />
      </mesh>
      {graphicsPreset !== 'performance' ? (
        <group position={[w * 0.34, h + 0.01, 0.03]}>
          <GltfAsset
            modelId="ceramic_vase_01"
            targetDimensions={{ width: 0.14, depth: 0.14, height: 0.22 }}
            wireframe={wireframe}
            fallback={null}
          />
        </group>
      ) : null}

      {/* Wall-Mounted Slim OLED TV with Interactive Screen State */}
      <mesh position={[0, h + 0.52, -0.05]} castShadow>
        <boxGeometry args={[Math.min(1.42, w * 0.74), 0.78, 0.036]} />
        <meshStandardMaterial color="#18181b" roughness={0.22} metalness={0.45} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, h + 0.52, -0.03]}>
        <boxGeometry args={[Math.min(1.36, w * 0.71), 0.72, 0.005]} />
        <meshStandardMaterial
          color={isActive ? '#1c2b3a' : '#09090b'}
          emissive={isActive ? '#26435e' : '#000000'}
          emissiveIntensity={isActive ? 0.55 : 0}
          roughness={0.08}
          metalness={0.85}
        />
      </mesh>

      {/* Dolby Soundbar */}
      <mesh position={[0, h + 0.045, 0.03]} castShadow>
        <boxGeometry args={[Math.min(0.88, w * 0.48), 0.055, 0.08]} />
        <meshStandardMaterial color="#27272a" roughness={0.45} metalness={0.35} />
      </mesh>
    </group>
  );
};

export const DressingTable: React.FC<ItemProps> = ({
  config,
  graphicsPreset = 'balanced',
  wireframe = false,
}) => {
  const w = config.dimensions?.width ?? 0.9;
  const col = config.color ?? '#b89b78';
  return (
    <group>
      {/* Floating / Legged Vanity Desk */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.14, 0.42]} />
        <meshStandardMaterial color={col} roughness={0.48} wireframe={wireframe} />
      </mesh>
      {[
        [-w / 2 + 0.05, 0.34, -0.16],
        [w / 2 - 0.05, 0.34, -0.16],
        [-w / 2 + 0.05, 0.34, 0.16],
        [w / 2 - 0.05, 0.34, 0.16],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.016, 0.012, 0.68, 10]} />
          <meshStandardMaterial color="#3f3f46" metalness={0.75} roughness={0.28} />
        </mesh>
      ))}
      {/* Upholstered Pouf Stool */}
      <mesh position={[0, 0.22, 0.36]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.18, 0.42, 20]} />
        <meshPhysicalMaterial color="#ded6c8" roughness={0.86} sheen={0.3} wireframe={wireframe} />
      </mesh>
      {/* Mirror */}
      {graphicsPreset !== 'performance' ? (
        <group position={[0, 1.32, -0.16]}>
          <GltfAsset
            modelId="ornate_mirror_01"
            targetDimensions={{ width: 0.56, depth: 0.06, height: 0.8 }}
            groundToZero={false}
            wireframe={wireframe}
            fallback={null}
          />
        </group>
      ) : (
        <mesh position={[0, 1.32, -0.18]} castShadow>
          <boxGeometry args={[0.56, 0.78, 0.025]} />
          <meshStandardMaterial color="#dce8ef" metalness={0.94} roughness={0.06} />
        </mesh>
      )}
    </group>
  );
};

export const SplitAC: React.FC<ItemProps> = ({ isActive = true, wireframe = false }) => (
  <group position={[0, 2.38, 0]}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.96, 0.28, 0.22]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.28} metalness={0.08} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, -0.09, 0.095]} rotation={[isActive ? 0.45 : 0.1, 0, 0]}>
      <boxGeometry args={[0.88, 0.04, 0.02]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.35} />
    </mesh>
    <mesh position={[0.36, -0.04, 0.112]}>
      <boxGeometry args={[0.05, 0.02, 0.006]} />
      <meshStandardMaterial
        color={isActive ? '#34d399' : '#71717a'}
        emissive={isActive ? '#10b981' : '#000000'}
        emissiveIntensity={isActive ? 0.9 : 0}
      />
    </mesh>
  </group>
);
