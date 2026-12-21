import React from 'react';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { Furniture } from '../furniture/Furniture';

export const Kitchen: React.FC = () => {
  const items = FLOOR_PLAN.furniture.filter((f) => f.roomId === 'kitchen');
  return <Furniture items={items} />;
};
