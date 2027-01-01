import React, { Component, ReactNode, Suspense, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import { getPropertyById } from '../data/properties';
import { GRAPHICS_PRESETS, LIGHTING_PRESETS } from '../data/materials';
import { HDRI_REGISTRY } from '../data/assetRegistry';
import { useApartmentStore } from '../store/useApartmentStore';

class HdriErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function kelvinToHex(kelvin: number): string {
  // Approximate warm-to-cool architectural light tint (2700K..6500K)
  const t = THREE.MathUtils.clamp((kelvin - 2700) / (6500 - 2700), 0, 1);
  const warm = new THREE.Color('#ffcc91');
  const neutral = new THREE.Color('#fff4e4');
  const cool = new THREE.Color('#eef6ff');
  if (t < 0.5) {
    return `#${warm.lerp(neutral, t * 2).getHexString()}`;
  }
  return `#${neutral.lerp(cool, (t - 0.5) * 2).getHexString()}`;
}

export const SceneLighting: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const exportRequest = useApartmentStore((s) => s.exportRequest);
  const customization = useApartmentStore(
    (s) => s.customizationsByProperty[activePropertyId]
  );

  const { gl } = useThree();
  const property = getPropertyById(activePropertyId);
  const custom = customization ?? property.defaultCustomization;
  const graphics = GRAPHICS_PRESETS[graphicsPreset];

  const preset =
    LIGHTING_PRESETS.find((p) => p.id === custom.lightingPreset) ?? LIGHTING_PRESETS[0];

  useEffect(() => {
    gl.toneMappingExposure = custom.exposure;
  }, [gl, custom.exposure]);

  // Compute 3D Sun Direction from azimuth & elevation
  const sunPosition = useMemo<[number, number, number]>(() => {
    const az = THREE.MathUtils.degToRad(custom.sunAzimuth);
    const el = THREE.MathUtils.degToRad(custom.sunElevation);
    const r = 20;
    return [
      r * Math.cos(el) * Math.sin(az),
      Math.max(2, r * Math.sin(el)),
      r * Math.cos(el) * Math.cos(az),
    ];
  }, [custom.sunAzimuth, custom.sunElevation]);

  const interiorTint = useMemo(
    () => kelvinToHex(custom.colorTemperature),
    [custom.colorTemperature]
  );

  // Pick up to 6 key rooms for non-shadow-casting interior lights (performance-aware)
  const roomLights = useMemo(() => {
    const priorities = ['living', 'dining', 'kitchen', 'bedroom1', 'bedroom2', 'bedroom3', 'balcony'];
    return property.rooms
      .filter((r) => priorities.includes(r.id))
      .slice(0, 7);
  }, [property.rooms]);

  const isTransparentExport =
    exportRequest?.kind === 'transparent-png';

  const hdriUrl = useMemo(() => {
    switch (custom.lightingPreset) {
      case 'night-mode':
        return HDRI_REGISTRY.night_warm.url;
      case 'golden-hour':
      case 'evening-lighting':
        return HDRI_REGISTRY.golden_hour.url;
      case 'afternoon-light':
        return HDRI_REGISTRY.clear_sky.url;
      default:
        return HDRI_REGISTRY.studio_day.url;
    }
  }, [custom.lightingPreset]);

  const fallbackEnv = (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={[preset.isNight ? '#111827' : '#f3efe8']} />
      <mesh position={[0, 9, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshBasicMaterial color={preset.isNight ? '#334155' : '#ffffff'} />
      </mesh>
      <mesh position={[12, 4, 6]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[14, 9]} />
        <meshBasicMaterial color={preset.isNight ? '#475569' : '#fff5e4'} />
      </mesh>
    </Environment>
  );

  const isInteriorView = viewMode === 'walkthrough' || viewMode === 'cinematic';
  const effectiveInteriorIntensity = isInteriorView
    ? Math.max(0.65, custom.interiorIntensity * 1.45)
    : custom.interiorIntensity;

  return (
    <>
      {!isTransparentExport && (
        <>
          <color attach="background" args={[preset.skyHex]} />
          <fog attach="fog" args={[preset.skyHex, 36, 72]} />
        </>
      )}

      <ambientLight intensity={custom.ambientIntensity} color={preset.isNight ? '#94a3b8' : '#fffdf8'} />
      <hemisphereLight
        intensity={custom.ambientIntensity * 1.15}
        color={preset.isNight ? '#475569' : '#f4f7fb'}
        groundColor={preset.isNight ? '#1e293b' : '#9c9284'}
      />

      {/* Single Primary Shadow-Casting Sun/Moon Light */}
      <directionalLight
        position={sunPosition}
        intensity={custom.sunIntensity}
        color={preset.sunHex}
        castShadow
        shadow-mapSize-width={graphics.shadowMapSize}
        shadow-mapSize-height={graphics.shadowMapSize}
        shadow-camera-near={1}
        shadow-camera-far={activePropertyId === 'a24-villa' ? 68 : 48}
        shadow-camera-left={activePropertyId === 'a24-villa' ? -16 : -11}
        shadow-camera-right={activePropertyId === 'a24-villa' ? 16 : 11}
        shadow-camera-top={activePropertyId === 'a24-villa' ? 16 : 11}
        shadow-camera-bottom={activePropertyId === 'a24-villa' ? -16 : -11}
        shadow-bias={-0.0003}
        shadow-normalBias={0.025}
        shadow-radius={2.5}
      />

      {/* Soft Counter-Fill Rim Light */}
      <directionalLight
        position={[-sunPosition[0] * 0.6, 8, -sunPosition[2] * 0.6]}
        intensity={preset.isNight ? 0.2 : 0.32}
        color={preset.isNight ? '#64748b' : '#cfe2fa'}
      />

      {/* Performance-Aware Interior Room Lights */}
      {roomLights.map((room) => {
        const isOn = custom.roomLights[room.id] ?? true;
        if (!isOn || effectiveInteriorIntensity <= 0.01) return null;
        return (
          <pointLight
            key={room.id}
            position={[room.center[0], isInteriorView ? 2.62 : 2.7, room.center[1]]}
            intensity={effectiveInteriorIntensity}
            distance={10.5}
            decay={1.55}
            color={interiorTint}
          />
        );
      })}

      {/* Ground Contact Shadows (baked once per property/shadow update; disabled in Performance preset) */}
      {graphics.enableContactShadows && (
        <ContactShadows
          key={`${property.id}-${graphicsPreset}`}
          frames={1}
          position={[0, -property.slabThickness - 0.005, 0]}
          opacity={custom.shadowIntensity}
          scale={26}
          blur={2.0}
          far={5}
          resolution={graphics.contactShadowsRes}
          color="#1c1917"
        />
      )}

      {/* Photorealistic CC0 HDRI Reflections (fast studio IBL in Performance mode) */}
      {graphicsPreset === 'performance' ? (
        fallbackEnv
      ) : (
        <HdriErrorBoundary fallback={fallbackEnv}>
          <Suspense fallback={fallbackEnv}>
            <Environment
              files={hdriUrl}
              environmentIntensity={preset.isNight ? 0.38 : 0.55}
              frames={1}
            />
          </Suspense>
        </HdriErrorBoundary>
      )}
    </>
  );
};
