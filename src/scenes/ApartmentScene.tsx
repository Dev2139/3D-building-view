import React, { Suspense } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { ApartmentModel } from '../components/3d/ApartmentModel';
import { SceneLighting } from './SceneLighting';
import { CameraRig } from './CameraRig';
import { WalkthroughController } from './WalkthroughController';
import { useApartmentStore } from '../store/useApartmentStore';
import { useResponsiveBreakpoints } from '../hooks/useMediaQuery';

export const ApartmentScene: React.FC = () => {
  const selectRoom = useApartmentStore((s) => s.selectRoom);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const { isMobile } = useResponsiveBreakpoints();

  return (
    <div className="relative h-full w-full touch-none select-none">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        resize={{ scroll: false, debounce: 0 }}
        style={{ width: '100%', height: '100%', display: 'block' }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
        onPointerMissed={() => {
          if (viewMode !== 'walkthrough') {
            selectRoom(null);
          }
        }}
      >
        <Suspense fallback={null}>
          <SceneLighting />
          <CameraRig />
          <WalkthroughController />
          <ApartmentModel />
        </Suspense>
      </Canvas>
    </div>
  );
};
