import React from 'react';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { Furniture } from '../furniture/Furniture';

export const DiningArea: React.FC = () => {
  const items = FLOOR_PLAN.furniture.filter((f) => f.roomId === 'dining');
  return <Furniture items={items} />;
};
