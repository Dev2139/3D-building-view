import React from 'react';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { useApartmentStore } from '../../store/useApartmentStore';
import { Floor } from './Floor';
import { Wall } from './Wall';
import { Ceiling } from './Ceiling';
import { Railing } from './Railing';
import { RoomLabels } from './RoomLabels';
import { LivingRoom } from './LivingRoom';
import { Bedroom } from './Bedroom';
import { Bathroom } from './Bathroom';
import { Kitchen } from './Kitchen';
import { DiningArea } from './DiningArea';
import { Balcony } from './Balcony';
import { Furniture } from '../furniture/Furniture';

export const ApartmentModel: React.FC = () => {
  const showWalls = useApartmentStore((s) => s.showWalls);
  const showFurniture = useApartmentStore((s) => s.showFurniture);
  const wallColor = useApartmentStore((s) => s.wallColor);

  const utilityFurniture = FLOOR_PLAN.furniture.filter((f) =>
    ['passage', 'wash', 'store'].includes(f.roomId)
  );

  return (
    <group>
      {/* Structural Floor Slab, Room Floors, and Exterior Planters */}
      <Floor />

      {/* Walls with True Geometric Door & Window Openings */}
      {showWalls &&
        FLOOR_PLAN.walls.map((wall) => (
          <Wall key={wall.id} wall={wall} wallColor={wallColor} />
        ))}

      {/* Balcony & Service Ledge Railings */}
      {FLOOR_PLAN.railings.map((railing) => (
        <Railing key={railing.id} railing={railing} />
      ))}

      {/* Room Ceilings & Recessed Fixtures */}
      <Ceiling />

      {/* Programmatic Interior Furnishings Grouped by Room */}
      {showFurniture && (
        <group>
          <LivingRoom />
          <Bedroom roomId="bedroom1" />
          <Bedroom roomId="bedroom2" />
          <Bathroom roomId="bathroom1" />
          <Bathroom roomId="bathroom2" />
          <Kitchen />
          <DiningArea />
          <Balcony />
          <Furniture items={utilityFurniture} />
        </group>
      )}

      {/* Interactive Room Labels */}
      <RoomLabels />
    </group>
  );
};
