import React from 'react';
import { FurnitureConfig } from '../../data/floorPlan';
import {
  BedsideTable,
  DoubleBed,
  TVUnit,
  Wardrobe,
} from './BedroomFurniture';
import {
  AreaRug,
  CoffeeTablePair,
  LShapedSofa,
  PottedPlant,
} from './LivingFurniture';
import {
  DiningSet,
  KitchenCounter,
  Refrigerator,
  StoreShelving,
  WashingMachine,
} from './KitchenDiningFurniture';
import {
  BalconyChair,
  BalconyTable,
  ShowerEnclosure,
  ToiletBowl,
  WashbasinVanity,
} from './BathroomBalconyFurniture';

export const Furniture: React.FC<{ items: FurnitureConfig[] }> = ({ items }) => {
  return (
    <group>
      {items.map((item) => {
        switch (item.type) {
          case 'double-bed':
            return <DoubleBed key={item.id} config={item} />;
          case 'bedside-table':
            return <BedsideTable key={item.id} config={item} />;
          case 'wardrobe':
            return <Wardrobe key={item.id} config={item} />;
          case 'tv-unit':
            return <TVUnit key={item.id} config={item} />;
          case 'l-sofa':
            return <LShapedSofa key={item.id} config={item} />;
          case 'coffee-table-pair':
            return <CoffeeTablePair key={item.id} config={item} />;
          case 'area-rug':
            return <AreaRug key={item.id} config={item} />;
          case 'potted-plant':
            return <PottedPlant key={item.id} config={item} />;
          case 'dining-set':
            return <DiningSet key={item.id} config={item} />;
          case 'kitchen-counter':
            return <KitchenCounter key={item.id} config={item} />;
          case 'refrigerator':
            return <Refrigerator key={item.id} config={item} />;
          case 'washing-machine':
            return <WashingMachine key={item.id} config={item} />;
          case 'store-shelving':
            return <StoreShelving key={item.id} config={item} />;
          case 'toilet-bowl':
            return <ToiletBowl key={item.id} config={item} />;
          case 'washbasin-vanity':
            return <WashbasinVanity key={item.id} config={item} />;
          case 'shower-enclosure':
            return <ShowerEnclosure key={item.id} config={item} />;
          case 'balcony-chair':
            return <BalconyChair key={item.id} config={item} />;
          case 'balcony-table':
            return <BalconyTable key={item.id} config={item} />;
          default:
            return null;
        }
      })}
    </group>
  );
};
