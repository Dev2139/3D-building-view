import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { PropertyConfig } from '../../types/property';
import { LIGHTING_PRESETS } from '../../data/materials';
import { useApartmentStore } from '../../store/useApartmentStore';
import { createFloorShape } from '../../utils/geometry';

interface CeilingProps {
  property: PropertyConfig;
  explodedOffset?: number;
  wireframe?: boolean;
}

export const Ceiling: React.FC<CeilingProps> = ({
  property,
  explodedOffset = 0,
  wireframe = false,
}) => {
  const showCeiling = useApartmentStore((s) => s.showCeiling);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const customization = useApartmentStore(
    (s) => s.customizationsByProperty[property.id] ?? property.defaultCustomization
  );

  const ceilingRooms = useMemo(() => {
    return property.rooms
      .filter((r) => r.hasCeiling !== false)
      .map((room) => ({
        id: room.id,
        center: room.center,
        geometry: new THREE.ShapeGeometry(createFloorShape(room.polygon)),
      }));
  }, [property.rooms]);

  useEffect(() => {
    return () => {
      ceilingRooms.forEach((c) => c.geometry.dispose());
    };
  }, [ceilingRooms]);

  if (!showCeiling && viewMode !== 'exploded') return null;

  const preset =
    LIGHTING_PRESETS.find((p) => p.id === customization.lightingPreset) ?? LIGHTING_PRESETS[0];

  return (
    <group position={[0, property.wallHeight + explodedOffset, 0]}>
      {ceilingRooms.map((item) => {
        const isRoomLightOn = customization.roomLights[item.id] ?? true;
        return (
          <group key={item.id}>
            <mesh geometry={item.geometry} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
              <meshStandardMaterial
                color="#f6f3ee"
                roughness={0.9}
                side={THREE.DoubleSide}
                wireframe={wireframe}
              />
            </mesh>
            {/* Recessed LED Panel Fixture */}
            <mesh position={[item.center[0], -0.015, item.center[1]]}>
              <cylinderGeometry args={[0.15, 0.15, 0.02, 24]} />
              <meshStandardMaterial
                color="#fff9eb"
                emissive="#ffeed4"
                emissiveIntensity={
                  isRoomLightOn ? (preset.isNight ? 1.9 : 0.45) : 0.05
                }
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
