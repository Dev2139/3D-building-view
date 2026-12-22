import * as THREE from 'three';
import { FloorMaterialId, FurnitureMaterialId, WallMaterialId } from '../types/property';
import { TEXTURE_REGISTRY } from '../data/assetRegistry';

const textureCache = new Map<string, THREE.CanvasTexture>();
const imageTextureCache = new Map<string, THREE.Texture>();
const textureLoader = new THREE.TextureLoader();

export interface PbrMapSet {
  map: THREE.Texture | null;
  normalMap: THREE.Texture | null;
  roughnessMap: THREE.Texture | null;
}

function loadUrlTexture(
  url: string | undefined,
  repeatX: number,
  repeatY: number,
  isColor: boolean,
  anisotropy: number
): Promise<THREE.Texture | null> {
  if (!url) return Promise.resolve(null);
  const key = `${url}|${repeatX.toFixed(2)}|${repeatY.toFixed(2)}|${isColor ? 'c' : 'd'}|${anisotropy}`;
  const existing = imageTextureCache.get(key);
  if (existing) return Promise.resolve(existing);

  return new Promise((resolve) => {
    textureLoader.load(
      url,
      (tex) => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
        tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.anisotropy = anisotropy;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        imageTextureCache.set(key, tex);
        resolve(tex);
      },
      undefined,
      () => resolve(null)
    );
  });
}

export async function loadPbrMapSet(
  registryKey: string,
  anisotropy = 8,
  includeDetailMaps = true,
  repeatOverride?: [number, number]
): Promise<PbrMapSet> {
  const def = TEXTURE_REGISTRY[registryKey];
  if (!def) return { map: null, normalMap: null, roughnessMap: null };

  const rx = repeatOverride ? repeatOverride[0] : def.repeatScale;
  const ry = repeatOverride ? repeatOverride[1] : def.repeatScale;

  const [map, normalMap, roughnessMap] = await Promise.all([
    loadUrlTexture(def.diff, rx, ry, true, anisotropy),
    includeDetailMaps ? loadUrlTexture(def.normal, rx, ry, false, anisotropy) : Promise.resolve(null),
    includeDetailMaps ? loadUrlTexture(def.roughness, rx, ry, false, anisotropy) : Promise.resolve(null),
  ]);

  return { map, normalMap, roughnessMap };
}

export async function loadFloorPbrMaps(
  floorId: FloorMaterialId,
  anisotropy = 8,
  includeDetailMaps = true
): Promise<PbrMapSet> {
  return loadPbrMapSet(floorId, anisotropy, includeDetailMaps);
}

export async function loadWallPbrMaps(
  wallId: WallMaterialId,
  anisotropy = 4,
  includeDetailMaps = true
): Promise<PbrMapSet> {
  if (wallId === 'concrete') {
    return loadPbrMapSet('concrete-floor', anisotropy, includeDetailMaps, [1.2, 1.2]);
  }
  if (wallId === 'wood-panel') {
    return loadPbrMapSet('natural-oak', anisotropy, includeDetailMaps, [1.5, 1.5]);
  }
  return loadPbrMapSet('wall-plaster', anisotropy, includeDetailMaps, [1.5, 1.5]);
}

export async function loadFurniturePbrMaps(
  matType: FurnitureMaterialId,
  anisotropy = 4,
  includeDetailMaps = true
): Promise<PbrMapSet> {
  switch (matType) {
    case 'fabric':
      return loadPbrMapSet('fabric-pattern', anisotropy, includeDetailMaps);
    case 'leather':
      return loadPbrMapSet('fabric-leather', anisotropy, includeDetailMaps);
    case 'velvet':
      return loadPbrMapSet('fabric-velvet', anisotropy, includeDetailMaps);
    case 'natural-wood':
      return loadPbrMapSet('natural-oak', anisotropy, includeDetailMaps, [1.4, 1.4]);
    case 'dark-wood':
      return loadPbrMapSet('dark-walnut', anisotropy, includeDetailMaps, [1.4, 1.4]);
    default:
      return { map: null, normalMap: null, roughnessMap: null };
  }
}

function createCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true,
  anisotropy = 8
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function getFloorTexture(type: FloorMaterialId, anisotropy = 8): THREE.CanvasTexture {
  const key = `floor-${type}-${anisotropy}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const [canvas, ctx] = createCanvas(size);

  if (type === 'white-marble' || type === 'italian-marble') {
    const isWhite = type === 'white-marble';
    ctx.fillStyle = isWhite ? '#f3f1ec' : '#e6ded1';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = isWhite ? 'rgba(175, 173, 168, 0.25)' : 'rgba(168, 152, 134, 0.3)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 28; i++) {
      ctx.beginPath();
      let x = (i * 73) % size;
      let y = (i * 41) % size;
      ctx.moveTo(x, y);
      for (let s = 0; s < 7; s++) {
        x += ((i * 19 + s * 37) % 64) - 28;
        y += 32 + ((i * 13 + s * 29) % 38);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.strokeStyle = isWhite ? 'rgba(190, 188, 182, 0.45)' : 'rgba(160, 148, 132, 0.42)';
    ctx.lineWidth = 2;
    const step = size / 2;
    for (let i = 0; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0);
      ctx.lineTo(i * step, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * step);
      ctx.lineTo(size, i * step);
      ctx.stroke();
    }
  } else if (type === 'natural-oak' || type === 'dark-walnut') {
    const isWalnut = type === 'dark-walnut';
    ctx.fillStyle = isWalnut ? '#6d4e37' : '#cca97e';
    ctx.fillRect(0, 0, size, size);

    const plankRows = 8;
    const plankH = size / plankRows;
    for (let r = 0; r < plankRows; r++) {
      const y = r * plankH;
      const toneShift = ((r * 29) % 18) - 9;
      const baseR = (isWalnut ? 109 : 204) + toneShift;
      const baseG = (isWalnut ? 78 : 169) + toneShift;
      const baseB = (isWalnut ? 55 : 126) + Math.round(toneShift * 0.7);
      ctx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
      ctx.fillRect(0, y, size, plankH - 1.5);

      ctx.strokeStyle = isWalnut ? 'rgba(48, 30, 18, 0.25)' : 'rgba(145, 110, 72, 0.2)';
      ctx.lineWidth = 1;
      for (let g = 0; g < 6; g++) {
        const gy = y + 6 + g * ((plankH - 10) / 6);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(size * 0.3, gy + (g % 2 ? 2 : -2), size * 0.7, gy - (g % 2 ? 2 : -2), size, gy);
        ctx.stroke();
      }

      ctx.fillStyle = isWalnut ? 'rgba(38, 24, 15, 0.58)' : 'rgba(128, 102, 72, 0.45)';
      ctx.fillRect(0, y + plankH - 1.5, size, 1.5);
      const jointX = ((r * 173 + 90) % (size - 80)) + 40;
      ctx.fillRect(jointX, y, 1.5, plankH);
    }
  } else if (type === 'herringbone-wood') {
    ctx.fillStyle = '#bc966b';
    ctx.fillRect(0, 0, size, size);
    const pw = 64;
    const ph = 24;
    for (let y = -size; y < size * 2; y += ph) {
      for (let x = -size; x < size * 2; x += pw) {
        const shade = (((x * 7 + y * 13) % 20) + 20) % 20 - 10;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((x / pw) % 2 === 0 ? Math.PI / 4 : -Math.PI / 4);
        ctx.fillStyle = `rgb(${188 + shade}, ${150 + shade}, ${107 + Math.round(shade * 0.7)})`;
        ctx.fillRect(0, 0, pw - 2, ph - 2);
        ctx.strokeStyle = 'rgba(110, 80, 50, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(0, 0, pw - 2, ph - 2);
        ctx.restore();
      }
    }
  } else if (type === 'ceramic-tiles') {
    ctx.fillStyle = '#c5d4dd';
    ctx.fillRect(0, 0, size, size);
    const cells = 4;
    const cell = size / cells;
    for (let gx = 0; gx < cells; gx++) {
      for (let gy = 0; gy < cells; gy++) {
        const shade = ((gx * 7 + gy * 13) % 10) - 5;
        ctx.fillStyle = `rgb(${195 + shade}, ${212 + shade}, ${222 + shade})`;
        ctx.fillRect(gx * cell + 2, gy * cell + 2, cell - 4, cell - 4);
      }
    }
    ctx.strokeStyle = 'rgba(244, 246, 248, 0.85)';
    ctx.lineWidth = 3;
    for (let i = 0; i <= cells; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cell, 0);
      ctx.lineTo(i * cell, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cell);
      ctx.lineTo(size, i * cell);
      ctx.stroke();
    }
  } else if (type === 'deck-teak') {
    ctx.fillStyle = '#8b6a4e';
    ctx.fillRect(0, 0, size, size);
    const slats = 10;
    const slatH = size / slats;
    for (let i = 0; i < slats; i++) {
      const y = i * slatH;
      const delta = ((i * 19) % 16) - 8;
      ctx.fillStyle = `rgb(${148 + delta}, ${112 + delta}, ${82 + delta})`;
      ctx.fillRect(0, y + 2, size, slatH - 5);
      ctx.fillStyle = '#4f3a29';
      ctx.fillRect(0, y + slatH - 3, size, 3);
    }
  } else if (type === 'terrazzo') {
    ctx.fillStyle = '#dcd9d2';
    ctx.fillRect(0, 0, size, size);
    const chips = ['#a8a29e', '#78716c', '#c7bfb3', '#e7e5e4', '#8b7e74'];
    for (let i = 0; i < 460; i++) {
      ctx.fillStyle = chips[i % chips.length];
      const cx = (i * 97) % size;
      const cy = (i * 151) % size;
      const r = 2 + (i % 5);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (type === 'granite') {
    ctx.fillStyle = '#7e7e7b';
    ctx.fillRect(0, 0, size, size);
    const specks = ['#525252', '#a3a3a3', '#3f3f46', '#d4d4d8', '#686868'];
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = specks[i % specks.length];
      ctx.fillRect((i * 71) % size, (i * 113) % size, 2 + (i % 3), 2 + (i % 2));
    }
    ctx.strokeStyle = 'rgba(45,45,45,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, size / 2, size / 2);
    ctx.strokeRect(size / 2, size / 2, size / 2, size / 2);
  } else {
    // concrete-floor
    ctx.fillStyle = '#bfbeb9';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1800; i++) {
      const v = 175 + ((i * 31) % 24);
      ctx.fillStyle = `rgba(${v}, ${v - 1}, ${v - 4}, 0.45)`;
      ctx.fillRect((i * 61) % size, (i * 97) % size, 4, 4);
    }
    ctx.strokeStyle = 'rgba(130, 128, 122, 0.38)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, size - 2, size - 2);
  }

  const repeat = type === 'ceramic-tiles' ? 1.5 : 0.7;
  const tex = finalizeTexture(canvas, repeat, repeat, true, anisotropy);
  textureCache.set(key, tex);
  return tex;
}

export function getFloorBumpTexture(type: FloorMaterialId): THREE.CanvasTexture {
  const key = `floor-bump-${type}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const [canvas, ctx] = createCanvas(size);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  if (type === 'natural-oak' || type === 'dark-walnut' || type === 'deck-teak') {
    const rows = type === 'deck-teak' ? 10 : 8;
    const h = size / rows;
    ctx.fillStyle = '#383838';
    for (let i = 0; i < rows; i++) {
      ctx.fillRect(0, i * h + h - 2, size, 2);
    }
  } else if (type === 'ceramic-tiles' || type === 'white-marble' || type === 'italian-marble') {
    const cells = type === 'ceramic-tiles' ? 4 : 2;
    const step = size / cells;
    ctx.strokeStyle = '#353535';
    ctx.lineWidth = 3;
    for (let i = 0; i <= cells; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0);
      ctx.lineTo(i * step, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * step);
      ctx.lineTo(size, i * step);
      ctx.stroke();
    }
  } else {
    for (let i = 0; i < 1600; i++) {
      const v = 114 + ((i * 23) % 26);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect((i * 47) % size, (i * 83) % size, 2, 2);
    }
  }

  const repeat = type === 'ceramic-tiles' ? 1.5 : 0.7;
  const tex = finalizeTexture(canvas, repeat, repeat, false, 4);
  textureCache.set(key, tex);
  return tex;
}

export function getRugTexture(baseHex = '#dfd6c8'): THREE.CanvasTexture {
  const key = `rug-woven-${baseHex}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const [canvas, ctx] = createCanvas(size);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
  ctx.lineWidth = 2;
  for (let i = 0; i < size; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.16)';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, size - 24, size - 24);

  const tex = finalizeTexture(canvas, 1, 1, true, 4);
  textureCache.set(key, tex);
  return tex;
}

export function getWallBumpTexture(materialId: WallMaterialId): THREE.CanvasTexture {
  const key = `wall-bump-${materialId}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const [canvas, ctx] = createCanvas(size);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  if (materialId === 'wood-panel') {
    for (let x = 0; x < size; x += 16) {
      ctx.fillStyle = '#9a9a9a';
      ctx.fillRect(x, 0, 12, size);
      ctx.fillStyle = '#383838';
      ctx.fillRect(x + 12, 0, 4, size);
    }
  } else if (materialId === 'concrete') {
    for (let i = 0; i < 3200; i++) {
      const v = 105 + ((i * 41) % 42);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect((i * 59) % size, (i * 97) % size, 3, 2);
    }
  } else if (materialId === 'textured-plaster') {
    for (let i = 0; i < 4000; i++) {
      const v = 112 + ((i * 37) % 30);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect((i * 53) % size, (i * 89) % size, 2, 2);
    }
  } else {
    for (let i = 0; i < 1600; i++) {
      const v = 122 + ((i * 29) % 12);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect((i * 53) % size, (i * 89) % size, 2, 2);
    }
  }

  const tex = finalizeTexture(canvas, 2, 2, false, 4);
  textureCache.set(key, tex);
  return tex;
}
