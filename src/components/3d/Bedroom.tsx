import React from 'react';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { Furniture } from '../furniture/Furniture';

export const Bedroom: React.FC<{ roomId: 'bedroom1' | 'bedroom2' }> = ({ roomId }) => {
  const items = FLOOR_PLAN.furniture.filter((f) => f.roomId === roomId);
  return <Furniture items={items} />;
};
