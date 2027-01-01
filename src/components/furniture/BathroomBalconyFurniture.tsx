import React, { useMemo } from 'react';
import * as THREE from 'three';
import { FurnitureConfig, GraphicsPresetId } from '../../types/property';
import { GltfAsset } from './GltfAsset';

export const ToiletBowl: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => {
  const bowlGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.11, 0.0),
      new THREE.Vector2(0.13, 0.14),
      new THREE.Vector2(0.1, 0.24),
      new THREE.Vector2(0.185, 0.36),
      new THREE.Vector2(0.195, 0.41),
      new THREE.Vector2(0.165, 0.41),
      new THREE.Vector2(0.145, 0.32),
      new THREE.Vector2(0.06, 0.26),
      new THREE.Vector2(0.0, 0.25),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  return (
    <group>
      {/* Concealed / Attached Ceramic Cistern */}
      <mesh position={[0, 0.58, -0.18]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.38, 0.16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.16} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.78, -0.18]}>
        <cylinderGeometry args={[0.025, 0.025, 0.015, 12]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.92} roughness={0.16} />
      </mesh>
      {/* LatheGeometry Contoured Ceramic Bowl */}
      <mesh geometry={bowlGeo} position={[0, 0, 0.05]} scale={[0.92, 1, 1.15]} castShadow receiveShadow>
        <meshStandardMaterial color="#ffffff" roughness={0.14} wireframe={wireframe} />
      </mesh>
      {/* Contoured Seat Ring */}
      <mesh position={[0, 0.415, 0.05]} rotation={[Math.PI / 2, 0, 0]} scale={[0.92, 1.15, 1]} castShadow>
        <torusGeometry args={[0.165, 0.024, 10, 24]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.18} wireframe={wireframe} />
      </mesh>
      {/* Wall-Mounted Toilet Paper Holder */}
      <group position={[0.28, 0.56, -0.02]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.14, 10]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0.02, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 0.1, 14]} />
          <meshStandardMaterial color="#f5f5f4" roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
};

export const WashbasinVanity: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => {
  const tapCurve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.85, -0.14),
      new THREE.Vector3(0, 1.03, -0.14),
      new THREE.Vector3(0, 1.07, -0.08),
      new THREE.Vector3(0, 1.01, -0.02),
    ]);
    return new THREE.TubeGeometry(c, 12, 0.011, 8, false);
  }, []);

  return (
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
        <cylinderGeometry args={[0.19, 0.14, 0.11, 24]} />
        <meshStandardMaterial color="#ffffff" roughness={0.14} wireframe={wireframe} />
      </mesh>
      <mesh geometry={tapCurve} castShadow>
        <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.14} />
      </mesh>
      {/* Ceramic Soap Dispenser */}
      <mesh position={[0.22, 0.9, -0.1]} castShadow>
        <cylinderGeometry args={[0.032, 0.035, 0.11, 14]} />
        <meshStandardMaterial color="#e7e5e4" roughness={0.32} />
      </mesh>
      {/* Backlit Vanity Mirror */}
      <mesh position={[0, 1.48, -0.225]}>
        <boxGeometry args={[0.64, 0.82, 0.01]} />
        <meshStandardMaterial color="#fff7e6" emissive="#ffebc2" emissiveIntensity={0.32} />
      </mesh>
      <mesh position={[0, 1.48, -0.215]} castShadow>
        <boxGeometry args={[0.58, 0.76, 0.02]} />
        <meshStandardMaterial color="#dce8ef" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  );
};

export const ShowerEnclosure: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group>
    <mesh position={[0, 0.025, 0]} receiveShadow>
      <boxGeometry args={[0.76, 0.05, 0.76]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.35} wireframe={wireframe} />
    </mesh>
    {/* Stainless Floor Drain Grate */}
    <mesh position={[0.18, 0.052, 0.18]}>
      <boxGeometry args={[0.12, 0.004, 0.12]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.28} />
    </mesh>
    {/* Tempered Glass Screen */}
    <mesh position={[-0.37, 1.05, 0.1]} castShadow>
      <boxGeometry args={[0.018, 2.05, 0.56]} />
      <meshPhysicalMaterial
        color="#d8ecf2"
        transparent
        opacity={0.3}
        roughness={0.05}
        metalness={0.12}
        wireframe={wireframe}
      />
    </mesh>
    {/* Rain Shower Column + Diverter */}
    <mesh position={[0, 1.35, -0.28]}>
      <cylinderGeometry args={[0.014, 0.014, 1.5, 10]} />
      <meshStandardMaterial color="#d4d4d8" metalness={0.92} roughness={0.16} />
    </mesh>
    <mesh position={[0, 1.15, -0.26]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.045, 0.045, 0.03, 14]} />
      <meshStandardMaterial color="#e4e4e7" metalness={0.92} roughness={0.16} />
    </mesh>
    <mesh position={[0, 2.1, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.28, 10]} />
      <meshStandardMaterial color="#d4d4d8" metalness={0.92} roughness={0.16} />
    </mesh>
    <mesh position={[0, 2.08, 0]}>
      <cylinderGeometry args={[0.12, 0.12, 0.018, 22]} />
      <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.14} />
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

export const ExhaustFan: React.FC<{ wireframe?: boolean }> = ({ wireframe = false }) => (
  <group position={[0, 2.38, 0]}>
    <mesh>
      <boxGeometry args={[0.26, 0.26, 0.04]} />
      <meshStandardMaterial color="#f1f5f9" roughness={0.35} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.09, 0.09, 0.015, 18]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
    </mesh>
  </group>
);

const ProceduralBalconyChair: React.FC<{ cushionCol: string; wireframe: boolean }> = ({
  cushionCol,
  wireframe,
}) => (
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

export const BalconyChair: React.FC<{
  config: FurnitureConfig;
  graphicsPreset?: GraphicsPresetId;
  wireframe?: boolean;
}> = ({ config, graphicsPreset = 'balanced', wireframe = false }) => {
  const cushionCol = config.color ?? '#ece5da';
  if (graphicsPreset !== 'performance') {
    return (
      <GltfAsset
        modelId="mid_century_lounge_chair"
        targetDimensions={{ width: 0.68, depth: 0.72, height: 0.82 }}
        tintColor={config.color}
        wireframe={wireframe}
        fallback={<ProceduralBalconyChair cushionCol={cushionCol} wireframe={wireframe} />}
      />
    );
  }
  return <ProceduralBalconyChair cushionCol={cushionCol} wireframe={wireframe} />;
};

export const AccentChair: React.FC<{
  config: FurnitureConfig;
  graphicsPreset?: GraphicsPresetId;
  wireframe?: boolean;
}> = ({ config, graphicsPreset = 'balanced', wireframe = false }) => {
  const seatCol = config.color ?? '#dfd6c8';
  if (graphicsPreset !== 'performance') {
    return (
      <GltfAsset
        modelId="modern_arm_chair_01"
        targetDimensions={{ width: 0.76, depth: 0.76, height: 0.82 }}
        tintColor={config.color}
        wireframe={wireframe}
        fallback={
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.36, 0.34, 0.14, 24]} />
            <meshPhysicalMaterial color={seatCol} roughness={0.88} sheen={0.35} wireframe={wireframe} />
          </mesh>
        }
      />
    );
  }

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

export const BalconyTable: React.FC<{
  config: FurnitureConfig;
  graphicsPreset?: GraphicsPresetId;
  wireframe?: boolean;
}> = ({ config, graphicsPreset = 'balanced', wireframe = false }) => {
  const topCol = config.color ?? '#e5ded3';
  if (graphicsPreset !== 'performance') {
    return (
      <GltfAsset
        modelId="coffee_table_round_01"
        targetDimensions={{ width: 0.56, depth: 0.56, height: 0.52 }}
        tintColor={config.color}
        wireframe={wireframe}
        fallback={
          <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.26, 0.26, 0.035, 24]} />
            <meshStandardMaterial color={topCol} roughness={0.38} wireframe={wireframe} />
          </mesh>
        }
      />
    );
  }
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
      <mesh position={[0.06, 0.57, 0.04]} castShadow>
        <cylinderGeometry args={[0.032, 0.028, 0.065, 12]} />
        <meshStandardMaterial color="#fafaf9" roughness={0.3} />
      </mesh>
    </group>
  );
};

export const ShoeCabinet: React.FC<{ config: FurnitureConfig; wireframe?: boolean }> = ({
  config,
  wireframe = false,
}) => {
  const col = config.color ?? '#8b6a4d';
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.86, 0.34]} />
        <meshStandardMaterial color={col} roughness={0.5} wireframe={wireframe} />
      </mesh>
      {[-0.22, 0.22].map((dx, i) => (
        <mesh key={i} position={[dx, 0.46, 0.175]} castShadow>
          <boxGeometry args={[0.42, 0.78, 0.015]} />
          <meshStandardMaterial color="#a17d5d" roughness={0.48} wireframe={wireframe} />
        </mesh>
      ))}
      <mesh position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[0.94, 0.03, 0.36]} />
        <meshStandardMaterial color="#ece8e0" roughness={0.28} />
      </mesh>
      <mesh position={[0.25, 0.93, 0]}>
        <cylinderGeometry args={[0.08, 0.05, 0.04, 16]} />
        <meshStandardMaterial color="#b59461" metalness={0.75} roughness={0.25} />
      </mesh>
    </group>
  );
};

export const EntranceMat: React.FC<{ config: FurnitureConfig; wireframe?: boolean }> = ({
  config,
  wireframe = false,
}) => (
  <group>
    <mesh position={[0, 0.01, 0]} receiveShadow>
      <boxGeometry args={[0.85, 0.014, 0.52]} />
      <meshStandardMaterial color={config.color ?? '#7c654e'} roughness={0.96} wireframe={wireframe} />
    </mesh>
    <mesh position={[0, 0.018, 0]}>
      <boxGeometry args={[0.76, 0.004, 0.44]} />
      <meshStandardMaterial color="#967a5e" roughness={0.95} wireframe={wireframe} />
    </mesh>
  </group>
);

export const Bathtub: React.FC<{ config: FurnitureConfig; wireframe?: boolean }> = ({
  config,
  wireframe = false,
}) => {
  const w = config.dimensions?.width ?? 1.56;
  const d = config.dimensions?.depth ?? 0.74;
  const h = 0.54;

  return (
    <group>
      {/* Outer Ceramic Skirt / Tub Shell */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.14} metalness={0.04} wireframe={wireframe} />
      </mesh>
      {/* Curved Inner Basin Illusion (inset dark rim + glossy water/porcelain floor) */}
      <mesh position={[0, h - 0.015, 0]}>
        <boxGeometry args={[w - 0.14, 0.05, d - 0.16]} />
        <meshStandardMaterial color="#d8ebf2" roughness={0.08} metalness={0.12} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, h + 0.006, 0]}>
        <boxGeometry args={[w - 0.18, 0.01, d - 0.2]} />
        <meshStandardMaterial color="#e6f2f6" roughness={0.06} metalness={0.16} />
      </mesh>
      {/* Drain */}
      <mesh position={[w / 2 - 0.24, h + 0.012, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.008, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Chrome Tub Spout & Hand-Shower Mixer */}
      <mesh position={[w / 2 - 0.08, h + 0.12, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.14, 12]} />
        <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.14} />
      </mesh>
      <mesh position={[w / 2 - 0.16, h + 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 0.16, 12]} />
        <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.14} />
      </mesh>
      {/* Bath Mat beside tub */}
      <mesh position={[0, 0.012, -d / 2 - 0.26]} receiveShadow>
        <boxGeometry args={[0.76, 0.016, 0.44]} />
        <meshStandardMaterial color="#cfc8bc" roughness={0.95} wireframe={wireframe} />
      </mesh>
    </group>
  );
};
