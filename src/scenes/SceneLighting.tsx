import React from 'react';
import { ContactShadows, Environment } from '@react-three/drei';
import { useApartmentStore } from '../store/useApartmentStore';
import { useResponsiveBreakpoints } from '../hooks/useMediaQuery';

export const SceneLighting: React.FC = () => {
  const lightingMode = useApartmentStore((s) => s.lightingMode);
  const lightingIntensity = useApartmentStore((s) => s.lightingIntensity);
  const { isMobile } = useResponsiveBreakpoints();

  const isDay = lightingMode === 'day';
  const mult = lightingIntensity;
  const shadowSize = isMobile ? 1024 : 2048;

  return (
    <>
      <color attach="background" args={[isDay ? '#edeae4' : '#0f141e']} />
      <fog attach="fog" args={[isDay ? '#edeae4' : '#0f141e', 24, 52]} />

      {/* Base Ambient & Sky-Ground Fill */}
      <ambientLight intensity={(isDay ? 0.55 : 0.22) * mult} color={isDay ? '#fffdf8' : '#94a3b8'} />
      <hemisphereLight
        intensity={(isDay ? 0.55 : 0.25) * mult}
        color={isDay ? '#fffaf0' : '#475569'}
        groundColor={isDay ? '#d6cfc2' : '#1e293b'}
      />

      {/* Primary Sun / Moon Directional Light */}
      <directionalLight
        position={isDay ? [11, 16, 10] : [-9, 14, -8]}
        intensity={(isDay ? 1.55 : 0.45) * mult}
        color={isDay ? '#fff6e8' : '#a5b4fc'}
        castShadow
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={42}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
      />

      {/* Soft Secondary Rim Light */}
      <directionalLight
        position={[-10, 8, -9]}
        intensity={(isDay ? 0.38 : 0.18) * mult}
        color={isDay ? '#dbeafe' : '#64748b'}
      />

      {/* Warm Architectural Interior Lights */}
      <pointLight
        position={[-0.15, 2.75, 3.1]}
        intensity={(isDay ? 0.25 : 2.8) * mult}
        distance={9}
        decay={1.6}
        color="#ffdba8"
      />
      <pointLight
        position={[1.15, 2.75, 0.35]}
        intensity={(isDay ? 0.2 : 2.2) * mult}
        distance={8}
        decay={1.6}
        color="#ffe2b8"
      />
      <pointLight
        position={[3.6, 2.75, 0.7]}
        intensity={(isDay ? 0.25 : 2.4) * mult}
        distance={7}
        decay={1.6}
        color="#fff0d6"
      />
      <pointLight
        position={[-3.05, 2.75, -0.1]}
        intensity={(isDay ? 0.15 : 2.1) * mult}
        distance={7}
        decay={1.6}
        color="#ffd7a3"
      />
      <pointLight
        position={[1.65, 2.75, -2.8]}
        intensity={(isDay ? 0.15 : 2.1) * mult}
        distance={7}
        decay={1.6}
        color="#ffd7a3"
      />
      <pointLight
        position={[-3.1, 2.7, -2.55]}
        intensity={(isDay ? 0.15 : 1.5) * mult}
        distance={5}
        decay={1.8}
        color="#f8fafc"
      />
      <pointLight
        position={[-3.5, 2.4, 3.2]}
        intensity={(isDay ? 0.05 : 1.4) * mult}
        distance={6}
        decay={1.8}
        color="#ffcf96"
      />

      {/* Ground Contact Shadows (adaptive resolution for mobile performance) */}
      <ContactShadows
        position={[0, -0.185, 0]}
        opacity={isDay ? 0.35 : 0.55}
        scale={22}
        blur={2.1}
        far={5}
        resolution={isMobile ? 256 : 512}
        color="#1c1917"
      />

      {/* Procedural Studio Environment Reflections */}
      <Environment resolution={isMobile ? 64 : 128} frames={1}>
        <color attach="background" args={[isDay ? '#f3efe8' : '#111827']} />
        <mesh position={[0, 8, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshBasicMaterial color={isDay ? '#ffffff' : '#334155'} />
        </mesh>
        <mesh position={[10, 3, 6]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[12, 8]} />
          <meshBasicMaterial color={isDay ? '#fff5e4' : '#475569'} />
        </mesh>
      </Environment>
    </>
  );
};
