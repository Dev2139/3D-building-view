import React from 'react';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { Furniture } from '../furniture/Furniture';

export const Bathroom: React.FC<{ roomId: 'bathroom1' | 'bathroom2' }> = ({ roomId }) => {
  const items = FLOOR_PLAN.furniture.filter((f) => f.roomId === roomId);
  return <Furniture items={items} />;
};
