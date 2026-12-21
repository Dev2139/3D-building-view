import React from 'react';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { Furniture } from '../furniture/Furniture';

export const Balcony: React.FC = () => {
  const items = FLOOR_PLAN.furniture.filter((f) => f.roomId === 'balcony');
  return <Furniture items={items} />;
};
