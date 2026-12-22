import { useEffect, useState } from 'react';
import { FloorMaterialId, FurnitureMaterialId, GraphicsPresetId, WallMaterialId } from '../types/property';
import { GRAPHICS_PRESETS } from '../data/materials';
import {
  PbrMapSet,
  loadFloorPbrMaps,
  loadFurniturePbrMaps,
  loadWallPbrMaps,
} from '../utils/textures';

const EMPTY_MAPS: PbrMapSet = { map: null, normalMap: null, roughnessMap: null };

export function useFloorPbrMaps(floorId: FloorMaterialId, graphicsPreset: GraphicsPresetId): PbrMapSet {
  const [maps, setMaps] = useState<PbrMapSet>(EMPTY_MAPS);
  const preset = GRAPHICS_PRESETS[graphicsPreset];
  const enableNormalMaps = graphicsPreset === 'high' || graphicsPreset === 'ultra';

  useEffect(() => {
    if (graphicsPreset === 'performance') {
      setMaps(EMPTY_MAPS);
      return;
    }
    let alive = true;
    loadFloorPbrMaps(floorId, preset.anisotropy, enableNormalMaps).then((res) => {
      if (alive) setMaps(res);
    });
    return () => {
      alive = false;
    };
  }, [floorId, graphicsPreset, preset.anisotropy, enableNormalMaps]);

  return maps;
}

export function useWallPbrMaps(wallId: WallMaterialId, graphicsPreset: GraphicsPresetId): PbrMapSet {
  const [maps, setMaps] = useState<PbrMapSet>(EMPTY_MAPS);
  const preset = GRAPHICS_PRESETS[graphicsPreset];
  const enableNormalMaps = graphicsPreset === 'high' || graphicsPreset === 'ultra';

  useEffect(() => {
    if (graphicsPreset === 'performance' || !enableNormalMaps) {
      setMaps(EMPTY_MAPS);
      return;
    }
    let alive = true;
    loadWallPbrMaps(wallId, preset.anisotropy, true).then((res) => {
      if (alive) setMaps(res);
    });
    return () => {
      alive = false;
    };
  }, [wallId, graphicsPreset, preset.anisotropy, enableNormalMaps]);

  return maps;
}

export function useFurniturePbrMaps(
  matType: FurnitureMaterialId,
  graphicsPreset: GraphicsPresetId
): PbrMapSet {
  const [maps, setMaps] = useState<PbrMapSet>(EMPTY_MAPS);
  const preset = GRAPHICS_PRESETS[graphicsPreset];
  const enableNormalMaps = graphicsPreset === 'high' || graphicsPreset === 'ultra';

  useEffect(() => {
    if (graphicsPreset === 'performance') {
      setMaps(EMPTY_MAPS);
      return;
    }
    let alive = true;
    loadFurniturePbrMaps(matType, preset.anisotropy, enableNormalMaps).then((res) => {
      if (alive) setMaps(res);
    });
    return () => {
      alive = false;
    };
  }, [matType, graphicsPreset, preset.anisotropy, enableNormalMaps]);

  return maps;
}
