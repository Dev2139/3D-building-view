import { PropertyConfig, Vec2 } from '../types/property';
import type { FurnitureCollisionCircle } from './furnitureValidator';

export interface WallSegment2D {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  halfThickness: number;
}

/**
 * Splits a property's walls into solid collidable segments, leaving openings clear when doors are open.
 */
export function buildCollisionSegments(
  property: PropertyConfig,
  openDoors: Record<string, boolean>
): WallSegment2D[] {
  const segments: WallSegment2D[] = [];

  for (const wall of property.walls) {
    const dx = wall.end[0] - wall.start[0];
    const dz = wall.end[1] - wall.start[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.01) continue;

    const ux = dx / len;
    const uz = dz / len;
    const halfThickness = wall.thickness / 2;

    const blockedOpenings = [...wall.openings].sort((a, b) => a.offset - b.offset);

    let cursor = 0;
    for (const op of blockedOpenings) {
      if (op.offset > cursor + 0.02) {
        segments.push({
          ax: wall.start[0] + ux * cursor,
          az: wall.start[1] + uz * cursor,
          bx: wall.start[0] + ux * op.offset,
          bz: wall.start[1] + uz * op.offset,
          halfThickness,
        });
      }

      const isPassable =
        (op.type === 'door' || op.type === 'sliding-door') && Boolean(openDoors[op.id]);
      if (!isPassable) {
        segments.push({
          ax: wall.start[0] + ux * op.offset,
          az: wall.start[1] + uz * op.offset,
          bx: wall.start[0] + ux * (op.offset + op.width),
          bz: wall.start[1] + uz * (op.offset + op.width),
          halfThickness: op.type === 'window' ? halfThickness : halfThickness * 0.85,
        });
      }

      cursor = Math.max(cursor, op.offset + op.width);
    }

    if (cursor < len - 0.02) {
      segments.push({
        ax: wall.start[0] + ux * cursor,
        az: wall.start[1] + uz * cursor,
        bx: wall.end[0],
        bz: wall.end[1],
        halfThickness,
      });
    }
  }

  for (const rail of property.railings) {
    segments.push({
      ax: rail.start[0],
      az: rail.start[1],
      bx: rail.end[0],
      bz: rail.end[1],
      halfThickness: 0.08,
    });
  }

  return segments;
}

/**
 * Resolves 2D circle vs wall-segment collisions and keeps player within the property's bounding envelope.
 */
export function resolveWalkthroughCollision(
  pos: Vec2,
  radius: number,
  segments: WallSegment2D[],
  boundary: Vec2[],
  furnitureCircles: FurnitureCollisionCircle[] = []
): Vec2 {
  let x = pos[0];
  let z = pos[1];

  for (let pass = 0; pass < 3; pass++) {
    for (const seg of segments) {
      const vx = seg.bx - seg.ax;
      const vz = seg.bz - seg.az;
      const lenSq = vx * vx + vz * vz;
      if (lenSq < 1e-6) continue;

      const t = Math.max(0, Math.min(1, ((x - seg.ax) * vx + (z - seg.az) * vz) / lenSq));
      const cx = seg.ax + vx * t;
      const cz = seg.az + vz * t;
      const dx = x - cx;
      const dz = z - cz;
      const dist = Math.hypot(dx, dz);
      const minDist = radius + seg.halfThickness;

      if (dist < minDist) {
        if (dist > 1e-5) {
          const push = minDist - dist;
          x += (dx / dist) * push;
          z += (dz / dist) * push;
        } else {
          const len = Math.sqrt(lenSq);
          x += (-vz / len) * minDist;
          z += (vx / len) * minDist;
        }
      }
    }

    // Solid furniture collisions
    for (const item of furnitureCircles) {
      const dx = x - item.x;
      const dz = z - item.z;
      const dist = Math.hypot(dx, dz);
      const minDist = radius + item.radius;
      if (dist < minDist && dist > 1e-5) {
        const push = minDist - dist;
        x += (dx / dist) * push;
        z += (dz / dist) * push;
      }
    }
  }

  // Compute property outer bounds clamp dynamically
  let minX = -8;
  let maxX = 8;
  let minZ = -8;
  let maxZ = 8;
  if (boundary.length > 0) {
    minX = Math.min(...boundary.map((p) => p[0])) - 0.15;
    maxX = Math.max(...boundary.map((p) => p[0])) + 0.15;
    minZ = Math.min(...boundary.map((p) => p[1])) - 0.15;
    maxZ = Math.max(...boundary.map((p) => p[1])) + 0.15;
  }

  x = Math.max(minX, Math.min(maxX, x));
  z = Math.max(minZ, Math.min(maxZ, z));

  return [x, z];
}

/**
 * Checks whether a 2D point lies inside a polygon (ray-casting).
 */
export function isPointInPolygon(point: Vec2, polygon: Vec2[]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0];
    const zi = polygon[i][1];
    const xj = polygon[j][0];
    const zj = polygon[j][1];
    const intersect =
      zi > point[1] !== zj > point[1] &&
      point[0] < ((xj - xi) * (point[1] - zi)) / (zj - zi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}
