import * as THREE from 'three';
import { FloorMaterialType } from '../data/floorPlan';

const textureCache = new Map<string, THREE.CanvasTexture>();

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
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function getFloorTexture(type: FloorMaterialType): THREE.CanvasTexture {
  const key = `floor-${type}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const [canvas, ctx] = createCanvas(size);

  if (type === 'marble-beige') {
    ctx.fillStyle = '#e7dfd3';
    ctx.fillRect(0, 0, size, size);

    // Subtle organic marble veining
    ctx.strokeStyle = 'rgba(182, 169, 152, 0.28)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      let x = (i * 73) % size;
      let y = (i * 41) % size;
      ctx.moveTo(x, y);
      for (let s = 0; s < 6; s++) {
        x += ((i * 19 + s * 37) % 60) - 25;
        y += 35 + ((i * 13 + s * 29) % 40);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Large architectural porcelain/marble tile grid (2x2 per 2m repeat)
    ctx.strokeStyle = 'rgba(162, 150, 134, 0.42)';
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
  } else if (type === 'wood-oak' || type === 'wood-walnut') {
    const isWalnut = type === 'wood-walnut';
    ctx.fillStyle = isWalnut ? '#705139' : '#ccb18e';
    ctx.fillRect(0, 0, size, size);

    const plankRows = 8;
    const plankH = size / plankRows;
    for (let r = 0; r < plankRows; r++) {
      const y = r * plankH;
      const toneShift = ((r * 29) % 18) - 9;
      const baseR = (isWalnut ? 112 : 204) + toneShift;
      const baseG = (isWalnut ? 81 : 177) + toneShift;
      const baseB = (isWalnut ? 57 : 142) + Math.round(toneShift * 0.7);
      ctx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
      ctx.fillRect(0, y, size, plankH - 1.5);

      // Wood grain streaks
      ctx.strokeStyle = isWalnut ? 'rgba(54, 34, 20, 0.22)' : 'rgba(145, 115, 80, 0.18)';
      ctx.lineWidth = 1;
      for (let g = 0; g < 6; g++) {
        const gy = y + 6 + g * ((plankH - 10) / 6);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(size * 0.3, gy + (g % 2 ? 2 : -2), size * 0.7, gy - (g % 2 ? 2 : -2), size, gy);
        ctx.stroke();
      }

      // Plank seams
      ctx.fillStyle = isWalnut ? 'rgba(42, 28, 18, 0.55)' : 'rgba(128, 102, 72, 0.45)';
      ctx.fillRect(0, y + plankH - 1.5, size, 1.5);
      const jointX = ((r * 173 + 90) % (size - 80)) + 40;
      ctx.fillRect(jointX, y, 1.5, plankH);
    }
  } else if (type === 'ceramic-blue') {
    ctx.fillStyle = '#c8d6df';
    ctx.fillRect(0, 0, size, size);
    const cells = 4;
    const cell = size / cells;
    for (let gx = 0; gx < cells; gx++) {
      for (let gy = 0; gy < cells; gy++) {
        const shade = ((gx * 7 + gy * 13) % 10) - 5;
        ctx.fillStyle = `rgb(${196 + shade}, ${212 + shade}, ${222 + shade})`;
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
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = chips[i % chips.length];
      const cx = (i * 97) % size;
      const cy = (i * 151) % size;
      const r = 2 + (i % 5);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // stone-grey
    ctx.fillStyle = '#cfccc5';
    ctx.fillRect(0, 0, size, size);
    const step = size / 2;
    ctx.strokeStyle = 'rgba(130, 126, 120, 0.45)';
    ctx.lineWidth = 2;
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
  }

  const repeat = type === 'ceramic-blue' ? 1.5 : 0.7;
  const tex = finalizeTexture(canvas, repeat, repeat, true);
  textureCache.set(key, tex);
  return tex;
}

export function getRugTexture(): THREE.CanvasTexture {
  const key = 'rug-woven';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const [canvas, ctx] = createCanvas(size);
  ctx.fillStyle = '#dfd6c8';
  ctx.fillRect(0, 0, size, size);

  // Subtle woven geometric pattern
  ctx.strokeStyle = 'rgba(165, 152, 134, 0.35)';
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
  // Border frame
  ctx.strokeStyle = 'rgba(140, 125, 108, 0.55)';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, size - 24, size - 24);

  const tex = finalizeTexture(canvas, 1, 1, true);
  textureCache.set(key, tex);
  return tex;
}

export function getWallPlasterBump(): THREE.CanvasTexture {
  const key = 'wall-plaster-bump';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const [canvas, ctx] = createCanvas(size);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 2400; i++) {
    const v = 120 + ((i * 37) % 18);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect((i * 53) % size, (i * 89) % size, 2, 2);
  }
  const tex = finalizeTexture(canvas, 2, 2, false);
  textureCache.set(key, tex);
  return tex;
}
