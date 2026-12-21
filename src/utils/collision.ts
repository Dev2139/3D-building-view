import { FLOOR_PLAN, Vec2 } from '../data/floorPlan';

interface WallSegment2D {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  halfThickness: number;
}

/**
 * Splits walls into solid collidable segments, leaving openings clear when doors are open.
 */
export function buildCollisionSegments(openDoors: Record<string, boolean>): WallSegment2D[] {
  const segments: WallSegment2D[] = [];

  for (const wall of FLOOR_PLAN.walls) {
    const dx = wall.end[0] - wall.start[0];
    const dz = wall.end[1] - wall.start[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.01) continue;

    const ux = dx / len;
    const uz = dz / len;
    const halfThickness = wall.thickness / 2;

    // Sort openings along the wall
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

      // Windows always block at walkthrough height; closed doors also block; open doors let user pass!
      const isPassable = (op.type === 'door' || op.type === 'sliding-door') && Boolean(openDoors[op.id]);
      if (!isPassable && op.type === 'window') {
        segments.push({
          ax: wall.start[0] + ux * op.offset,
          az: wall.start[1] + uz * op.offset,
          bx: wall.start[0] + ux * (op.offset + op.width),
          bz: wall.start[1] + uz * (op.offset + op.width),
          halfThickness,
        });
      } else if (!isPassable && (op.type === 'door' || op.type === 'sliding-door')) {
        // Closed door blocks movement
        segments.push({
          ax: wall.start[0] + ux * op.offset,
          az: wall.start[1] + uz * op.offset,
          bx: wall.start[0] + ux * (op.offset + op.width),
          bz: wall.start[1] + uz * (op.offset + op.width),
          halfThickness: halfThickness * 0.85,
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

  // Also keep user inside balcony railings
  for (const rail of FLOOR_PLAN.railings) {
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
 * Resolves 2D circle vs wall-segment collisions and returns clamped [x, z] position.
 */
export function resolveWalkthroughCollision(
  pos: Vec2,
  radius: number,
  segments: WallSegment2D[]
): Vec2 {
  let x = pos[0];
  let z = pos[1];

  // Iterative push-out to cleanly handle corners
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
          // Fallback perpendicular push
          const len = Math.sqrt(lenSq);
          x += (-vz / len) * minDist;
          z += (vx / len) * minDist;
        }
      }
    }
  }

  // Outer apartment bounds safety clamp
  x = Math.max(-5.2, Math.min(5.2, x));
  z = Math.max(-5.0, Math.min(5.2, z));

  return [x, z];
}
