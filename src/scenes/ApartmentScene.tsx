import React, { Suspense } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { ApartmentModel } from '../components/architecture/ApartmentModel';
import { SceneLighting } from './SceneLighting';
import { CameraRig } from './CameraRig';
import { WalkthroughController } from './WalkthroughController';
import { CinematicTourController } from './CinematicTourController';
import { PostProcessingEffects } from './PostProcessingEffects';
import { GRAPHICS_PRESETS } from '../data/materials';
import { useApartmentStore } from '../store/useApartmentStore';

export const ApartmentScene: React.FC = () => {
  const selectRoom = useApartmentStore((s) => s.selectRoom);
  const selectObject = useApartmentStore((s) => s.selectObject);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);

  const graphics = GRAPHICS_PRESETS[graphicsPreset];

  return (
    <div className="relative h-full w-full touch-none select-none">
      <Canvas
        shadows
        dpr={graphics.dprRange}
        resize={{ scroll: false, debounce: 0 }}
        style={{ width: '100%', height: '100%', display: 'block' }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.98,
        }}
        onPointerMissed={() => {
          if (viewMode !== 'walkthrough' && viewMode !== 'cinematic') {
            selectObject(null);
            selectRoom(null);
          }
        }}
      >
        <Suspense fallback={null}>
          <SceneLighting />
          <CameraRig />
          <WalkthroughController />
          <CinematicTourController />
          <ApartmentModel />
          <PostProcessingEffects />
        </Suspense>
      </Canvas>
    </div>
  );
};
