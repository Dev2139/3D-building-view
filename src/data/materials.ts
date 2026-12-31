import {
  CountertopMaterialId,
  FloorMaterialId,
  FurnitureMaterialId,
  GraphicsPresetId,
  InteriorThemeId,
  LightingPresetId,
  PropertyCustomization,
  WallMaterialId,
} from '../types/property';

export interface WallMaterialOption {
  id: WallMaterialId;
  name: string;
  hex: string;
  roughness: number;
  metalness: number;
  pattern: 'smooth' | 'plaster' | 'concrete' | 'wood-panel';
}

export const WALL_MATERIALS: WallMaterialOption[] = [
  { id: 'matte-white', name: 'Matte White', hex: '#f5f2eb', roughness: 0.9, metalness: 0.01, pattern: 'smooth' },
  { id: 'warm-beige', name: 'Warm Beige', hex: '#eae0d0', roughness: 0.86, metalness: 0.02, pattern: 'smooth' },
  { id: 'light-grey', name: 'Light Grey', hex: '#dcdfe2', roughness: 0.84, metalness: 0.03, pattern: 'smooth' },
  { id: 'sage-green', name: 'Sage Green', hex: '#d3ded3', roughness: 0.86, metalness: 0.02, pattern: 'smooth' },
  { id: 'charcoal', name: 'Charcoal Accent', hex: '#3d4045', roughness: 0.82, metalness: 0.06, pattern: 'smooth' },
  { id: 'textured-plaster', name: 'Textured Plaster', hex: '#efe8dc', roughness: 0.94, metalness: 0.01, pattern: 'plaster' },
  { id: 'concrete', name: 'Architectural Concrete', hex: '#c8c7c2', roughness: 0.88, metalness: 0.04, pattern: 'concrete' },
  { id: 'wood-panel', name: 'Wood Slats Panel', hex: '#a8825e', roughness: 0.58, metalness: 0.04, pattern: 'wood-panel' },
];

export interface FloorMaterialOption {
  id: FloorMaterialId;
  name: string;
  swatch: string;
  tint: string;
  roughness: number;
  metalness: number;
}

export const FLOOR_MATERIALS: FloorMaterialOption[] = [
  { id: 'white-marble', name: 'White Marble', swatch: '#f1efe9', tint: '#f3f1ec', roughness: 0.18, metalness: 0.08 },
  { id: 'italian-marble', name: 'Italian Marble', swatch: '#c9b8a1', tint: '#cbb79e', roughness: 0.2, metalness: 0.08 },
  { id: 'natural-oak', name: 'Natural Oak', swatch: '#b98f5f', tint: '#cfa575', roughness: 0.48, metalness: 0.02 },
  { id: 'dark-walnut', name: 'Dark Walnut', swatch: '#5e412c', tint: '#755137', roughness: 0.44, metalness: 0.03 },
  { id: 'herringbone-wood', name: 'Herringbone Wood', swatch: '#a98156', tint: '#c49b6d', roughness: 0.44, metalness: 0.02 },
  { id: 'ceramic-tiles', name: 'Ceramic Tiles', swatch: '#a6bcc7', tint: '#b5cad5', roughness: 0.22, metalness: 0.05 },
  { id: 'terrazzo', name: 'Terrazzo', swatch: '#beb8ae', tint: '#c6c0b6', roughness: 0.3, metalness: 0.06 },
  { id: 'concrete-floor', name: 'Polished Concrete', swatch: '#969691', tint: '#9f9f9a', roughness: 0.36, metalness: 0.06 },
  { id: 'granite', name: 'Speckled Granite', swatch: '#727270', tint: '#848482', roughness: 0.22, metalness: 0.1 },
  { id: 'deck-teak', name: 'Teak Outdoor Deck', swatch: '#7c593c', tint: '#966d4a', roughness: 0.66, metalness: 0.02 },
];

export interface FurnitureMaterialOption {
  id: FurnitureMaterialId;
  name: string;
  roughness: number;
  metalness: number;
  sheen?: number;
}

export const FURNITURE_MATERIALS: FurnitureMaterialOption[] = [
  { id: 'fabric', name: 'Woven Fabric', roughness: 0.9, metalness: 0.0 },
  { id: 'leather', name: 'Matte Leather', roughness: 0.42, metalness: 0.05 },
  { id: 'velvet', name: 'Plush Velvet', roughness: 0.78, metalness: 0.02, sheen: 0.65 },
  { id: 'natural-wood', name: 'Natural Wood', roughness: 0.52, metalness: 0.02 },
  { id: 'dark-wood', name: 'Dark Walnut Wood', roughness: 0.46, metalness: 0.04 },
  { id: 'metal', name: 'Brushed Metal', roughness: 0.26, metalness: 0.82 },
  { id: 'glass', name: 'Tinted Glass', roughness: 0.08, metalness: 0.12 },
];

export const COUNTERTOP_MATERIALS: { id: CountertopMaterialId; name: string; hex: string; roughness: number }[] = [
  { id: 'white-quartz', name: 'White Quartz', hex: '#f4f1eb', roughness: 0.22 },
  { id: 'calacatta-marble', name: 'Calacatta Vein', hex: '#ebe6dc', roughness: 0.2 },
  { id: 'black-granite', name: 'Nero Granite', hex: '#2c2d30', roughness: 0.24 },
  { id: 'warm-terrazzo', name: 'Warm Terrazzo', hex: '#dcd6cb', roughness: 0.34 },
];

export const COLOR_PALETTES = {
  sofa: [
    { name: 'Oatmeal Linen', hex: '#e2dcd2' },
    { name: 'Warm Taupe', hex: '#b8a99a' },
    { name: 'Sage Velvet', hex: '#7f8f7d' },
    { name: 'Cognac Tan', hex: '#9e6844' },
    { name: 'Charcoal Slate', hex: '#43484f' },
    { name: 'Navy Bouclé', hex: '#344459' },
  ],
  bed: [
    { name: 'Ivory Cotton', hex: '#dcd3c6' },
    { name: 'Sandstone', hex: '#c7b59e' },
    { name: 'Eucalyptus', hex: '#99ab9b' },
    { name: 'Terracotta', hex: '#b87b64' },
    { name: 'Slate Mist', hex: '#8894a0' },
    { name: 'Espresso', hex: '#685648' },
  ],
  cabinet: [
    { name: 'Cashmere Beige', hex: '#e4ddd3' },
    { name: 'Pure Matte White', hex: '#f2f0ec' },
    { name: 'Natural Oak', hex: '#b99672' },
    { name: 'Olive Sage', hex: '#768473' },
    { name: 'Graphite Matte', hex: '#3b3e42' },
    { name: 'Midnight Teal', hex: '#2c484e' },
  ],
  door: [
    { name: 'Warm Oak', hex: '#b89b78' },
    { name: 'Teak Heritage', hex: '#8a5d3b' },
    { name: 'Dark Walnut', hex: '#543c2c' },
    { name: 'Matte White', hex: '#f0ede7' },
    { name: 'Charcoal Ash', hex: '#3d3e42' },
  ],
  windowFrame: [
    { name: 'Anodized Bronze', hex: '#3f3f46' },
    { name: 'Matte Black', hex: '#1e1f22' },
    { name: 'Champagne Gold', hex: '#8f7d65' },
    { name: 'Architectural White', hex: '#e5e3de' },
  ],
  curtain: [
    { name: 'Sheer Ivory', hex: '#efeae0' },
    { name: 'Warm Greige', hex: '#ccc3b4' },
    { name: 'Muted Olive', hex: '#8f9888' },
    { name: 'Deep Charcoal', hex: '#484b50' },
  ],
  carpet: [
    { name: 'Sandstone Weave', hex: '#dfd6c8' },
    { name: 'Pearl Ivory', hex: '#ece9e2' },
    { name: 'Geometric Slate', hex: '#9ca2a8' },
    { name: 'Terracotta Kilim', hex: '#b47f69' },
  ],
};

export interface InteriorThemePreset {
  id: InteriorThemeId;
  name: string;
  description: string;
  previewSwatches: [string, string, string];
  patch: Partial<PropertyCustomization>;
}

export const INTERIOR_THEMES: InteriorThemePreset[] = [
  {
    id: 'original',
    name: 'Original Studio',
    description: 'Crisp studio white walls contrasted with warm Italian marble and natural oak.',
    previewSwatches: ['#f7f6f2', '#c9b8a1', '#5a6b78'],
    patch: {
      wallMaterial: 'matte-white',
      wallColor: '#f7f6f2',
      globalLivingFloor: 'italian-marble',
      globalBedroomFloor: 'natural-oak',
      bathroomTileFloor: 'ceramic-tiles',
      sofaColor: '#5a6b78',
      sofaMaterial: 'fabric',
      bedUpholsteryColor: '#7c8b83',
      cabinetColor: '#d9d0c3',
      countertopMaterial: 'white-quartz',
      doorFinishColor: '#6f4e37',
      windowFrameColor: '#27272a',
      curtainColor: '#e6dfd3',
      carpetColor: '#9b8d7d',
      colorTemperature: 4400,
    },
  },
  {
    id: 'modern-luxury',
    name: 'Modern Luxury',
    description: 'Calacatta marble, plush velvet accents, dark walnut and brass tones.',
    previewSwatches: ['#f2efe9', '#6d4e37', '#344459'],
    patch: {
      wallMaterial: 'textured-plaster',
      wallColor: '#f2efe9',
      globalLivingFloor: 'white-marble',
      globalBedroomFloor: 'dark-walnut',
      bathroomTileFloor: 'white-marble',
      sofaColor: '#344459',
      sofaMaterial: 'velvet',
      bedUpholsteryColor: '#8894a0',
      cabinetColor: '#3b3e42',
      countertopMaterial: 'calacatta-marble',
      doorFinishColor: '#543c2c',
      windowFrameColor: '#1e1f22',
      curtainColor: '#ccc3b4',
      carpetColor: '#ece9e2',
      colorTemperature: 3600,
    },
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Crisp matte white walls, polished concrete and clean monochrome.',
    previewSwatches: ['#f8f7f4', '#b6b6b2', '#43484f'],
    patch: {
      wallMaterial: 'matte-white',
      wallColor: '#f8f7f4',
      globalLivingFloor: 'concrete-floor',
      globalBedroomFloor: 'natural-oak',
      bathroomTileFloor: 'concrete-floor',
      sofaColor: '#e2dcd2',
      sofaMaterial: 'fabric',
      bedUpholsteryColor: '#dcd3c6',
      cabinetColor: '#f2f0ec',
      countertopMaterial: 'white-quartz',
      doorFinishColor: '#f0ede7',
      windowFrameColor: '#1e1f22',
      curtainColor: '#efeae0',
      carpetColor: '#ece9e2',
      colorTemperature: 5000,
    },
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Airy daylight palette with pale herringbone wood and sage textiles.',
    previewSwatches: ['#f4f5f2', '#b99368', '#7f8f7d'],
    patch: {
      wallMaterial: 'matte-white',
      wallColor: '#f5f6f3',
      globalLivingFloor: 'natural-oak',
      globalBedroomFloor: 'herringbone-wood',
      bathroomTileFloor: 'ceramic-tiles',
      sofaColor: '#7f8f7d',
      sofaMaterial: 'fabric',
      bedUpholsteryColor: '#99ab9b',
      cabinetColor: '#f2f0ec',
      countertopMaterial: 'white-quartz',
      doorFinishColor: '#b89b78',
      windowFrameColor: '#e5e3de',
      curtainColor: '#efeae0',
      carpetColor: '#ece9e2',
      colorTemperature: 4600,
    },
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    description: 'Light grey architectural surfaces, terrazzo and midnight cabinetry.',
    previewSwatches: ['#dcdfe2', '#d6d2ca', '#2c484e'],
    patch: {
      wallMaterial: 'light-grey',
      wallColor: '#dcdfe2',
      globalLivingFloor: 'terrazzo',
      globalBedroomFloor: 'natural-oak',
      bathroomTileFloor: 'terrazzo',
      sofaColor: '#43484f',
      sofaMaterial: 'fabric',
      bedUpholsteryColor: '#8894a0',
      cabinetColor: '#2c484e',
      countertopMaterial: 'black-granite',
      doorFinishColor: '#3d3e42',
      windowFrameColor: '#1e1f22',
      curtainColor: '#ccc3b4',
      carpetColor: '#9ca2a8',
      colorTemperature: 4400,
    },
  },
  {
    id: 'contemporary-indian',
    name: 'Contemporary Indian',
    description: 'Italian marble, warm walnut woodwork, sage highlights and brass accents.',
    previewSwatches: ['#f4efe6', '#8a5d3b', '#36584b'],
    patch: {
      wallMaterial: 'warm-beige',
      wallColor: '#f4efe6',
      globalLivingFloor: 'italian-marble',
      globalBedroomFloor: 'natural-oak',
      bathroomTileFloor: 'ceramic-tiles',
      sofaColor: '#36584b',
      sofaMaterial: 'velvet',
      bedUpholsteryColor: '#c7b59e',
      cabinetColor: '#b99672',
      countertopMaterial: 'calacatta-marble',
      doorFinishColor: '#6f4c34',
      windowFrameColor: '#3f3f46',
      curtainColor: '#dfd6c8',
      carpetColor: '#b47f69',
      colorTemperature: 3300,
    },
  },
  {
    id: 'traditional-indian',
    name: 'Traditional Indian',
    description: 'Warm sandstone plaster, heritage teak doors and terracotta accents.',
    previewSwatches: ['#eae0d0', '#8a5d3b', '#b87b64'],
    patch: {
      wallMaterial: 'warm-beige',
      wallColor: '#ede1ce',
      globalLivingFloor: 'italian-marble',
      globalBedroomFloor: 'dark-walnut',
      bathroomTileFloor: 'granite',
      sofaColor: '#9e6844',
      sofaMaterial: 'leather',
      bedUpholsteryColor: '#b87b64',
      cabinetColor: '#b99672',
      countertopMaterial: 'black-granite',
      doorFinishColor: '#8a5d3b',
      windowFrameColor: '#8f7d65',
      curtainColor: '#ccc3b4',
      carpetColor: '#b47f69',
      colorTemperature: 3200,
    },
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Raw concrete finishes, charcoal accents and cognac leather.',
    previewSwatches: ['#c8c7c2', '#3d4045', '#9e6844'],
    patch: {
      wallMaterial: 'concrete',
      wallColor: '#c8c7c2',
      globalLivingFloor: 'concrete-floor',
      globalBedroomFloor: 'dark-walnut',
      bathroomTileFloor: 'granite',
      sofaColor: '#9e6844',
      sofaMaterial: 'leather',
      bedUpholsteryColor: '#685648',
      cabinetColor: '#3b3e42',
      countertopMaterial: 'black-granite',
      doorFinishColor: '#3d3e42',
      windowFrameColor: '#1e1f22',
      curtainColor: '#484b50',
      carpetColor: '#9ca2a8',
      colorTemperature: 3900,
    },
  },
  {
    id: 'warm-neutral',
    name: 'Warm Neutral',
    description: 'Sun-baked beige plaster, travertine marble and oatmeal linen.',
    previewSwatches: ['#eae0d0', '#e5ddd0', '#b8a99a'],
    patch: {
      wallMaterial: 'warm-beige',
      wallColor: '#eae0d0',
      globalLivingFloor: 'italian-marble',
      globalBedroomFloor: 'natural-oak',
      bathroomTileFloor: 'warm-terrazzo' as unknown as FloorMaterialId,
      sofaColor: '#b8a99a',
      sofaMaterial: 'fabric',
      bedUpholsteryColor: '#c7b59e',
      cabinetColor: '#e4ddd3',
      countertopMaterial: 'warm-terrazzo',
      doorFinishColor: '#b89b78',
      windowFrameColor: '#8f7d65',
      curtainColor: '#efeae0',
      carpetColor: '#dfd6c8',
      colorTemperature: 3500,
    },
  },
  {
    id: 'classic-premium',
    name: 'Classic Premium',
    description: 'Herringbone hardwood, bright marble and timeless warm white trim.',
    previewSwatches: ['#f5f2eb', '#b99368', '#543c2c'],
    patch: {
      wallMaterial: 'matte-white',
      wallColor: '#f5f2eb',
      globalLivingFloor: 'herringbone-wood',
      globalBedroomFloor: 'herringbone-wood',
      bathroomTileFloor: 'white-marble',
      sofaColor: '#e2dcd2',
      sofaMaterial: 'velvet',
      bedUpholsteryColor: '#c7b59e',
      cabinetColor: '#f2f0ec',
      countertopMaterial: 'calacatta-marble',
      doorFinishColor: '#543c2c',
      windowFrameColor: '#3f3f46',
      curtainColor: '#ccc3b4',
      carpetColor: '#ece9e2',
      colorTemperature: 3800,
    },
  },
  {
    id: 'japandi',
    name: 'Japandi',
    description: 'Calm sage & oak harmony, natural linen and soft diffused warmth.',
    previewSwatches: ['#d3ded3', '#cca97e', '#768473'],
    patch: {
      wallMaterial: 'sage-green',
      wallColor: '#dbe3da',
      globalLivingFloor: 'natural-oak',
      globalBedroomFloor: 'natural-oak',
      bathroomTileFloor: 'terrazzo',
      sofaColor: '#b8a99a',
      sofaMaterial: 'fabric',
      bedUpholsteryColor: '#99ab9b',
      cabinetColor: '#768473',
      countertopMaterial: 'warm-terrazzo',
      doorFinishColor: '#b89b78',
      windowFrameColor: '#3f3f46',
      curtainColor: '#8f9888',
      carpetColor: '#dfd6c8',
      colorTemperature: 3700,
    },
  },
];

// Fix warm-neutral bathroom tile ID to valid FloorMaterialId
INTERIOR_THEMES.find((t) => t.id === 'warm-neutral')!.patch.bathroomTileFloor = 'terrazzo';

export interface LightingPresetConfig {
  id: LightingPresetId;
  name: string;
  isNight: boolean;
  skyHex: string;
  sunHex: string;
  sunAzimuth: number;
  sunElevation: number;
  sunIntensity: number;
  ambientIntensity: number;
  interiorIntensity: number;
  shadowIntensity: number;
  exposure: number;
  colorTemperature: number;
}

export const LIGHTING_PRESETS: LightingPresetConfig[] = [
  {
    id: 'natural-daylight',
    name: 'Natural Daylight',
    isNight: false,
    skyHex: '#e6e4df',
    sunHex: '#fff5e6',
    sunAzimuth: 42,
    sunElevation: 52,
    sunIntensity: 2.05,
    ambientIntensity: 0.3,
    interiorIntensity: 0.35,
    shadowIntensity: 0.48,
    exposure: 0.98,
    colorTemperature: 4600,
  },
  {
    id: 'morning-light',
    name: 'Morning Light',
    isNight: false,
    skyHex: '#dfe7f0',
    sunHex: '#ffebd0',
    sunAzimuth: 85,
    sunElevation: 28,
    sunIntensity: 1.85,
    ambientIntensity: 0.3,
    interiorIntensity: 0.42,
    shadowIntensity: 0.5,
    exposure: 0.98,
    colorTemperature: 4200,
  },
  {
    id: 'afternoon-light',
    name: 'Afternoon Sun',
    isNight: false,
    skyHex: '#e8e5df',
    sunHex: '#ffffff',
    sunAzimuth: 18,
    sunElevation: 65,
    sunIntensity: 2.2,
    ambientIntensity: 0.34,
    interiorIntensity: 0.22,
    shadowIntensity: 0.45,
    exposure: 1.0,
    colorTemperature: 5200,
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    isNight: false,
    skyHex: '#d8c8b8',
    sunHex: '#ffb56b',
    sunAzimuth: 245,
    sunElevation: 18,
    sunIntensity: 2.05,
    ambientIntensity: 0.26,
    interiorIntensity: 0.95,
    shadowIntensity: 0.54,
    exposure: 1.02,
    colorTemperature: 3100,
  },
  {
    id: 'evening-lighting',
    name: 'Evening Dusk',
    isNight: true,
    skyHex: '#182030',
    sunHex: '#8ba4d6',
    sunAzimuth: 260,
    sunElevation: 14,
    sunIntensity: 0.65,
    ambientIntensity: 0.2,
    interiorIntensity: 2.45,
    shadowIntensity: 0.56,
    exposure: 1.04,
    colorTemperature: 3000,
  },
  {
    id: 'night-mode',
    name: 'Night Mode',
    isNight: true,
    skyHex: '#0b1018',
    sunHex: '#94a3b8',
    sunAzimuth: 300,
    sunElevation: 45,
    sunIntensity: 0.38,
    ambientIntensity: 0.16,
    interiorIntensity: 2.95,
    shadowIntensity: 0.6,
    exposure: 1.06,
    colorTemperature: 2800,
  },
  {
    id: 'warm-interior',
    name: 'Warm Interior',
    isNight: false,
    skyHex: '#dfd8ce',
    sunHex: '#ffdfb8',
    sunAzimuth: 50,
    sunElevation: 45,
    sunIntensity: 1.55,
    ambientIntensity: 0.28,
    interiorIntensity: 1.5,
    shadowIntensity: 0.48,
    exposure: 1.0,
    colorTemperature: 3200,
  },
  {
    id: 'cool-interior',
    name: 'Cool Architectural',
    isNight: false,
    skyHex: '#dce3ea',
    sunHex: '#f5f9ff',
    sunAzimuth: 35,
    sunElevation: 56,
    sunIntensity: 1.9,
    ambientIntensity: 0.34,
    interiorIntensity: 0.72,
    shadowIntensity: 0.42,
    exposure: 0.98,
    colorTemperature: 5800,
  },
  {
    id: 'neutral-studio',
    name: 'Neutral Studio',
    isNight: false,
    skyHex: '#e4e4e2',
    sunHex: '#ffffff',
    sunAzimuth: 45,
    sunElevation: 58,
    sunIntensity: 1.85,
    ambientIntensity: 0.42,
    interiorIntensity: 0.4,
    shadowIntensity: 0.38,
    exposure: 0.96,
    colorTemperature: 5000,
  },
];

export interface GraphicsPresetConfig {
  id: GraphicsPresetId;
  name: string;
  description: string;
  dprRange: [number, number];
  shadowMapSize: number;
  contactShadowsRes: number;
  enableContactShadows: boolean;
  enablePostprocessing: boolean;
  enableAO: boolean;
  anisotropy: number;
}

export const GRAPHICS_PRESETS: Record<GraphicsPresetId, GraphicsPresetConfig> = {
  performance: {
    id: 'performance',
    name: 'Performance',
    description: 'Best battery & FPS for entry smartphones.',
    dprRange: [1, 1.15],
    shadowMapSize: 512,
    contactShadowsRes: 128,
    enableContactShadows: false,
    enablePostprocessing: false,
    enableAO: false,
    anisotropy: 2,
  },
  balanced: {
    id: 'balanced',
    name: 'Balanced',
    description: 'Crisp shadows & adaptive resolution for laptops & phones.',
    dprRange: [1, 1.5],
    shadowMapSize: 1024,
    contactShadowsRes: 256,
    enableContactShadows: true,
    enablePostprocessing: false,
    enableAO: false,
    anisotropy: 4,
  },
  high: {
    id: 'high',
    name: 'High',
    description: '2K shadows, ambient occlusion & high-anisotropy textures.',
    dprRange: [1, 2],
    shadowMapSize: 2048,
    contactShadowsRes: 512,
    enableContactShadows: true,
    enablePostprocessing: true,
    enableAO: true,
    anisotropy: 8,
  },
  ultra: {
    id: 'ultra',
    name: 'Ultra',
    description: 'Maximum shadow precision, N8AO + SMAA & studio reflections.',
    dprRange: [1.25, 2],
    shadowMapSize: 4096,
    contactShadowsRes: 512,
    enableContactShadows: true,
    enablePostprocessing: true,
    enableAO: true,
    anisotropy: 16,
  },
};

export function detectDefaultGraphicsPreset(): GraphicsPresetId {
  if (typeof window === 'undefined') return 'high';
  const isMobile = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  if (isMobile) {
    return cores <= 4 ? 'performance' : 'balanced';
  }
  return 'high';
}

export function createDefaultCustomization(): PropertyCustomization {
  return {
    themeId: 'original',
    wallMaterial: 'matte-white',
    wallColor: '#f7f6f2',
    globalLivingFloor: 'italian-marble',
    globalBedroomFloor: 'natural-oak',
    bathroomTileFloor: 'ceramic-tiles',
    roomWallMaterials: {},
    roomFloorMaterials: {},
    sofaColor: '#5a6b78',
    sofaMaterial: 'fabric',
    bedUpholsteryColor: '#7c8b83',
    bedMaterial: 'fabric',
    cabinetColor: '#d9d0c3',
    countertopMaterial: 'white-quartz',
    doorFinishColor: '#6f4e37',
    windowFrameColor: '#27272a',
    curtainColor: '#e6dfd3',
    carpetColor: '#9b8d7d',
    lightingPreset: 'natural-daylight',
    sunAzimuth: 42,
    sunElevation: 52,
    sunIntensity: 2.05,
    ambientIntensity: 0.3,
    interiorIntensity: 0.35,
    shadowIntensity: 0.48,
    exposure: 0.98,
    colorTemperature: 4600,
    roomLights: {},
  };
}
