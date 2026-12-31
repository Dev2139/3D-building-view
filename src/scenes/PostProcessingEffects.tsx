import React from 'react';
import { EffectComposer, N8AO, SMAA } from '@react-three/postprocessing';
import { GRAPHICS_PRESETS } from '../data/materials';
import { useApartmentStore } from '../store/useApartmentStore';

export const PostProcessingEffects: React.FC = () => {
  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const graphics = GRAPHICS_PRESETS[graphicsPreset];

  if (!graphics.enablePostprocessing || viewMode === 'wireframe' || viewMode === 'top') {
    return null;
  }

  return (
    <EffectComposer key={`${graphicsPreset}-${viewMode === 'walkthrough' ? 'wt' : 'orb'}`} multisampling={graphicsPreset === 'ultra' ? 4 : 0}>
      <N8AO
        aoRadius={0.65}
        intensity={graphicsPreset === 'ultra' ? 1.9 : 1.55}
        distanceFalloff={0.7}
        quality={graphicsPreset === 'ultra' ? 'medium' : 'performance'}
      />
      <SMAA />
    </EffectComposer>
  );
};
