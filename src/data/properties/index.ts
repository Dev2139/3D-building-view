import { PropertyConfig } from '../../types/property';
import { BLOCK_EG_PROPERTY } from './block-eg';
import { BLOCK_CD_PROPERTY } from './block-cd';

export const PROPERTIES: PropertyConfig[] = [BLOCK_EG_PROPERTY, BLOCK_CD_PROPERTY];

export const DEFAULT_PROPERTY_ID = 'block-eg';

export function getPropertyById(id: string): PropertyConfig {
  return PROPERTIES.find((p) => p.id === id) ?? BLOCK_EG_PROPERTY;
}
