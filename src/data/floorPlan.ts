export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export type RoomCategory =
  | 'living'
  | 'bedroom1'
  | 'bedroom2'
  | 'kitchen'
  | 'dining'
  | 'bathrooms'
  | 'balcony'
  | 'utility';

export type FloorMaterialType =
  | 'marble-beige'
  | 'wood-oak'
  | 'wood-walnut'
  | 'ceramic-blue'
  | 'deck-teak'
  | 'stone-grey'
  | 'terrazzo';

export interface WallOpening {
  id: string;
  type: 'door' | 'window' | 'sliding-door';
  /** Distance along the wall from `start` to the start of the opening (meters) */
  offset: number;
  /** Width of the opening (meters) */
  width: number;
  /** Height of the opening (meters) */
  height: number;
  /** Distance from floor (0 for doors, >0 for windows) */
  sillHeight: number;
  /** Door swing direction (+1 or -1 relative to wall normal), or slide axis */
  swingDirection?: 1 | -1;
  /** Whether hinge is at start or end of opening */
  hingeSide?: 'start' | 'end';
  /** Label for accessibility / tooltips */
  label?: string;
}

export interface WallConfig {
  id: string;
  start: Vec2;
  end: Vec2;
  thickness: number;
  /** Overrides global default wallHeight when set (e.g., balcony parapet) */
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
  areaSqFt: number;
  areaSqM: number;
  description: string;
  /** Polygon vertices in [x, z] meters */
  polygon: Vec2[];
  /** Label position [x, z] */
  center: Vec2;
  /** Default flooring material for this room */
  floorMaterial: FloorMaterialType;
  /** Optional ceiling height (defaults to floorPlan.wallHeight) */
  hasCeiling?: boolean;
  /** Camera focus position & lookAt target */
  cameraFocus: {
    position: Vec3;
    target: Vec3;
  };
  features: string[];
  /** Approximate normalized bounding box on the 2D reference image (0..100%) for 2D Plan overlay */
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
  | 'coffee-table-pair'
  | 'area-rug'
  | 'dining-set'
  | 'kitchen-counter'
  | 'refrigerator'
  | 'toilet-bowl'
  | 'washbasin-vanity'
  | 'shower-enclosure'
  | 'washing-machine'
  | 'store-shelving'
  | 'balcony-chair'
  | 'balcony-table'
  | 'potted-plant';

export interface FurnitureConfig {
  id: string;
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

export interface FloorPlanConfig {
  name: string;
  blockLabel: string;
  unit: 'meters';
  wallHeight: number;
  slabThickness: number;
  /** Outer irregular apartment polygon [x, z] */
  boundary: Vec2[];
  rooms: RoomConfig[];
  walls: WallConfig[];
  railings: RailingConfig[];
  planters: PlanterConfig[];
  furniture: FurnitureConfig[];
  /** Initial walkthrough spawn inside Living Room near Foyer entrance */
  walkthroughSpawn: {
    position: Vec3;
    yaw: number;
  };
}

/**
 * Centralized architectural floor plan configuration (in meters).
 * Derived proportionally from the Block E & G 2BHK reference floor plan:
 * - Scale: ~0.045 m/px relative to reference plan
 * - X: West (-) to East (+)
 * - Z: North (-) to South (+)
 */
export const FLOOR_PLAN: FloorPlanConfig = {
  name: 'Residence E & G — 2BHK Corner Suite',
  blockLabel: 'BLOCK E & G',
  unit: 'meters',
  wallHeight: 3.0,
  slabThickness: 0.18,
  boundary: [
    [-5.04, -3.35],
    [0.0, -3.35],
    [0.0, -4.79],
    [3.31, -4.79],
    [3.31, -3.6],
    [4.95, -3.6],
    [4.95, 2.32],
    [4.03, 2.32],
    [4.03, 4.84],
    [2.3, 4.84],
    [-4.41, 4.84],
    [-4.41, 1.53],
    [-5.04, 1.53],
  ],
  rooms: [
    {
      id: 'living',
      name: 'Living Room',
      shortName: 'Living',
      category: 'living',
      dimensionsLabel: "15'3\" × 11'0\"",
      areaSqFt: 205,
      areaSqM: 19.0,
      description:
        'Spacious open-plan living lounge featuring an L-shaped sectional, dual nested coffee tables, entertainment wall, and full-height sliding glass doors opening onto the balcony.',
      polygon: [
        [-2.59, 1.53],
        [-1.1, 1.53],
        [0.0, 1.53],
        [2.3, 1.53],
        [2.3, 4.84],
        [-2.59, 4.84],
      ],
      center: [-0.15, 3.25],
      floorMaterial: 'marble-beige',
      hasCeiling: true,
      cameraFocus: {
        position: [1.8, 4.6, 8.2],
        target: [-0.3, 0.9, 3.2],
      },
      features: ['L-Shaped Sectional', 'Balcony Sliding Glass', 'Media Wall', 'South Window'],
      planHotspot: { xPct: 37, yPct: 71, wPct: 35, hPct: 22 },
    },
    {
      id: 'bedroom1',
      name: 'Bedroom 1 (Master)',
      shortName: 'Bedroom 1',
      category: 'bedroom1',
      dimensionsLabel: "12'9\" × 11'0\"",
      areaSqFt: 140,
      areaSqM: 13.0,
      description:
        'West-facing master suite with private en-suite bathroom, built-in full-height wardrobe along the east wall, double bed, and wide landscape window.',
      polygon: [
        [-5.04, -1.78],
        [-1.1, -1.78],
        [-1.1, 1.53],
        [-5.04, 1.53],
      ],
      center: [-3.07, -0.12],
      floorMaterial: 'wood-oak',
      hasCeiling: true,
      cameraFocus: {
        position: [-5.8, 4.8, 3.8],
        target: [-3.05, 0.85, -0.1],
      },
      features: ['En-suite Access', 'Built-in Wardrobe', 'Wide West Window', 'TV Console'],
      planHotspot: { xPct: 19, yPct: 51, wPct: 28, hPct: 20 },
    },
    {
      id: 'bedroom2',
      name: 'Bedroom 2',
      shortName: 'Bedroom 2',
      category: 'bedroom2',
      dimensionsLabel: "11'0\" × 13'0\"",
      areaSqFt: 142,
      areaSqM: 13.2,
      description:
        'North-facing secondary bedroom projecting outward for dual-aspect light, equipped with a queen bed, twin nightstands, south wardrobe wall, and media wall.',
      polygon: [
        [0.0, -4.79],
        [3.31, -4.79],
        [3.31, -0.83],
        [0.0, -0.83],
      ],
      center: [1.65, -2.81],
      floorMaterial: 'wood-oak',
      hasCeiling: true,
      cameraFocus: {
        position: [3.4, 5.2, 1.6],
        target: [1.65, 0.85, -2.8],
      },
      features: ['North Landscape Window', 'Built-in Wardrobe', 'Twin Nightstands', 'Oak Flooring'],
      planHotspot: { xPct: 54, yPct: 31, wPct: 24, hPct: 26 },
    },
    {
      id: 'dining',
      name: 'Dining Area',
      shortName: 'Dining',
      category: 'dining',
      dimensionsLabel: "7'6\" × 7'9\"",
      areaSqFt: 62,
      areaSqM: 5.8,
      description:
        'Central 4-seater dining zone seamlessly linking the kitchen, living room, and bedroom passage.',
      polygon: [
        [0.0, -0.83],
        [2.3, -0.83],
        [2.3, 1.53],
        [0.0, 1.53],
      ],
      center: [1.15, 0.35],
      floorMaterial: 'marble-beige',
      hasCeiling: true,
      cameraFocus: {
        position: [-0.8, 4.3, 4.4],
        target: [1.15, 0.85, 0.35],
      },
      features: ['4-Seater Dining Table', 'Open Flow to Kitchen', 'Central Lighting'],
      planHotspot: { xPct: 53, yPct: 57, wPct: 16, hPct: 14 },
    },
    {
      id: 'kitchen',
      name: 'Kitchen',
      shortName: 'Kitchen',
      category: 'kitchen',
      dimensionsLabel: "8'9\" × 10'4\"",
      areaSqFt: 90,
      areaSqM: 8.4,
      description:
        'Modern galley kitchen featuring a full-length stone countertop, 4-burner gas hob, stainless sink, refrigerator alcove, direct store room access, and connected wash utility.',
      polygon: [
        [2.3, -0.83],
        [4.95, -0.83],
        [4.95, 2.32],
        [2.3, 2.32],
      ],
      center: [3.62, 0.75],
      floorMaterial: 'marble-beige',
      hasCeiling: true,
      cameraFocus: {
        position: [0.4, 4.4, 4.2],
        target: [3.65, 0.9, 0.75],
      },
      features: ['Quartz Countertop', '4-Burner Hob', 'Refrigerator Alcove', 'Wash & Store Access'],
      planHotspot: { xPct: 68, yPct: 57, wPct: 22, hPct: 19 },
    },
    {
      id: 'bathroom1',
      name: 'En-suite Bathroom',
      shortName: 'Master Bath',
      category: 'bathrooms',
      dimensionsLabel: "7'5\" × 5'2\"",
      areaSqFt: 38,
      areaSqM: 3.5,
      description:
        'Private bathroom attached to Bedroom 1 with a dedicated glass shower bay, ceramic WC, vanity counter basin, and rear ventilation window.',
      polygon: [
        [-5.04, -3.35],
        [-2.77, -3.35],
        [-2.77, -1.78],
        [-5.04, -1.78],
      ],
      center: [-3.9, -2.56],
      floorMaterial: 'ceramic-blue',
      hasCeiling: true,
      cameraFocus: {
        position: [-4.6, 4.5, 0.4],
        target: [-3.9, 0.85, -2.56],
      },
      features: ['Glass Shower Zone', 'Vanity Washbasin', 'Wall-Mounted WC', 'Ceramic Tiles'],
      planHotspot: { xPct: 19, yPct: 40, wPct: 16, hPct: 11 },
    },
    {
      id: 'bathroom2',
      name: 'Common Bathroom',
      shortName: 'Common Bath',
      category: 'bathrooms',
      dimensionsLabel: "5'6\" × 5'2\"",
      areaSqFt: 28,
      areaSqM: 2.6,
      description:
        'Guest and Bedroom 2 bathroom accessed off the internal passage, equipped with WC, shower fixture, and adjacent passage vanity sink.',
      polygon: [
        [-2.77, -3.35],
        [-1.1, -3.35],
        [-1.1, -1.78],
        [-2.77, -1.78],
      ],
      center: [-1.93, -2.56],
      floorMaterial: 'ceramic-blue',
      hasCeiling: true,
      cameraFocus: {
        position: [-1.4, 4.5, 0.4],
        target: [-1.93, 0.85, -2.56],
      },
      features: ['Passage Access', 'Ceramic Wet Zone', 'Rear Vent Window'],
      planHotspot: { xPct: 35, yPct: 40, wPct: 12, hPct: 11 },
    },
    {
      id: 'passage',
      name: 'Internal Passage & Vanity',
      shortName: 'Passage',
      category: 'utility',
      dimensionsLabel: "3'7\" × 16'0\"",
      areaSqFt: 58,
      areaSqM: 5.4,
      description:
        'Central circulation corridor connecting Living, Dining, Bedroom 1, Bedroom 2, and Common Bathroom, terminated by a recessed handwash vanity alcove.',
      polygon: [
        [-1.1, -3.35],
        [0.0, -3.35],
        [0.0, 1.53],
        [-1.1, 1.53],
      ],
      center: [-0.55, -0.91],
      floorMaterial: 'marble-beige',
      hasCeiling: true,
      cameraFocus: {
        position: [-0.55, 4.4, 2.8],
        target: [-0.55, 0.9, -1.3],
      },
      features: ['Recessed Vanity Basin', 'Bedroom Circulation'],
      planHotspot: { xPct: 47, yPct: 40, wPct: 7, hPct: 30 },
    },
    {
      id: 'balcony',
      name: 'Balcony',
      shortName: 'Balcony',
      category: 'balcony',
      dimensionsLabel: "6'0\" × 10'10\"",
      areaSqFt: 65,
      areaSqM: 6.0,
      description:
        'Timber-decked outdoor sit-out flanking the living room with glass balustrades, exterior planter ledge, lounge chair, and bistro table.',
      polygon: [
        [-4.41, 1.53],
        [-2.59, 1.53],
        [-2.59, 4.84],
        [-4.41, 4.84],
      ],
      center: [-3.5, 3.18],
      floorMaterial: 'deck-teak',
      hasCeiling: false,
      cameraFocus: {
        position: [-6.4, 4.0, 7.6],
        target: [-3.5, 0.75, 3.2],
      },
      features: ['Teak Decking', 'Glass Railing', 'Lounge Chair & Table', 'Planter Border'],
      planHotspot: { xPct: 26, yPct: 72, wPct: 12, hPct: 21 },
    },
    {
      id: 'wash',
      name: 'Wash & Utility',
      shortName: 'Wash Area',
      category: 'utility',
      dimensionsLabel: "5'4\" × 5'10\"",
      areaSqFt: 31,
      areaSqM: 2.9,
      description:
        'Dedicated laundry and utility bay off the kitchen with washing machine hookup and open-air drying ledge.',
      polygon: [
        [3.31, -3.6],
        [4.95, -3.6],
        [4.95, -0.83],
        [3.31, -0.83],
      ],
      center: [4.13, -1.75],
      floorMaterial: 'stone-grey',
      hasCeiling: true,
      cameraFocus: {
        position: [6.5, 4.5, 1.4],
        target: [4.13, 0.85, -1.8],
      },
      features: ['Washing Machine', 'Utility Ledge', 'Kitchen Access'],
      planHotspot: { xPct: 78, yPct: 44, wPct: 11, hPct: 13 },
    },
    {
      id: 'store',
      name: 'Store Closet',
      shortName: 'Store',
      category: 'utility',
      dimensionsLabel: "5'8\" × 3'6\"",
      areaSqFt: 20,
      areaSqM: 1.9,
      description:
        'Walk-in pantry and utility storage room accessed directly from the kitchen with L-shaped shelving.',
      polygon: [
        [2.3, 2.32],
        [4.03, 2.32],
        [4.03, 3.4],
        [2.3, 3.4],
      ],
      center: [3.16, 2.86],
      floorMaterial: 'stone-grey',
      hasCeiling: true,
      cameraFocus: {
        position: [4.8, 4.3, 5.8],
        target: [3.16, 0.9, 2.86],
      },
      features: ['L-Shaped Shelving', 'Kitchen Pantry'],
      planHotspot: { xPct: 71, yPct: 77, wPct: 12, hPct: 7 },
    },
    {
      id: 'foyer',
      name: 'Main Entrance Foyer',
      shortName: 'Foyer',
      category: 'utility',
      dimensionsLabel: "5'8\" × 4'9\"",
      areaSqFt: 27,
      areaSqM: 2.5,
      description:
        'Covered threshold landing leading to the main apartment entrance door on the south-east corner.',
      polygon: [
        [2.3, 3.4],
        [4.03, 3.4],
        [4.03, 4.84],
        [2.3, 4.84],
      ],
      center: [3.16, 4.12],
      floorMaterial: 'terrazzo',
      hasCeiling: true,
      cameraFocus: {
        position: [5.5, 4.0, 7.6],
        target: [3.0, 1.0, 4.12],
      },
      features: ['Main Entry Door', 'Stone Landing'],
      planHotspot: { xPct: 71, yPct: 84, wPct: 12, hPct: 10 },
    },
  ],
  walls: [
    // 1. North wall behind bathrooms & passage vanity
    {
      id: 'w_bath_top',
      start: [-5.04, -3.35],
      end: [0.0, -3.35],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        {
          id: 'win_bath1',
          type: 'window',
          offset: 0.72,
          width: 0.82,
          height: 1.0,
          sillHeight: 1.5,
          label: 'En-suite Vent Window',
        },
        {
          id: 'win_bath2',
          type: 'window',
          offset: 2.68,
          width: 0.8,
          height: 1.0,
          sillHeight: 1.5,
          label: 'Common Bath Vent Window',
        },
      ],
    },
    // Rear service duct enclosure behind bathrooms (matches reference silhouette)
    {
      id: 'w_duct_west',
      start: [-4.38, -4.0],
      end: [-4.38, -3.35],
      thickness: 0.14,
      height: 2.8,
      kind: 'parapet',
      openings: [],
    },
    {
      id: 'w_duct_east',
      start: [-1.1, -4.0],
      end: [-1.1, -3.35],
      thickness: 0.14,
      height: 2.8,
      kind: 'parapet',
      openings: [],
    },
    {
      id: 'w_shaft_top',
      start: [-0.95, -4.0],
      end: [0.0, -4.0],
      thickness: 0.16,
      height: 3.0,
      kind: 'exterior',
      openings: [],
    },
    {
      id: 'w_shaft_left',
      start: [-0.95, -4.0],
      end: [-0.95, -3.35],
      thickness: 0.16,
      height: 3.0,
      kind: 'exterior',
      openings: [],
    },
    // 2. West exterior wall of Left Bathroom & Bedroom 1
    {
      id: 'w_west_main',
      start: [-5.04, -3.35],
      end: [-5.04, 1.53],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        {
          id: 'win_bed1',
          type: 'window',
          offset: 2.24,
          width: 2.2,
          height: 1.75,
          sillHeight: 0.65,
          label: 'Bedroom 1 Window',
        },
      ],
    },
    // 3. Divider wall between Left & Right Bathrooms
    {
      id: 'w_bath_div',
      start: [-2.77, -3.35],
      end: [-2.77, -1.78],
      thickness: 0.12,
      kind: 'interior',
      openings: [],
    },
    // 4. Wall between Bathrooms & Bedroom 1
    {
      id: 'w_bath_bottom',
      start: [-5.04, -1.78],
      end: [-1.1, -1.78],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        {
          id: 'door_bath1',
          type: 'door',
          offset: 0.22,
          width: 0.8,
          height: 2.15,
          sillHeight: 0,
          swingDirection: -1,
          hingeSide: 'start',
          label: 'En-suite Bathroom Door',
        },
      ],
    },
    // 5. East wall of Right Bathroom & Bedroom 1 (along Passage)
    {
      id: 'w_bed1_right',
      start: [-1.1, -3.35],
      end: [-1.1, 1.53],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        {
          id: 'door_bath2',
          type: 'door',
          offset: 0.76,
          width: 0.76,
          height: 2.15,
          sillHeight: 0,
          swingDirection: 1,
          hingeSide: 'end',
          label: 'Common Bathroom Door',
        },
        {
          id: 'door_bed1',
          type: 'door',
          offset: 3.85,
          width: 0.9,
          height: 2.15,
          sillHeight: 0,
          swingDirection: 1,
          hingeSide: 'end',
          label: 'Bedroom 1 Door',
        },
      ],
    },
    // 6. South wall of Bedroom 1 (above Balcony & Living)
    {
      id: 'w_bed1_bottom',
      start: [-5.04, 1.53],
      end: [-1.1, 1.53],
      thickness: 0.16,
      kind: 'interior',
      openings: [],
    },
    // 7. North exterior wall of Bedroom 2
    {
      id: 'w_bed2_top',
      start: [0.0, -4.79],
      end: [3.31, -4.79],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        {
          id: 'win_bed2',
          type: 'window',
          offset: 0.25,
          width: 2.2,
          height: 1.75,
          sillHeight: 0.65,
          label: 'Bedroom 2 Window',
        },
      ],
    },
    // 8. West wall of Bedroom 2
    {
      id: 'w_bed2_left',
      start: [0.0, -4.79],
      end: [0.0, -0.83],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        {
          id: 'door_bed2',
          type: 'door',
          offset: 2.95,
          width: 0.9,
          height: 2.15,
          sillHeight: 0,
          swingDirection: -1,
          hingeSide: 'end',
          label: 'Bedroom 2 Door',
        },
      ],
    },
    // 9. East wall of Bedroom 2
    {
      id: 'w_bed2_right',
      start: [3.31, -4.79],
      end: [3.31, -0.83],
      thickness: 0.16,
      kind: 'exterior',
      openings: [],
    },
    // 10. South wall of Bedroom 2 (above Dining & Kitchen)
    {
      id: 'w_bed2_bottom',
      start: [0.0, -0.83],
      end: [3.31, -0.83],
      thickness: 0.14,
      kind: 'interior',
      openings: [],
    },
    // 11. East exterior wall of Wash & Kitchen
    {
      id: 'w_east_main',
      start: [4.95, -3.6],
      end: [4.95, 2.32],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        {
          id: 'win_kitchen',
          type: 'window',
          offset: 3.15,
          width: 1.15,
          height: 1.15,
          sillHeight: 1.15,
          label: 'Kitchen East Window',
        },
      ],
    },
    // 12. Wash north glazed louver / utility opening wall
    {
      id: 'w_wash_north',
      start: [3.31, -2.61],
      end: [4.95, -2.61],
      thickness: 0.12,
      kind: 'exterior',
      openings: [
        {
          id: 'win_wash',
          type: 'window',
          offset: 0.14,
          width: 1.36,
          height: 1.5,
          sillHeight: 0.95,
          label: 'Wash Utility Window',
        },
      ],
    },
    // 13. Threshold partition between Kitchen and Wash
    {
      id: 'w_wash_kitchen',
      start: [3.31, -0.83],
      end: [4.95, -0.83],
      thickness: 0.1,
      kind: 'interior',
      openings: [
        {
          id: 'door_wash',
          type: 'door',
          offset: 0.12,
          width: 0.85,
          height: 2.2,
          sillHeight: 0,
          swingDirection: -1,
          hingeSide: 'start',
          label: 'Wash Utility Door',
        },
      ],
    },
    // 14. Kitchen south-east return wall
    {
      id: 'w_kitchen_south_east',
      start: [4.03, 2.32],
      end: [4.95, 2.32],
      thickness: 0.18,
      kind: 'exterior',
      openings: [],
    },
    // 15. Store north wall (facing Kitchen)
    {
      id: 'w_store_top',
      start: [2.3, 2.32],
      end: [4.03, 2.32],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        {
          id: 'door_store',
          type: 'door',
          offset: 0.84,
          width: 0.76,
          height: 2.15,
          sillHeight: 0,
          swingDirection: 1,
          hingeSide: 'end',
          label: 'Store Room Door',
        },
      ],
    },
    // 16. Store east exterior wall
    {
      id: 'w_store_right',
      start: [4.03, 2.32],
      end: [4.03, 3.4],
      thickness: 0.18,
      kind: 'exterior',
      openings: [],
    },
    // 17. Wall between Store and Foyer
    {
      id: 'w_store_bottom',
      start: [2.3, 3.4],
      end: [4.03, 3.4],
      thickness: 0.16,
      kind: 'exterior',
      openings: [],
    },
    // 18. Wall between Living Room and Fridge / Store / Foyer (Main Entrance!)
    {
      id: 'w_living_foyer',
      start: [2.3, 1.53],
      end: [2.3, 4.84],
      thickness: 0.16,
      kind: 'interior',
      openings: [
        {
          id: 'door_main',
          type: 'door',
          offset: 2.09,
          width: 1.02,
          height: 2.25,
          sillHeight: 0,
          swingDirection: 1,
          hingeSide: 'end',
          label: 'Main Entrance Door',
        },
      ],
    },
    // 19. Living Room south exterior wall
    {
      id: 'w_living_south',
      start: [-2.59, 4.84],
      end: [2.3, 4.84],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        {
          id: 'win_living',
          type: 'window',
          offset: 3.22,
          width: 1.25,
          height: 1.7,
          sillHeight: 0.65,
          label: 'Living South Window',
        },
      ],
    },
    // 20. Balcony <-> Living sliding glass wall
    {
      id: 'w_balcony_living',
      start: [-2.59, 1.53],
      end: [-2.59, 4.84],
      thickness: 0.14,
      kind: 'glass-partition',
      openings: [
        {
          id: 'door_balcony',
          type: 'sliding-door',
          offset: 0.2,
          width: 2.8,
          height: 2.4,
          sillHeight: 0,
          label: 'Balcony Sliding Glass Door',
        },
      ],
    },
    // 21. Balcony south parapet
    {
      id: 'w_balcony_south',
      start: [-4.41, 4.84],
      end: [-2.59, 4.84],
      thickness: 0.16,
      height: 1.12,
      kind: 'parapet',
      openings: [],
    },
  ],
  railings: [
    // Balcony west glass & metal railing
    {
      id: 'rail_balcony_west',
      start: [-4.41, 1.53],
      end: [-4.41, 4.84],
      height: 1.08,
    },
    // Rear service duct railing behind bathrooms
    {
      id: 'rail_duct_north',
      start: [-4.38, -4.0],
      end: [-1.1, -4.0],
      height: 1.0,
    },
    // Wash ledge north railing
    {
      id: 'rail_wash_ledge',
      start: [3.31, -3.6],
      end: [4.95, -3.6],
      height: 1.0,
    },
  ],
  planters: [
    // West landscape planter outside Bedroom 1
    {
      id: 'planter_west_bed1',
      polygon: [
        [-5.72, -3.45],
        [-5.04, -3.45],
        [-5.04, 1.85],
        [-5.72, 1.85],
      ],
    },
    // Thin green strip beside Balcony
    {
      id: 'planter_balcony_west',
      polygon: [
        [-5.04, 1.53],
        [-4.41, 1.53],
        [-4.41, 4.84],
        [-5.04, 4.84],
      ],
    },
    // North L-shaped planter outside Bedroom 2
    {
      id: 'planter_north_bed2',
      polygon: [
        [-0.4, -5.45],
        [3.1, -5.45],
        [3.1, -4.79],
        [0.0, -4.79],
        [0.0, -3.45],
        [-0.4, -3.45],
      ],
    },
  ],
  furniture: [
    // --- BEDROOM 1 (Master) ---
    {
      id: 'f_bed1',
      type: 'double-bed',
      roomId: 'bedroom1',
      position: [-3.22, 0, -0.7],
      rotationY: 0,
      dimensions: { width: 1.82, depth: 2.02, height: 1.05 },
    },
    {
      id: 'f_bed1_side',
      type: 'bedside-table',
      roomId: 'bedroom1',
      position: [-2.02, 0, -1.46],
      rotationY: 0,
    },
    {
      id: 'f_bed1_wardrobe',
      type: 'wardrobe',
      roomId: 'bedroom1',
      position: [-1.46, 0, -0.58],
      rotationY: -Math.PI / 2,
      dimensions: { width: 2.15, depth: 0.58, height: 2.35 },
    },
    {
      id: 'f_bed1_tv',
      type: 'tv-unit',
      roomId: 'bedroom1',
      position: [-3.22, 0, 1.24],
      rotationY: Math.PI,
      dimensions: { width: 1.6, depth: 0.36, height: 0.52 },
    },

    // --- BEDROOM 2 ---
    {
      id: 'f_bed2',
      type: 'double-bed',
      roomId: 'bedroom2',
      position: [2.18, 0, -2.92],
      rotationY: -Math.PI / 2,
      dimensions: { width: 1.8, depth: 2.02, height: 1.05 },
    },
    {
      id: 'f_bed2_side1',
      type: 'bedside-table',
      roomId: 'bedroom2',
      position: [2.94, 0, -4.15],
      rotationY: -Math.PI / 2,
    },
    {
      id: 'f_bed2_side2',
      type: 'bedside-table',
      roomId: 'bedroom2',
      position: [2.94, 0, -1.7],
      rotationY: -Math.PI / 2,
    },
    {
      id: 'f_bed2_wardrobe',
      type: 'wardrobe',
      roomId: 'bedroom2',
      position: [1.9, 0, -1.2],
      rotationY: 0,
      dimensions: { width: 2.15, depth: 0.58, height: 2.35 },
    },
    {
      id: 'f_bed2_tv',
      type: 'tv-unit',
      roomId: 'bedroom2',
      position: [0.3, 0, -3.1],
      rotationY: Math.PI / 2,
      dimensions: { width: 1.65, depth: 0.34, height: 0.52 },
    },

    // --- LIVING ROOM ---
    {
      id: 'f_living_sofa',
      type: 'l-sofa',
      roomId: 'living',
      position: [-1.18, 0, 3.68],
      rotationY: 0,
    },
    {
      id: 'f_living_rug',
      type: 'area-rug',
      roomId: 'living',
      position: [-0.72, 0.012, 3.25],
      rotationY: 0,
      dimensions: { width: 2.6, depth: 1.9, height: 0.018 },
    },
    {
      id: 'f_living_coffee',
      type: 'coffee-table-pair',
      roomId: 'living',
      position: [-0.65, 0, 3.1],
      rotationY: 0,
    },
    {
      id: 'f_living_tv',
      type: 'tv-unit',
      roomId: 'living',
      position: [2.0, 0, 3.0],
      rotationY: -Math.PI / 2,
      dimensions: { width: 2.1, depth: 0.42, height: 0.52 },
    },
    {
      id: 'f_living_plant1',
      type: 'potted-plant',
      roomId: 'living',
      position: [2.0, 0, 1.85],
      rotationY: 0,
    },
    {
      id: 'f_living_plant2',
      type: 'potted-plant',
      roomId: 'living',
      position: [-2.18, 0, 1.92],
      rotationY: 0.5,
    },

    // --- DINING AREA ---
    {
      id: 'f_dining_set',
      type: 'dining-set',
      roomId: 'dining',
      position: [0.95, 0, 0.25],
      rotationY: 0,
    },

    // --- KITCHEN ---
    {
      id: 'f_kitchen_counter',
      type: 'kitchen-counter',
      roomId: 'kitchen',
      position: [4.5, 0, 0.72],
      rotationY: 0,
    },
    {
      id: 'f_kitchen_fridge',
      type: 'refrigerator',
      roomId: 'kitchen',
      position: [2.75, 0, 1.86],
      rotationY: 0,
    },

    // --- BATHROOM 1 (En-suite) ---
    {
      id: 'f_bath1_vanity',
      type: 'washbasin-vanity',
      roomId: 'bathroom1',
      position: [-4.58, 0, -2.96],
      rotationY: 0,
    },
    {
      id: 'f_bath1_wc',
      type: 'toilet-bowl',
      roomId: 'bathroom1',
      position: [-3.88, 0, -2.94],
      rotationY: 0,
    },
    {
      id: 'f_bath1_shower',
      type: 'shower-enclosure',
      roomId: 'bathroom1',
      position: [-3.12, 0, -2.95],
      rotationY: 0,
    },

    // --- BATHROOM 2 (Common) ---
    {
      id: 'f_bath2_wc',
      type: 'toilet-bowl',
      roomId: 'bathroom2',
      position: [-2.28, 0, -2.94],
      rotationY: 0,
    },
    {
      id: 'f_bath2_shower',
      type: 'shower-enclosure',
      roomId: 'bathroom2',
      position: [-1.52, 0, -2.95],
      rotationY: 0,
    },

    // --- PASSAGE VANITY ---
    {
      id: 'f_passage_vanity',
      type: 'washbasin-vanity',
      roomId: 'passage',
      position: [-0.55, 0, -2.98],
      rotationY: 0,
    },

    // --- WASH AREA ---
    {
      id: 'f_wash_machine',
      type: 'washing-machine',
      roomId: 'wash',
      position: [4.46, 0, -1.25],
      rotationY: -Math.PI / 2,
    },

    // --- STORE ---
    {
      id: 'f_store_shelves',
      type: 'store-shelving',
      roomId: 'store',
      position: [3.16, 0, 2.86],
      rotationY: 0,
    },

    // --- BALCONY ---
    {
      id: 'f_balcony_table',
      type: 'balcony-table',
      roomId: 'balcony',
      position: [-3.88, 0, 3.8],
      rotationY: 0,
    },
    {
      id: 'f_balcony_chair',
      type: 'balcony-chair',
      roomId: 'balcony',
      position: [-3.25, 0, 4.18],
      rotationY: -0.65,
    },
    {
      id: 'f_balcony_plant',
      type: 'potted-plant',
      roomId: 'balcony',
      position: [-4.08, 0, 2.05],
      rotationY: 0.3,
    },
  ],
  walkthroughSpawn: {
    position: [1.65, 1.65, 4.05],
    yaw: Math.PI * 0.42,
  },
};
