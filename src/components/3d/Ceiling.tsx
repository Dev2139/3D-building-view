import React, { useMemo } from 'react';
import * as THREE from 'three';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { useApartmentStore } from '../../store/useApartmentStore';
import { createFloorShape } from '../../utils/geometry';

export const Ceiling: React.FC = () => {
  const showCeiling = useApartmentStore((s) => s.showCeiling);
  const lightingMode = useApartmentStore((s) => s.lightingMode);

  const ceilingRooms = useMemo(() => {
    return FLOOR_PLAN.rooms
      .filter((r) => r.hasCeiling !== false)
      .map((room) => ({
        id: room.id,
        center: room.center,
        geometry: new THREE.ShapeGeometry(createFloorShape(room.polygon)),
      }));
  }, []);

  if (!showCeiling) return null;

  return (
    <group position={[0, FLOOR_PLAN.wallHeight, 0]}>
      {ceilingRooms.map((item) => (
        <group key={item.id}>
          {/* Underside visible from interior */}
          <mesh geometry={item.geometry} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
            <meshStandardMaterial color="#f6f3ee" roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
          {/* Recessed LED downlight */}
          <mesh position={[item.center[0], -0.015, item.center[1]]}>
            <cylinderGeometry args={[0.14, 0.14, 0.02, 24]} />
            <meshStandardMaterial
              color="#fff9eb"
              emissive="#ffeed4"
              emissiveIntensity={lightingMode === 'night' ? 1.8 : 0.35}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};
