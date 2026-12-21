import React from 'react';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { Furniture } from '../furniture/Furniture';

export const LivingRoom: React.FC = () => {
  const items = FLOOR_PLAN.furniture.filter((f) => f.roomId === 'living');
  return <Furniture items={items} />;
};
