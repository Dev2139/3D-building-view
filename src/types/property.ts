export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export type RoomCategory =
  | 'living'
  | 'bedroom1'
  | 'bedroom2'
  | 'bedroom3'
  | 'kitchen'
  | 'dining'
  | 'bathrooms'
  | 'balcony'
  | 'utility';

export type WallMaterialId =
  | 'matte-white'
  | 'warm-beige'
  | 'light-grey'
  | 'sage-green'
  | 'charcoal'
  | 'textured-plaster'
  | 'concrete'
  | 'wood-panel'
  | 'custom';

export type FloorMaterialId =
  | 'white-marble'
  | 'italian-marble'
  | 'natural-oak'
  | 'dark-walnut'
  | 'ceramic-tiles'
  | 'terrazzo'
  | 'concrete-floor'
  | 'granite'
  | 'herringbone-wood'
  | 'deck-teak';

export type FurnitureMaterialId =
  | 'fabric'
  | 'leather'
  | 'velvet'
  | 'natural-wood'
  | 'dark-wood'
  | 'metal'
  | 'glass';

export type CountertopMaterialId =
  | 'white-quartz'
  | 'black-granite'
  | 'calacatta-marble'
  | 'warm-terrazzo';

export type InteriorThemeId =
  | 'original'
  | 'modern-luxury'
  | 'contemporary-indian'
  | 'minimalist'
  | 'scandinavian'
  | 'contemporary'
  | 'traditional-indian'
  | 'industrial'
  | 'warm-neutral'
  | 'classic-premium'
  | 'japandi';

export type LightingPresetId =
  | 'natural-daylight'
  | 'morning-light'
  | 'afternoon-light'
  | 'golden-hour'
  | 'evening-lighting'
  | 'night-mode'
  | 'warm-interior'
  | 'cool-interior'
  | 'neutral-studio';

export type GraphicsPresetId = 'performance' | 'balanced' | 'high' | 'ultra';

export type CutawayMode =
  | 'smart-transparent'
  | 'full-walls'
  | 'half-height'
  | 'camera-hide'
  | 'furniture-only'
  | 'structure-only';

export type ViewMode =
  | 'isometric'
  | 'top'
  | 'perspective'
  | 'front'
  | 'rear'
  | 'left'
  | 'right'
  | 'plan2d'
  | 'walkthrough'
  | 'cinematic'
  | 'dollhouse'
  | 'exploded'
  | 'wireframe'
  | 'measurement';

export interface WallOpening {
  id: string;
  type: 'door' | 'window' | 'sliding-door';
  offset: number;
  width: number;
  height: number;
  sillHeight: number;
  swingDirection?: 1 | -1;
  hingeSide?: 'start' | 'end';
  label?: string;
}

export interface WallConfig {
  id: string;
  start: Vec2;
  end: Vec2;
  thickness: number;
  height?: number;
  kind: 'exterior' | 'interior' | 'parapet' | 'glass-partition';
  openings: WallOpening[];
}

export interface RoomConfig {
  id: string;
  name: string;
  shortName: string;
  category: RoomCategory;
  dimensionsLabel: string;
  dimensionsApproximate: boolean;
  areaSqFt: number;
  areaSqM: number;
  description: string;
  polygon: Vec2[];
  center: Vec2;
  floorMaterial: FloorMaterialId;
  hasCeiling?: boolean;
  cameraFocus: {
    position: Vec3;
    target: Vec3;
  };
  features: string[];
  planHotspot: {
    xPct: number;
    yPct: number;
    wPct: number;
    hPct: number;
  };
}

export type FurnitureType =
  | 'double-bed'
  | 'bedside-table'
  | 'wardrobe'
  | 'tv-unit'
  | 'l-sofa'
  | 'two-seater-sofa'
  | 'three-seater-sofa'
  | 'coffee-table-pair'
  | 'area-rug'
  | 'dining-set'
  | 'six-seater-dining'
  | 'kitchen-counter'
  | 'kitchen-island'
  | 'refrigerator'
  | 'toilet-bowl'
  | 'washbasin-vanity'
  | 'shower-enclosure'
  | 'bathtub'
  | 'console-table'
  | 'washing-machine'
  | 'store-shelving'
  | 'balcony-chair'
  | 'balcony-table'
  | 'potted-plant'
  | 'floor-lamp'
  | 'curtains'
  | 'pendant-light'
  | 'puja-console'
  | 'accent-chair'
  | 'ceiling-fan'
  | 'split-ac'
  | 'dressing-table'
  | 'shoe-cabinet'
  | 'entrance-mat'
  | 'wall-art'
  | 'electrical-panel'
  | 'exhaust-fan'
  | 'water-body'
  | 'luxury-car'
  | 'staircase'
  | 'garden-tree'
  | 'stepping-stone-path';

export interface FurnitureConfig {
  id: string;
  name: string;
  type: FurnitureType;
  roomId: string;
  position: Vec3;
  rotationY: number;
  scale?: Vec3;
  dimensions?: {
    width: number;
    depth: number;
    height: number;
  };
  color?: string;
  materialId?: FurnitureMaterialId;
  duplicable?: boolean;
  deletable?: boolean;
  interactive?: boolean;
  collidable?: boolean;
}

export interface FurnitureModification {
  position?: Vec3;
  rotationY?: number;
  scale?: Vec3;
  color?: string;
  materialId?: FurnitureMaterialId;
  hidden?: boolean;
}

export interface RailingConfig {
  id: string;
  start: Vec2;
  end: Vec2;
  height: number;
}

export interface PlanterConfig {
  id: string;
  polygon: Vec2[];
}

export interface ColumnConfig {
  id: string;
  position: Vec2;
  width: number;
  depth: number;
  height?: number;
}

export interface CameraBookmark {
  id: string;
  name: string;
  position: Vec3;
  target: Vec3;
}

export interface CinematicWaypoint {
  roomId: string;
  title: string;
  subtitle: string;
  position: Vec3;
  target: Vec3;
  durationSec: number;
}

export interface PropertyCustomization {
  themeId: InteriorThemeId;
  wallMaterial: WallMaterialId;
  wallColor: string;
  globalLivingFloor: FloorMaterialId;
  globalBedroomFloor: FloorMaterialId;
  bathroomTileFloor: FloorMaterialId;
  roomWallMaterials: Record<string, { material: WallMaterialId; color: string }>;
  roomFloorMaterials: Record<string, FloorMaterialId>;
  sofaColor: string;
  sofaMaterial: FurnitureMaterialId;
  bedUpholsteryColor: string;
  bedMaterial: FurnitureMaterialId;
  cabinetColor: string;
  countertopMaterial: CountertopMaterialId;
  doorFinishColor: string;
  windowFrameColor: string;
  curtainColor: string;
  carpetColor: string;
  lightingPreset: LightingPresetId;
  sunAzimuth: number;
  sunElevation: number;
  sunIntensity: number;
  ambientIntensity: number;
  interiorIntensity: number;
  shadowIntensity: number;
  exposure: number;
  colorTemperature: number;
  roomLights: Record<string, boolean>;
}

export interface PropertyConfig {
  id: string;
  name: string;
  blockLabel: string;
  tagline: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  approximateAreaSqFt: number;
  approximateAreaSqM: number;
  dimensionsNote: string;
  referenceImage: string;
  unit: 'meters';
  wallHeight: number;
  slabThickness: number;
  boundary: Vec2[];
  rooms: RoomConfig[];
  walls: WallConfig[];
  railings: RailingConfig[];
  planters: PlanterConfig[];
  columns: ColumnConfig[];
  furniture: FurnitureConfig[];
  defaultCamera: {
    position: Vec3;
    target: Vec3;
  };
  walkthroughSpawn: {
    position: Vec3;
    yaw: number;
  };
  cinematicTour: CinematicWaypoint[];
  defaultCustomization: PropertyCustomization;
}
