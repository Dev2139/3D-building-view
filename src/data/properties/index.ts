import { PropertyConfig } from '../../types/property';
import { BLOCK_EG_PROPERTY } from './block-eg';
import { BLOCK_CD_PROPERTY } from './block-cd';
import { DEVDHARA_3BHK_PROPERTY } from './devdhara-3bhk';
import { A24_VILLA_PROPERTY } from './a24-villa';

export const PROPERTIES: PropertyConfig[] = [
  BLOCK_EG_PROPERTY,
  BLOCK_CD_PROPERTY,
  DEVDHARA_3BHK_PROPERTY,
  A24_VILLA_PROPERTY,
];

export const DEFAULT_PROPERTY_ID = 'block-eg';

export function getPropertyById(id: string): PropertyConfig {
  return PROPERTIES.find((p) => p.id === id) ?? BLOCK_EG_PROPERTY;
}

export function getPropertyIdFromPath(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  if (clean === '/a24-villa' || clean === '/a24') return A24_VILLA_PROPERTY.id;
  if (clean === '/devdhara-3bhk' || clean === '/3bhk') return DEVDHARA_3BHK_PROPERTY.id;
  if (clean === '/block-cd') return BLOCK_CD_PROPERTY.id;
  if (clean === '/block-eg') return BLOCK_EG_PROPERTY.id;
  return null;
}

export function getPropertyRoute(propertyId: string): string {
  switch (propertyId) {
    case 'a24-villa':
      return '/a24-villa';
    case 'devdhara-3bhk':
      return '/devdhara-3bhk';
    case 'block-cd':
      return '/block-cd';
    case 'block-eg':
    default:
      return '/';
  }
}
