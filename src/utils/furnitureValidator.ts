import { FurnitureConfig, FurnitureModification, PropertyConfig, Vec2 } from '../types/property';
import { isPointInPolygon } from './collision';

export interface FurnitureCollisionCircle {
  id: string;
  x: number;
  z: number;
  radius: number;
}

export interface PlacementIssue {
  furnitureId: string;
  name: string;
  roomId: string;
  reason: string;
}

const DEFAULT_COLLISION_RADIUS: Record<string, number> = {
  'double-bed': 0.88,
  'bedside-table': 0.24,
  wardrobe: 0.35,
  'tv-unit': 0.26,
  'l-sofa': 0.72,
  'coffee-table-pair': 0.42,
  'dining-set': 0.65,
  'kitchen-counter': 0.38,
  refrigerator: 0.38,
  'toilet-bowl': 0.24,
  'washbasin-vanity': 0.26,
  'shower-enclosure': 0.38,
  'washing-machine': 0.34,
  'store-shelving': 0.32,
  'balcony-chair': 0.32,
  'accent-chair': 0.34,
  'balcony-table': 0.26,
  'potted-plant': 0.22,
  'floor-lamp': 0.2,
  'puja-console': 0.26,
  'dressing-table': 0.28,
  'shoe-cabinet': 0.22,
};

/**
 * Builds collidable circles for solid floor-standing furniture so walkthrough camera
 * cannot walk through beds, sofas, dining tables, counters, or bathroom fixtures.
 */
export function buildFurnitureCollisions(
  property: PropertyConfig,
  mods: Record<string, FurnitureModification>,
  added: FurnitureConfig[]
): FurnitureCollisionCircle[] {
  const circles: FurnitureCollisionCircle[] = [];
  const allItems = [...property.furniture, ...added];

  for (const item of allItems) {
    const mod = mods[item.id];
    if (mod?.hidden) continue;
    if (
      item.collidable === false ||
      item.type === 'area-rug' ||
      item.type === 'curtains' ||
      item.type === 'pendant-light' ||
      item.type === 'ceiling-fan' ||
      item.type === 'split-ac' ||
      item.type === 'wall-art' ||
      item.type === 'electrical-panel' ||
      item.type === 'exhaust-fan' ||
      item.type === 'entrance-mat'
    ) {
      continue;
    }

    const pos = mod?.position ?? item.position;
    const radius = DEFAULT_COLLISION_RADIUS[item.type] ?? 0.28;
    circles.push({
      id: item.id,
      x: pos[0],
      z: pos[2],
      radius,
    });
  }

  return circles;
}

/**
 * Validates all furniture placements against room polygons, apartment boundary, and floor elevation.
 */
export function validatePropertyFurniture(property: PropertyConfig): PlacementIssue[] {
  const issues: PlacementIssue[] = [];

  for (const item of property.furniture) {
    const pt: Vec2 = [item.position[0], item.position[2]];

    if (item.position[1] < -0.01) {
      issues.push({
        furnitureId: item.id,
        name: item.name,
        roomId: item.roomId,
        reason: 'Object elevation is below floor level (y < 0).',
      });
    }

    if (!isPointInPolygon(pt, property.boundary)) {
      issues.push({
        furnitureId: item.id,
        name: item.name,
        roomId: item.roomId,
        reason: 'Object center falls outside the apartment boundary polygon.',
      });
    }

    const room = property.rooms.find((r) => r.id === item.roomId);
    if (room && !isPointInPolygon(pt, room.polygon)) {
      issues.push({
        furnitureId: item.id,
        name: item.name,
        roomId: item.roomId,
        reason: `Object center sits outside assigned room (${room.name}).`,
      });
    }
  }

  return issues;
}
