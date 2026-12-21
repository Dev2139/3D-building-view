import * as THREE from 'three';
import { Vec2 } from '../data/floorPlan';

/**
 * Converts a 2D [x, z] polygon in meters into a THREE.Shape suitable for ShapeGeometry / ExtrudeGeometry.
 * When rotated by -Math.PI / 2 around X, shape (x, y) maps to world (x, 0, -y),
 * so we pass (x, -z) to keep world Z aligned cleanly.
 */
export function createFloorShape(polygon: Vec2[]): THREE.Shape {
  const shape = new THREE.Shape();
  if (polygon.length === 0) return shape;

  shape.moveTo(polygon[0][0], -polygon[0][1]);
  for (let i = 1; i < polygon.length; i++) {
    shape.lineTo(polygon[i][0], -polygon[i][1]);
  }
  shape.closePath();
  return shape;
}

/**
 * Computes centroid of a 2D polygon.
 */
export function getPolygonCentroid(polygon: Vec2[]): Vec2 {
  if (polygon.length === 0) return [0, 0];
  let sx = 0;
  let sz = 0;
  for (const [x, z] of polygon) {
    sx += x;
    sz += z;
  }
  return [sx / polygon.length, sz / polygon.length];
}
