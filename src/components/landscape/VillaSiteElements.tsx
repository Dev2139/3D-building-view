import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { FurnitureConfig } from '../../types/property';
import { LIGHTING_PRESETS } from '../../data/materials';
import { useApartmentStore } from '../../store/useApartmentStore';

interface VillaItemProps {
  config: FurnitureConfig;
  isActive?: boolean;
  wireframe?: boolean;
}

/**
 * Animated reflective courtyard water body with stone coping, tiled basin & submerged lights.
 */
export const WaterBody: React.FC<VillaItemProps> = ({
  config,
  isActive = true,
  wireframe = false,
}) => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const lightingPreset = useApartmentStore(
    (s) => s.customizationsByProperty[activePropertyId]?.lightingPreset ?? 'natural-daylight'
  );
  const preset = LIGHTING_PRESETS.find((p) => p.id === lightingPreset) ?? LIGHTING_PRESETS[0];

  const w = config.dimensions?.width ?? 2.36;
  const d = config.dimensions?.depth ?? 2.44;
  const waterMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uShallow: { value: new THREE.Color('#4aa8b8') },
      uDeep: { value: new THREE.Color('#134e6f') },
      uSky: { value: new THREE.Color(preset.isNight ? '#1e293b' : '#dbeafe') },
      uGlow: { value: preset.isNight ? 0.55 : 0.12 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (!waterMatRef.current) return;
    if (isActive) {
      waterMatRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    }
    waterMatRef.current.uniforms.uSky.value.set(preset.isNight ? '#1e293b' : '#dbeafe');
    waterMatRef.current.uniforms.uGlow.value = preset.isNight ? 0.55 : 0.12;
  });

  return (
    <group>
      {/* Stone Pool Coping Border */}
      <mesh position={[0, 0.08, -d / 2]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.24, 0.16, 0.16]} />
        <meshStandardMaterial color="#b8afa0" roughness={0.62} wireframe={wireframe} />
      </mesh>
      <mesh position={[0, 0.08, d / 2]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.24, 0.16, 0.16]} />
        <meshStandardMaterial color="#b8afa0" roughness={0.62} wireframe={wireframe} />
      </mesh>
      <mesh position={[-w / 2, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.16, d - 0.08]} />
        <meshStandardMaterial color="#b8afa0" roughness={0.62} wireframe={wireframe} />
      </mesh>
      <mesh position={[w / 2, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.16, d - 0.08]} />
        <meshStandardMaterial color="#b8afa0" roughness={0.62} wireframe={wireframe} />
      </mesh>

      {/* Dark Slate-Tile Submerged Basin Floor */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[w - 0.06, 0.04, d - 0.06]} />
        <meshStandardMaterial color="#1e3a4c" roughness={0.35} />
      </mesh>

      {/* Submerged Warm Pool Corner Lights */}
      {[
        [-w / 2 + 0.22, 0.04, -d / 2 + 0.22],
        [w / 2 - 0.22, 0.04, d / 2 - 0.22],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />
          <meshStandardMaterial
            color="#a5f3fc"
            emissive="#38bdf8"
            emissiveIntensity={preset.isNight ? 2.2 : 0.35}
          />
        </mesh>
      ))}

      {/* Animated Custom Ripple Water Surface */}
      <mesh position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w - 0.08, d - 0.08, 32, 32]} />
        <shaderMaterial
          ref={waterMatRef}
          transparent
          uniforms={uniforms}
          vertexShader={`
            uniform float uTime;
            varying vec2 vUv;
            varying float vWave;
            void main() {
              vUv = uv;
              vec3 pos = position;
              float w1 = sin(pos.x * 5.2 + uTime * 2.1) * 0.012;
              float w2 = cos(pos.y * 6.4 - uTime * 1.7) * 0.01;
              float w3 = sin((pos.x + pos.y) * 8.0 + uTime * 2.8) * 0.006;
              pos.z += w1 + w2 + w3;
              vWave = (w1 + w2 + w3) * 18.0;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `}
          fragmentShader={`
            uniform vec3 uShallow;
            uniform vec3 uDeep;
            uniform vec3 uSky;
            uniform float uGlow;
            varying vec2 vUv;
            varying float vWave;
            void main() {
              float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
              vec3 base = mix(uShallow, uDeep, smoothstep(0.0, 0.35, edge));
              float glint = smoothstep(0.15, 0.55, vWave) * 0.28;
              vec3 col = mix(base, uSky, 0.24 + glint) + vec3(0.12, 0.38, 0.48) * uGlow * (1.0 - edge);
              gl_FragColor = vec4(col, 0.84);
            }
          `}
        />
      </mesh>
    </group>
  );
};

/**
 * Detailed sculpted luxury sedan for the 3-car parking bay.
 */
export const LuxuryCar: React.FC<VillaItemProps> = ({ config, wireframe = false }) => {
  const paintColor = config.color ?? '#d6d3cd';

  // Sleek lower body profile (hood, beltline, rear deck)
  const lowerShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-2.12, 0.24);
    s.lineTo(-2.18, 0.48);
    s.lineTo(-2.12, 0.72);
    s.lineTo(-1.42, 0.79);
    s.lineTo(-1.12, 0.8);
    s.lineTo(0.85, 0.8);
    s.lineTo(1.52, 0.76);
    s.lineTo(2.08, 0.64);
    s.lineTo(2.2, 0.42);
    s.lineTo(2.14, 0.24);
    s.closePath();
    return s;
  }, []);

  const lowerGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(lowerShape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.08,
      bevelSegments: 5,
    });
    geo.translate(0, 0, -0.78);
    geo.computeVertexNormals();
    return geo;
  }, [lowerShape]);

  // Sculpted fastback cabin greenhouse profile (sloped windshield + curved roof + rear glass)
  const cabinShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.38, 0.76);
    s.quadraticCurveTo(-0.98, 1.24, -0.35, 1.3);
    s.lineTo(0.32, 1.3);
    s.quadraticCurveTo(0.76, 1.26, 1.15, 0.78);
    s.closePath();
    return s;
  }, []);

  const cabinGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(cabinShape, {
      depth: 1.38,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.05,
      bevelSegments: 4,
    });
    geo.translate(0, 0, -0.69);
    geo.computeVertexNormals();
    return geo;
  }, [cabinShape]);

  // Slightly smaller painted roof cap matching cabin curve
  const roofCapShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.88, 1.22);
    s.quadraticCurveTo(-0.35, 1.34, 0.32, 1.34);
    s.quadraticCurveTo(0.58, 1.32, 0.74, 1.2);
    s.lineTo(-0.88, 1.22);
    return s;
  }, []);

  const roofCapGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(roofCapShape, {
      depth: 1.28,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    geo.translate(0, 0, -0.64);
    geo.computeVertexNormals();
    return geo;
  }, [roofCapShape]);

  const wheelPositions: [number, number, number][] = [
    [-1.32, 0.33, 0.85],
    [1.32, 0.33, 0.85],
    [-1.32, 0.33, -0.85],
    [1.32, 0.33, -0.85],
  ];

  return (
    <group>
      {/* Sculpted Metallic Lower Body */}
      <mesh geometry={lowerGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={paintColor}
          metalness={0.62}
          roughness={0.18}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          envMapIntensity={1.35}
          wireframe={wireframe}
        />
      </mesh>

      {/* Glossy Tinted Cabin Greenhouse (Windshield, Side & Rear Glass) */}
      <mesh geometry={cabinGeo} castShadow>
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.9}
          roughness={0.06}
          clearcoat={1.0}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.86}
          envMapIntensity={1.5}
          wireframe={wireframe}
        />
      </mesh>

      {/* Painted Roof Panel & Shark-Fin Antenna */}
      <mesh geometry={roofCapGeo} castShadow>
        <meshPhysicalMaterial
          color={paintColor}
          metalness={0.62}
          roughness={0.18}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[-0.68, 1.38, 0]} castShadow>
        <boxGeometry args={[0.16, 0.08, 0.035]} />
        <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.28} />
      </mesh>

      {/* Chrome Side Window Beltline Trim */}
      {[-0.77, 0.77].map((tz, i) => (
        <mesh key={`trim-${i}`} position={[-0.08, 0.82, tz]}>
          <boxGeometry args={[2.15, 0.025, 0.02]} />
          <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.14} />
        </mesh>
      ))}

      {/* Dark Wheel-Arch Flares */}
      {wheelPositions.map((pos, i) => (
        <mesh
          key={`arch-${i}`}
          position={[pos[0], 0.36, pos[2] > 0 ? 0.82 : -0.82]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.38, 0.38, 0.14, 24, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#18181b" roughness={0.75} />
        </mesh>
      ))}

      {/* Sculpted Side Mirrors */}
      {[-0.93, 0.93].map((mz, i) => (
        <mesh key={`mir-${i}`} position={[0.78, 0.86, mz]} castShadow>
          <boxGeometry args={[0.17, 0.085, 0.16]} />
          <meshPhysicalMaterial color={paintColor} metalness={0.65} roughness={0.2} clearcoat={0.9} />
        </mesh>
      ))}

      {/* Dark Front Grille + Chrome Surround + Lower Splitter */}
      <mesh position={[2.24, 0.44, 0]}>
        <boxGeometry args={[0.05, 0.17, 0.96]} />
        <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[2.22, 0.27, 0]}>
        <boxGeometry args={[0.08, 0.04, 1.56]} />
        <meshStandardMaterial color="#18181b" roughness={0.45} />
      </mesh>

      {/* Slim LED Headlights (Front +X) */}
      {[-0.6, 0.6].map((lz, i) => (
        <mesh key={`hl-${i}`} position={[2.18, 0.6, lz]} rotation={[0, lz > 0 ? -0.18 : 0.18, 0]}>
          <boxGeometry args={[0.12, 0.075, 0.36]} />
          <meshStandardMaterial color="#f8fafc" emissive="#fef3c7" emissiveIntensity={1.25} />
        </mesh>
      ))}

      {/* Full-Width LED Tail Light Bar (Rear -X) */}
      <mesh position={[-2.22, 0.64, 0]}>
        <boxGeometry args={[0.05, 0.06, 1.5]} />
        <meshStandardMaterial color="#dc2626" emissive="#ef4444" emissiveIntensity={0.95} />
      </mesh>
      {/* Dual Chrome Exhaust Tips */}
      {[-0.56, 0.56].map((ez, i) => (
        <mesh key={`ex-${i}`} position={[-2.22, 0.28, ez]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.036, 0.036, 0.08, 14]} />
          <meshStandardMaterial color="#e4e4e7" metalness={0.95} roughness={0.14} />
        </mesh>
      ))}

      {/* 4 Multi-Spoke Alloy Wheels with Brake Discs & Rubber Tires */}
      {wheelPositions.map((pos, i) => (
        <group key={`wh-${i}`} position={pos} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.33, 0.33, 0.24, 28]} />
            <meshStandardMaterial color="#18181b" roughness={0.86} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.225, 0.225, 0.252, 24]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.16} />
          </mesh>
          {/* 5 Alloy Spokes */}
          {[0, 1, 2, 3, 4].map((sp) => (
            <mesh key={sp} rotation={[0, (sp * Math.PI * 2) / 5, 0]}>
              <boxGeometry args={[0.032, 0.264, 0.42]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.18} />
            </mesh>
          ))}
          <mesh>
            <cylinderGeometry args={[0.065, 0.065, 0.272, 16]} />
            <meshStandardMaterial color="#27272a" metalness={0.86} roughness={0.22} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Compact architectural U-shaped double-flight staircase (matches A24.pdf bottom-right living corner).
 * Stays cleanly under ceiling height so nothing pokes through the roof slab.
 */
export const VillaStaircase: React.FC<VillaItemProps> = ({ wireframe = false }) => {
  const flightW = 0.88;
  const stepsPerFlight = 6;
  const tread = 0.24;
  const riser = 0.19;
  const midY = stepsPerFlight * riser; // 1.14m landing height
  const gap = 0.08;
  const leftX = -(flightW / 2 + gap / 2);
  const rightX = flightW / 2 + gap / 2;
  const landingZ = -stepsPerFlight * tread - 0.36;

  return (
    <group>
      {/* Flight 1 (West/Left side, going North -Z from floor to mid-landing) */}
      {Array.from({ length: stepsPerFlight }).map((_, i) => (
        <group key={`f1-${i}`} position={[leftX, riser * (i + 0.5), -i * tread]}>
          <mesh position={[0, -0.015, 0]} castShadow receiveShadow>
            <boxGeometry args={[flightW, riser, tread]} />
            <meshStandardMaterial color="#e5dfd5" roughness={0.78} wireframe={wireframe} />
          </mesh>
          <mesh position={[0, riser / 2, 0.01]} castShadow receiveShadow>
            <boxGeometry args={[flightW + 0.03, 0.035, tread + 0.03]} />
            <meshStandardMaterial color="#8f6745" roughness={0.44} wireframe={wireframe} />
          </mesh>
        </group>
      ))}

      {/* Mid-Landing connecting Flight 1 & Flight 2 */}
      <mesh position={[0, midY - riser * 0.4, landingZ]} castShadow receiveShadow>
        <boxGeometry args={[flightW * 2 + gap + 0.04, 0.14, 0.78]} />
        <meshStandardMaterial color="#8f6745" roughness={0.44} wireframe={wireframe} />
      </mesh>
      {/* Support plinth under mid-landing */}
      <mesh position={[0, (midY - riser * 0.4) / 2, landingZ]} receiveShadow>
        <boxGeometry args={[flightW * 2 + gap, midY - riser * 0.4, 0.72]} />
        <meshStandardMaterial color="#e5dfd5" roughness={0.82} wireframe={wireframe} />
      </mesh>

      {/* Flight 2 (East/Right side, climbing back South +Z cleanly below ceiling) */}
      {Array.from({ length: stepsPerFlight }).map((_, i) => (
        <group
          key={`f2-${i}`}
          position={[rightX, midY + riser * (i + 0.5), landingZ + 0.48 + i * tread]}
        >
          <mesh position={[0, -0.015, 0]} castShadow receiveShadow>
            <boxGeometry args={[flightW, riser, tread]} />
            <meshStandardMaterial color="#e5dfd5" roughness={0.78} wireframe={wireframe} />
          </mesh>
          <mesh position={[0, riser / 2, -0.01]} castShadow receiveShadow>
            <boxGeometry args={[flightW + 0.03, 0.035, tread + 0.03]} />
            <meshStandardMaterial color="#8f6745" roughness={0.44} wireframe={wireframe} />
          </mesh>
        </group>
      ))}

      {/* Central Sleek Steel Handrail Divider (kept strictly below ceiling height) */}
      <mesh position={[0, midY + 0.75, landingZ * 0.5 + 0.08]}>
        <boxGeometry args={[0.04, 0.045, Math.abs(landingZ) + 0.1]} />
        <meshStandardMaterial color="#27272a" metalness={0.82} roughness={0.24} />
      </mesh>
      {[0, landingZ * 0.5, landingZ + 0.3].map((pz, i) => (
        <mesh key={`p-${i}`} position={[0, (midY + 0.75) / 2 + 0.2, pz]}>
          <cylinderGeometry args={[0.018, 0.018, midY + 0.35, 10]} />
          <meshStandardMaterial color="#27272a" metalness={0.82} roughness={0.24} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Multi-layered landscaped shade tree with gentle wind sway.
 */
export const GardenTree: React.FC<VillaItemProps> = ({ config, wireframe = false }) => {
  const crownRef = useRef<THREE.Group>(null);
  const scale = config.dimensions?.height ? config.dimensions.height / 4.2 : 1;

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 0.7 + config.position[0]) * 0.025;
  });

  return (
    <group scale={[scale, scale, scale]}>
      {/* Tapered Bark Trunk */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.2, 2.7, 12]} />
        <meshStandardMaterial color="#5c4636" roughness={0.92} wireframe={wireframe} />
      </mesh>
      {/* Multi-Cluster Foliage Crown */}
      <group ref={crownRef} position={[0, 2.8, 0]}>
        {[
          { pos: [0, 0.45, 0], r: 1.05, c: '#3d6b35' },
          { pos: [-0.65, 0.1, 0.35], r: 0.78, c: '#4c7c3e' },
          { pos: [0.68, 0.05, -0.32], r: 0.82, c: '#365f30' },
          { pos: [0.22, 0.85, 0.38], r: 0.72, c: '#5b8a49' },
          { pos: [-0.35, 0.72, -0.42], r: 0.68, c: '#46733b' },
        ].map((cl, i) => (
          <mesh
            key={i}
            position={cl.pos as [number, number, number]}
            castShadow
            receiveShadow
          >
            <dodecahedronGeometry args={[cl.r, 1]} />
            <meshStandardMaterial color={cl.c} roughness={0.8} wireframe={wireframe} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * Landscaped rectangular stepping-stone pathway with bollard lights.
 */
export const SteppingStonePath: React.FC<VillaItemProps> = ({ wireframe = false }) => {
  const count = 9;
  const spacing = 0.68;
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const lightingPreset = useApartmentStore(
    (s) => s.customizationsByProperty[activePropertyId]?.lightingPreset ?? 'natural-daylight'
  );
  const preset = LIGHTING_PRESETS.find((p) => p.id === lightingPreset) ?? LIGHTING_PRESETS[0];

  return (
    <group>
      {/* Gravel / Lawn Bed */}
      <mesh position={[0, 0.008, 0]} receiveShadow>
        <boxGeometry args={[1.55, 0.016, count * spacing + 0.5]} />
        <meshStandardMaterial color="#4e7540" roughness={0.94} wireframe={wireframe} />
      </mesh>
      {/* Individual Rectangular Stepping Stones */}
      {Array.from({ length: count }).map((_, i) => {
        const z = (i - (count - 1) / 2) * spacing;
        return (
          <group key={i} position={[0, 0.032, z]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.98, 0.048, 0.44]} />
              <meshStandardMaterial color="#c9c2b5" roughness={0.76} wireframe={wireframe} />
            </mesh>
            {/* Alternating Low-Level Pathway Bollard Lights */}
            {i % 2 === 0 && (
              <group position={[-0.62, 0.14, 0]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.035, 0.04, 0.34, 10]} />
                  <meshStandardMaterial color="#27272a" metalness={0.72} roughness={0.3} />
                </mesh>
                <mesh position={[0, 0.14, 0]}>
                  <cylinderGeometry args={[0.03, 0.03, 0.08, 10]} />
                  <meshStandardMaterial
                    color="#fff4d6"
                    emissive="#fbbf24"
                    emissiveIntensity={preset.isNight ? 2.4 : 0.2}
                  />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
};
