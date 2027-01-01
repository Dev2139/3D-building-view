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
      .map((room) => {
        const shape = createFloorShape(room.polygon);
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth: 0.14,
          bevelEnabled: false,
        });
        return {
          id: room.id,
          center: room.center,
          geometry: geo,
        };
      });
  }, [property.rooms]);

  useEffect(() => {
    return () => {
      ceilingRooms.forEach((c) => c.geometry.dispose());
    };
  }, [ceilingRooms]);

  const isInteriorView = viewMode === 'walkthrough' || viewMode === 'cinematic';
  if (!showCeiling && viewMode !== 'exploded' && !isInteriorView) return null;

  const preset =
    LIGHTING_PRESETS.find((p) => p.id === customization.lightingPreset) ?? LIGHTING_PRESETS[0];

  return (
    <group position={[0, property.wallHeight + explodedOffset, 0]}>
      {ceilingRooms.map((item) => {
        const isRoomLightOn = customization.roomLights[item.id] ?? true;
        return (
          <group key={item.id}>
            {/* Solid architectural roof/ceiling slab aligned identically to Floor.tsx (-PI/2) */}
            <mesh
              geometry={item.geometry}
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, 0, 0]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                color={isInteriorView ? '#f4f1ec' : '#ded8ce'}
                roughness={0.86}
                envMapIntensity={0.38}
                wireframe={wireframe}
              />
            </mesh>
            {/* Recessed False Ceiling LED Downlight with Brushed Aluminum Bezel & Warm Halo */}
            <group position={[item.center[0], -0.012, item.center[1]]}>
              <mesh>
                <cylinderGeometry args={[0.19, 0.19, 0.016, 28]} />
                <meshStandardMaterial color="#d4d4d8" metalness={0.78} roughness={0.26} />
              </mesh>
              <mesh position={[0, -0.008, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 0.012, 28]} />
                <meshStandardMaterial
                  color="#fff8ea"
                  emissive="#ffe7bc"
                  emissiveIntensity={
                    isRoomLightOn ? (preset.isNight ? 2.4 : 0.85) : 0.05
                  }
                />
              </mesh>
              {/* Soft Inner Trim Ring */}
              <mesh position={[0, -0.011, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.152, 0.007, 8, 28]} />
                <meshStandardMaterial color="#f4f4f5" roughness={0.4} metalness={0.35} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
};
