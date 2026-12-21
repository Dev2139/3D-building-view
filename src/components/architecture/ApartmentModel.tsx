import React from 'react';
import { getPropertyById } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';
import { Floor } from './Floor';
import { Wall } from './Wall';
import { Ceiling } from './Ceiling';
import { Railing } from './Railing';
import { RoomLabels } from './RoomLabels';
import { MeasurementLayer } from './MeasurementLayer';
import { FurnitureManager } from '../furniture/FurnitureManager';

export const ApartmentModel: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const showWalls = useApartmentStore((s) => s.showWalls);
  const showFurniture = useApartmentStore((s) => s.showFurniture);
  const cutawayMode = useApartmentStore((s) => s.cutawayMode);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const customization = useApartmentStore(
    (s) => s.customizationsByProperty[activePropertyId]
  );

  const property = getPropertyById(activePropertyId);
  const custom = customization ?? property.defaultCustomization;
  const isWireframe = viewMode === 'wireframe';
  const isExploded = viewMode === 'exploded';

  const wallsVisible = showWalls && cutawayMode !== 'furniture-only';
  const furnitureVisible = showFurniture && cutawayMode !== 'structure-only';

  return (
    <group name="apartment-root">
      {/* Floor Slab, Planters, Structural Columns & Room Flooring */}
      <Floor property={property} wireframe={isWireframe} />

      {/* Walls with Geometric Openings, Skirting & Smart Cutaway */}
      {wallsVisible && (
        <group position={[0, isExploded ? 0.55 : 0, 0]}>
          {property.walls.map((wall) => (
            <Wall
              key={wall.id}
              wall={wall}
              defaultWallHeight={property.wallHeight}
              wallColor={custom.wallColor}
              wallMaterialId={custom.wallMaterial}
              doorFinishColor={custom.doorFinishColor}
              windowFrameColor={custom.windowFrameColor}
              wireframe={isWireframe}
            />
          ))}
        </group>
      )}

      {/* Balcony & Service Ledge Railings */}
      {wallsVisible && (
        <group position={[0, isExploded ? 0.55 : 0, 0]}>
          {property.railings.map((railing) => (
            <Railing key={railing.id} railing={railing} wireframe={isWireframe} />
          ))}
        </group>
      )}

      {/* Ceilings & Recessed Fixtures */}
      <Ceiling
        property={property}
        explodedOffset={isExploded ? 2.4 : 0}
        wireframe={isWireframe}
      />

      {/* Detailed Procedural Interior Furniture + TransformControls Selection */}
      {furnitureVisible && (
        <group position={[0, isExploded ? 1.25 : 0, 0]}>
          <FurnitureManager property={property} wireframe={isWireframe} />
        </group>
      )}

      {/* Architectural Measurements */}
      <MeasurementLayer property={property} />

      {/* Interactive Room Labels */}
      <RoomLabels property={property} />
    </group>
  );
};
