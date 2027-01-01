import { PropertyConfig } from '../../types/property';
import { createDefaultCustomization } from '../materials';
import floorPlanA24Img from '../../assets/floor-plan-a24.jpg';

/**
 * A24 Luxury Villa — Complete Interactive 3D Residential Villa & Landscape Estate
 * Traced from A24.pdf (19.8m × 21.34m full site plot, meters internal unit).
 * Developed by Devdhara Technologies (https://devdhar.in | +91 6354236105)
 *
 * Verified room dimensions from A24.pdf:
 * - Living Room: 20'-4" × 22'-0" | Master Bedroom: 14'-0" × 13'-0" | Bedroom 2: 14'-0" × 11'-0"
 * - Kitchen: 9'-3" × 11'-0" | Dining: 7'-6" × 11'-0" | Verandah: 15'-6" × 8'-0"
 * - Backyard: 18'-0" × 10'-0" | Washyard: 6'-6" × 9'-6" | Store: 4'-0" × 9'-0"
 * - Bathroom 1: 16'-0" × 5'-0" | Bathroom 2: 5'-3" × 10'-6" | Common Bath: 4'-9" × 7'-0"
 * - Water Body 1 & 2: 7'-9" × 8'-0" each | 3-Car Parking along south boundary
 *
 * Note: Red diagonal reference lines in A24.pdf are excluded from 3D wall geometry.
 * Exterior façade, roof trim & water finish are proposed architectural visualization concepts.
 */
export const A24_VILLA_PROPERTY: PropertyConfig = {
  id: 'a24-villa',
  name: 'A24 Luxury Villa',
  blockLabel: 'A24 Villa',
  tagline: 'Contemporary tropical luxury villa with twin water bodies, lawn & 3-car parking',
  bedrooms: 2,
  bathrooms: 3,
  balconies: 2,
  approximateAreaSqFt: 4545,
  approximateAreaSqM: 422,
  dimensionsNote:
    'Site plot traced from A24.pdf (~19.8m × 21.3m). Individual room dimensions reflect annotated A24.pdf measurements; exterior façade, roof & finishes are proposed visualization assumptions.',
  referenceImage: floorPlanA24Img,
  unit: 'meters',
  wallHeight: 3.1,
  slabThickness: 0.24,
  boundary: [
    [-9.9, -10.67],
    [9.9, -10.67],
    [9.9, 10.67],
    [-9.9, 10.67],
  ],
  rooms: [
    {
      id: 'lawn',
      name: 'Landscaped Lawn & Garden',
      shortName: 'Lawn',
      category: 'balcony',
      dimensionsLabel: "≈ 24'0\" × 57'0\"",
      dimensionsApproximate: true,
      areaSqFt: 1368,
      areaSqM: 127,
      description:
        'Expansive western landscaped lawn bordered by perimeter shade trees, planting beds, and stepping-stone pathway connecting parking to the villa entrance.',
      polygon: [
        [-9.9, -10.67],
        [-2.58, -10.67],
        [-2.58, 6.77],
        [-9.9, 6.77],
      ],
      center: [-6.24, -1.95],
      floorMaterial: 'deck-teak',
      hasCeiling: false,
      cameraFocus: { position: [-14.5, 9.0, 2.5], target: [-6.0, 0.5, -1.5] },
      features: ['Perimeter Shade Trees', 'Stepping-Stone Path', 'Open Tropical Lawn'],
      planHotspot: { xPct: 5, yPct: 12, wPct: 32, hPct: 62 },
    },
    {
      id: 'parking',
      name: 'Three-Car Parking Bay',
      shortName: 'Parking',
      category: 'utility',
      dimensionsLabel: "≈ 65'0\" × 12'10\"",
      dimensionsApproximate: true,
      areaSqFt: 834,
      areaSqM: 77.5,
      description:
        'Paved southern parking apron accommodating three side-by-side luxury vehicles with clean pedestrian access to the stepping-stone garden pathway.',
      polygon: [
        [-9.9, 6.77],
        [9.9, 6.77],
        [9.9, 10.67],
        [-9.9, 10.67],
      ],
      center: [0.0, 8.72],
      floorMaterial: 'concrete-floor',
      hasCeiling: false,
      cameraFocus: { position: [-11.5, 7.5, 16.5], target: [-1.0, 0.6, 8.5] },
      features: ['3 Full-Size Vehicle Bays', 'Paved Surface', 'Garden Access'],
      planHotspot: { xPct: 5, yPct: 78, wPct: 90, hPct: 18 },
    },
    {
      id: 'verandah',
      name: 'Verandah',
      shortName: 'Verandah',
      category: 'balcony',
      dimensionsLabel: "15'-6\" × 8'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 124,
      areaSqM: 11.5,
      description:
        'Upper-left shaded semi-outdoor verandah overlooking the landscaped lawn with lounge chairs, coffee table, and direct access into the dining area.',
      polygon: [
        [-2.58, -7.2],
        [-0.18, -7.2],
        [-0.18, -2.48],
        [-2.58, -2.48],
      ],
      center: [-1.38, -4.84],
      floorMaterial: 'deck-teak',
      hasCeiling: true,
      cameraFocus: { position: [-6.8, 4.6, -5.0], target: [-1.38, 0.85, -4.84] },
      features: ['Garden View', 'Outdoor Lounge Seating', 'Direct Dining Access'],
      planHotspot: { xPct: 38, yPct: 18, wPct: 12, hPct: 18 },
    },
    {
      id: 'dining',
      name: 'Dining Area',
      shortName: 'Dining',
      category: 'dining',
      dimensionsLabel: "7'-6\" × 11'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 83,
      areaSqM: 7.7,
      description:
        'Open dining space directly beside the verandah and kitchen with a six-seater rectangular table and pendant lighting.',
      polygon: [
        [-0.18, -7.2],
        [3.12, -7.2],
        [3.12, -3.85],
        [-0.18, -3.85],
      ],
      center: [1.47, -5.52],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [-0.8, 5.2, -1.8], target: [1.47, 0.9, -5.52] },
      features: ['6-Seater Dining Table', 'Verandah Connection', 'Pendant Light'],
      planHotspot: { xPct: 50, yPct: 18, wPct: 15, hPct: 14 },
    },
    {
      id: 'kitchen',
      name: 'Modular Kitchen',
      shortName: 'Kitchen',
      category: 'kitchen',
      dimensionsLabel: "9'-3\" × 11'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 102,
      areaSqM: 9.5,
      description:
        'Well-appointed modular kitchen with quartz countertops, chimney, cooktop, refrigerator, and direct access to the washyard and store room.',
      polygon: [
        [3.12, -7.2],
        [6.25, -7.2],
        [6.25, -3.85],
        [3.12, -3.85],
      ],
      center: [4.68, -5.52],
      floorMaterial: 'white-marble',
      hasCeiling: true,
      cameraFocus: { position: [2.2, 5.0, -2.0], target: [4.8, 0.9, -5.5] },
      features: ['Quartz Countertop', 'Cooktop & Chimney', 'Washyard & Store Access'],
      planHotspot: { xPct: 65, yPct: 18, wPct: 14, hPct: 14 },
    },
    {
      id: 'washyard',
      name: 'Washyard',
      shortName: 'Washyard',
      category: 'utility',
      dimensionsLabel: "6'-6\" × 9'-6\"",
      dimensionsApproximate: false,
      areaSqFt: 62,
      areaSqM: 5.7,
      description: 'Dedicated utility washyard east of the kitchen with washing machine and shelving.',
      polygon: [
        [6.25, -7.2],
        [8.5, -7.2],
        [8.5, -4.4],
        [6.25, -4.4],
      ],
      center: [7.38, -5.8],
      floorMaterial: 'concrete-floor',
      hasCeiling: true,
      cameraFocus: { position: [11.0, 5.5, -5.8], target: [7.38, 0.8, -5.8] },
      features: ['Washing Machine', 'Ventilated Utility', 'Kitchen Access'],
      planHotspot: { xPct: 79, yPct: 18, wPct: 10, hPct: 12 },
    },
    {
      id: 'store',
      name: 'Store Room',
      shortName: 'Store',
      category: 'utility',
      dimensionsLabel: "4'-0\" × 9'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 36,
      areaSqM: 3.3,
      description: 'Compact dry storage pantry room adjacent to the kitchen and washyard.',
      polygon: [
        [6.25, -4.4],
        [8.5, -4.4],
        [8.5, -2.8],
        [6.25, -2.8],
      ],
      center: [7.38, -3.6],
      floorMaterial: 'concrete-floor',
      hasCeiling: true,
      cameraFocus: { position: [4.2, 4.5, -3.6], target: [7.38, 0.85, -3.6] },
      features: ['Wall Shelving', 'Kitchen Pantry'],
      planHotspot: { xPct: 79, yPct: 30, wPct: 10, hPct: 7 },
    },
    {
      id: 'common-bath',
      name: 'Common Bathroom',
      shortName: 'C. Bath',
      category: 'bathrooms',
      dimensionsLabel: "4'-9\" × 7'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 33,
      areaSqM: 3.1,
      description: 'Compact guest powder bathroom conveniently located between the kitchen and living room.',
      polygon: [
        [3.12, -3.85],
        [5.25, -3.85],
        [5.25, -2.4],
        [3.12, -2.4],
      ],
      center: [4.18, -3.12],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [1.6, 4.6, -1.8], target: [4.18, 0.8, -3.12] },
      features: ['Compact Vanity', 'Ceramic Toilet', 'Guest Access'],
      planHotspot: { xPct: 65, yPct: 32, wPct: 10, hPct: 8 },
    },
    {
      id: 'living',
      name: 'Grand Living Room',
      shortName: 'Living Room',
      category: 'living',
      dimensionsLabel: "20'-4\" × 22'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 447,
      areaSqM: 41.6,
      description:
        'Expansive central luxury living room framing the twin entrance water bodies, staircase, backyard courtyard, and bedroom wing.',
      polygon: [
        [-0.18, -3.85],
        [6.25, -3.85],
        [6.25, 2.4],
        [-0.18, 2.4],
      ],
      center: [3.04, -0.72],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [-4.5, 5.8, 3.2], target: [3.2, 0.9, -0.6] },
      features: ['Twin Water Body Entry', 'Staircase Access', 'Backyard View', 'Designer Seating'],
      planHotspot: { xPct: 50, yPct: 32, wPct: 28, hPct: 24 },
    },
    {
      id: 'backyard',
      name: 'Backyard Deck',
      shortName: 'Backyard',
      category: 'balcony',
      dimensionsLabel: "18'-0\" × 10'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 180,
      areaSqM: 16.7,
      description:
        'East-side landscaped paved backyard courtyard beside the living room with timber decking, boundary planting, and outdoor seating.',
      polygon: [
        [6.25, -2.8],
        [9.4, -2.8],
        [9.4, 2.4],
        [6.25, 2.4],
      ],
      center: [7.82, -0.2],
      floorMaterial: 'deck-teak',
      hasCeiling: false,
      cameraFocus: { position: [13.5, 6.2, 1.5], target: [7.82, 0.6, -0.2] },
      features: ['Timber Deck Paving', 'Boundary Planting', 'Living Room Access'],
      planHotspot: { xPct: 80, yPct: 36, wPct: 14, hPct: 22 },
    },
    {
      id: 'master-bedroom',
      name: 'Master Bedroom',
      shortName: 'Master Bed',
      category: 'bedroom1',
      dimensionsLabel: "14'-0\" × 13'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 182,
      areaSqM: 16.9,
      description:
        'Luxury lower-left master suite with king bed, twin nightstands, wardrobe, curtains, and private en-suite Bathroom 2.',
      polygon: [
        [-2.58, 2.4],
        [1.42, 2.4],
        [1.42, 6.5],
        [-2.58, 6.5],
      ],
      center: [-0.58, 4.45],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [-4.2, 5.2, 8.2], target: [-0.58, 0.9, 4.45] },
      features: ['King Upholstered Bed', 'En-suite Bathroom 2', 'Oak Flooring'],
      planHotspot: { xPct: 38, yPct: 58, wPct: 18, hPct: 18 },
    },
    {
      id: 'bathroom2',
      name: 'Bathroom 2 (Master)',
      shortName: 'Bath 2',
      category: 'bathrooms',
      dimensionsLabel: "5'-3\" × 10'-6\"",
      dimensionsApproximate: false,
      areaSqFt: 55,
      areaSqM: 5.1,
      description: 'En-suite master bathroom fitted with vanity, toilet, and glass shower enclosure.',
      polygon: [
        [1.42, 2.4],
        [3.02, 2.4],
        [3.02, 6.5],
        [1.42, 6.5],
      ],
      center: [2.22, 4.45],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [2.22, 5.2, 1.0], target: [2.22, 0.85, 4.45] },
      features: ['Glass Shower', 'Vanity & Mirror', 'Ceramic Toilet'],
      planHotspot: { xPct: 56, yPct: 58, wPct: 7, hPct: 18 },
    },
    {
      id: 'bedroom2',
      name: 'Second Bedroom',
      shortName: 'Bedroom 2',
      category: 'bedroom2',
      dimensionsLabel: "14'-0\" × 11'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 154,
      areaSqM: 14.3,
      description:
        'Comfortable lower-right bedroom suite with queen bed, wardrobe, study console, and attached Bathroom 1.',
      polygon: [
        [3.02, 2.4],
        [6.42, 2.4],
        [6.42, 6.5],
        [3.02, 6.5],
      ],
      center: [4.72, 4.45],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [4.72, 5.2, 1.0], target: [4.72, 0.9, 4.45] },
      features: ['Queen Bed', 'En-suite Bathroom 1', 'Wardrobe'],
      planHotspot: { xPct: 63, yPct: 58, wPct: 16, hPct: 18 },
    },
    {
      id: 'bathroom1',
      name: 'Bathroom 1 (16\' × 5\')',
      shortName: 'Bath 1',
      category: 'bathrooms',
      dimensionsLabel: "16'-0\" × 5'-0\"",
      dimensionsApproximate: false,
      areaSqFt: 80,
      areaSqM: 7.4,
      description: 'Long rectangular en-suite bathroom serving Bedroom 2 with vanity, toilet, and spacious shower zone.',
      polygon: [
        [6.42, 2.4],
        [8.02, 2.4],
        [8.02, 6.5],
        [6.42, 6.5],
      ],
      center: [7.22, 4.45],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [10.5, 5.2, 4.45], target: [7.22, 0.85, 4.45] },
      features: ['Long Layout', 'Glass Shower', 'Vanity & WC'],
      planHotspot: { xPct: 79, yPct: 58, wPct: 7, hPct: 18 },
    },
  ],
  walls: [
    // --- LOW PERIMETER BOUNDARY WALLS ---
    { id: 'a24_bnd_n', start: [-9.9, -10.67], end: [9.9, -10.67], thickness: 0.2, height: 1.5, kind: 'parapet', openings: [] },
    { id: 'a24_bnd_w', start: [-9.9, -10.67], end: [-9.9, 10.67], thickness: 0.2, height: 1.5, kind: 'parapet', openings: [] },
    { id: 'a24_bnd_e', start: [9.9, -10.67], end: [9.9, 10.67], thickness: 0.2, height: 1.5, kind: 'parapet', openings: [] },
    { id: 'a24_bnd_s_l', start: [-9.9, 10.67], end: [-4.5, 10.67], thickness: 0.2, height: 1.2, kind: 'parapet', openings: [] },
    { id: 'a24_bnd_s_r', start: [6.0, 10.67], end: [9.9, 10.67], thickness: 0.2, height: 1.2, kind: 'parapet', openings: [] },

    // --- MAIN VILLA EXTERIOR WALLS ---
    {
      id: 'a24_w_north',
      start: [-0.18, -7.2],
      end: [6.25, -7.2],
      thickness: 0.22,
      kind: 'exterior',
      openings: [
        { id: 'a24_win_dining', type: 'window', offset: 0.9, width: 1.6, height: 1.7, sillHeight: 0.65, label: 'Dining Window' },
        // Centered cleanly over the open sink side of the north kitchen counter (no upper cabinet/hood behind it)
        { id: 'a24_win_kitchen', type: 'window', offset: 5.02, width: 1.05, height: 1.12, sillHeight: 1.12, label: 'Kitchen Sink Window' },
      ],
    },
    {
      id: 'a24_w_verandah_e',
      start: [-0.18, -7.2],
      end: [-0.18, -2.48],
      thickness: 0.16,
      kind: 'glass-partition',
      openings: [
        { id: 'a24_door_verandah', type: 'sliding-door', offset: 1.0, width: 2.2, height: 2.35, sillHeight: 0, label: 'Verandah Glass Slider' },
      ],
    },
    {
      id: 'a24_w_living_w',
      start: [-0.18, -2.48],
      end: [-0.18, 2.4],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        // Main Entrance Door dead-center between the two Water Bodies (z = -0.60 to +0.60)
        { id: 'a24_door_main', type: 'door', offset: 1.88, width: 1.2, height: 2.35, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Villa Main Entrance' },
      ],
    },
    {
      id: 'a24_w_living_e',
      start: [6.25, -3.85],
      end: [6.25, 2.4],
      thickness: 0.2,
      kind: 'glass-partition',
      openings: [
        { id: 'a24_door_backyard', type: 'sliding-door', offset: 1.8, width: 2.5, height: 2.35, sillHeight: 0, label: 'Backyard Sliding Door' },
      ],
    },
    // Washyard & Store enclosure
    { id: 'a24_w_wash_n', start: [6.25, -7.2], end: [8.5, -7.2], thickness: 0.16, kind: 'exterior', openings: [] },
    { id: 'a24_w_wash_e', start: [8.5, -7.2], end: [8.5, -2.8], thickness: 0.16, kind: 'exterior', openings: [] },
    { id: 'a24_w_store_s', start: [6.25, -2.8], end: [8.5, -2.8], thickness: 0.14, kind: 'interior', openings: [] },
    {
      id: 'a24_w_kitchen_e',
      start: [6.25, -7.2],
      end: [6.25, -3.85],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        // Clear of north-wall kitchen counter & fridge (opens cleanly into washyard)
        { id: 'a24_door_wash', type: 'door', offset: 2.35, width: 0.85, height: 2.15, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Washyard Door' },
      ],
    },
    // Common Bath (fully enclosed on all 4 sides)
    { id: 'a24_w_cbath_n', start: [3.12, -3.85], end: [6.25, -3.85], thickness: 0.12, kind: 'interior', openings: [] },
    { id: 'a24_w_cbath_s', start: [3.12, -2.4], end: [5.25, -2.4], thickness: 0.12, kind: 'interior', openings: [] },
    { id: 'a24_w_cbath_e', start: [5.25, -3.85], end: [5.25, -2.4], thickness: 0.12, kind: 'interior', openings: [] },
    {
      id: 'a24_w_cbath_w',
      start: [3.12, -3.85],
      end: [3.12, -2.4],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        { id: 'a24_door_cbath', type: 'door', offset: 0.3, width: 0.78, height: 2.1, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Common Bath Door' },
      ],
    },
    // Bedrooms Wing exterior
    {
      id: 'a24_w_master_w',
      start: [-2.58, 2.4],
      end: [-2.58, 6.5],
      thickness: 0.22,
      kind: 'exterior',
      openings: [
        { id: 'a24_win_master', type: 'window', offset: 1.15, width: 1.8, height: 1.7, sillHeight: 0.65, label: 'Master Bedroom Window' },
      ],
    },
    { id: 'a24_w_south_beds', start: [-2.58, 6.5], end: [8.02, 6.5], thickness: 0.22, kind: 'exterior', openings: [] },
    {
      id: 'a24_w_bath1_e',
      start: [8.02, 2.4],
      end: [8.02, 6.5],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'a24_win_bath1', type: 'window', offset: 1.5, width: 0.9, height: 0.95, sillHeight: 1.5, label: 'Bath 1 Vent Window' },
      ],
    },
    {
      id: 'a24_w_beds_north',
      start: [-2.58, 2.4],
      end: [8.02, 2.4],
      thickness: 0.16,
      kind: 'interior',
      openings: [
        { id: 'a24_door_master', type: 'door', offset: 2.8, width: 0.9, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Master Bedroom Door' },
        { id: 'a24_door_bed2', type: 'door', offset: 5.9, width: 0.9, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Bedroom 2 Door' },
      ],
    },
    // Interior Bedroom/Bath partitions
    {
      id: 'a24_w_master_bath2',
      start: [1.42, 2.4],
      end: [1.42, 6.5],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        { id: 'a24_door_bath2', type: 'door', offset: 0.4, width: 0.78, height: 2.1, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Bathroom 2 Door' },
      ],
    },
    { id: 'a24_w_bath2_bed2', start: [3.02, 2.4], end: [3.02, 6.5], thickness: 0.12, kind: 'interior', openings: [] },
    {
      id: 'a24_w_bed2_bath1',
      start: [6.42, 2.4],
      end: [6.42, 6.5],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        { id: 'a24_door_bath1', type: 'door', offset: 0.4, width: 0.78, height: 2.1, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Bathroom 1 Door' },
      ],
    },
  ],
  railings: [
    { id: 'a24_rail_verandah', start: [-2.58, -7.2], end: [-2.58, -2.48], height: 1.0 },
  ],
  planters: [
    { id: 'a24_planter_lawn_n', polygon: [[-9.6, -10.4], [5.8, -10.4], [5.8, -9.6], [-9.6, -9.6]] },
    { id: 'a24_planter_north_bldg', polygon: [[-0.2, -7.85], [6.2, -7.85], [6.2, -7.32], [-0.2, -7.32]] },
    { id: 'a24_planter_ver_west', polygon: [[-3.1, -7.2], [-2.68, -7.2], [-2.68, -2.48], [-3.1, -2.48]] },
    { id: 'a24_planter_backyard_e', polygon: [[8.8, -2.8], [9.65, -2.8], [9.65, 2.4], [8.8, 2.4]] },
  ],
  columns: [
    { id: 'a24_col_ver_nw', position: [-2.58, -7.2], width: 0.26, depth: 0.26 },
    { id: 'a24_col_ver_sw', position: [-2.58, -2.48], width: 0.26, depth: 0.26 },
  ],
  furniture: [
    // --- SIGNATURE TWIN WATER BODIES (completely outside Master Bedroom & Verandah!) ---
    { id: 'a24_water1', name: 'Water Body 1 (North)', type: 'water-body', roomId: 'lawn', position: [-1.38, 0, -1.55], rotationY: 0, dimensions: { width: 2.28, depth: 1.65, height: 0.18 }, interactive: true },
    { id: 'a24_water2', name: 'Water Body 2 (South)', type: 'water-body', roomId: 'lawn', position: [-1.38, 0, 1.5], rotationY: 0, dimensions: { width: 2.28, depth: 1.6, height: 0.18 }, interactive: true },

    // --- THREE-CAR PARKING (centered cleanly inside paved bay) ---
    { id: 'a24_car1', name: 'Luxury Sedan (Pearl White)', type: 'luxury-car', roomId: 'parking', position: [-6.1, 0, 8.65], rotationY: 0, color: '#e7e5e4', deletable: true },
    { id: 'a24_car2', name: 'Luxury Sedan (Graphite)', type: 'luxury-car', roomId: 'parking', position: [-1.3, 0, 8.65], rotationY: 0, color: '#3b4a5e', deletable: true },
    { id: 'a24_car3', name: 'Luxury Sedan (Champagne)', type: 'luxury-car', roomId: 'parking', position: [3.5, 0, 8.65], rotationY: 0, color: '#b5a38d', deletable: true },

    // --- STEPPING-STONE PATHWAY & PERIMETER SHADE TREES (matching A24.pdf exactly) ---
    { id: 'a24_path', name: 'Stepping-Stone Pathway', type: 'stepping-stone-path', roomId: 'lawn', position: [-3.55, 0, 3.6], rotationY: 0, collidable: false },
    { id: 'a24_tree_nw1', name: 'Shade Tree NW 1', type: 'garden-tree', roomId: 'lawn', position: [-8.5, 0, -9.3], rotationY: 0, dimensions: { width: 2.2, depth: 2.2, height: 4.8 } },
    { id: 'a24_tree_nw2', name: 'Shade Tree NW 2', type: 'garden-tree', roomId: 'lawn', position: [-3.7, 0, -9.2], rotationY: 1.2, dimensions: { width: 2.0, depth: 2.0, height: 4.3 } },
    { id: 'a24_tree_n3', name: 'Shade Tree North (Dining)', type: 'garden-tree', roomId: 'lawn', position: [1.8, 0, -9.3], rotationY: 0.4, dimensions: { width: 2.0, depth: 2.0, height: 4.2 } },
    { id: 'a24_tree_w_mid', name: 'West Lawn Tree Mid', type: 'garden-tree', roomId: 'lawn', position: [-8.3, 0, -4.1], rotationY: 2.1, dimensions: { width: 2.0, depth: 2.0, height: 4.4 } },
    { id: 'a24_tree_w_low', name: 'West Lawn Tree Lower', type: 'garden-tree', roomId: 'lawn', position: [-8.2, 0, 0.8], rotationY: 1.7, dimensions: { width: 1.8, depth: 1.8, height: 3.7 } },
    { id: 'a24_tree_sw1', name: 'Shade Tree SW', type: 'garden-tree', roomId: 'lawn', position: [-8.4, 0, 5.2], rotationY: 0.6, dimensions: { width: 2.2, depth: 2.2, height: 4.6 } },

    // --- VERANDAH (15'-6" × 8'-0") ---
    { id: 'a24_ver_c1', name: 'Verandah Lounge Chair 1', type: 'balcony-chair', roomId: 'verandah', position: [-1.4, 0, -6.0], rotationY: 0 },
    { id: 'a24_ver_t', name: 'Verandah Coffee Table', type: 'balcony-table', roomId: 'verandah', position: [-1.4, 0, -4.9], rotationY: 0 },
    { id: 'a24_ver_c2', name: 'Verandah Lounge Chair 2', type: 'balcony-chair', roomId: 'verandah', position: [-1.4, 0, -3.7], rotationY: Math.PI },

    // --- DINING AREA (7'-6" × 11'-0") ---
    { id: 'a24_din', name: '6-Seater Dining Table', type: 'six-seater-dining', roomId: 'dining', position: [1.45, 0, -5.5], rotationY: 0 },
    { id: 'a24_din_lamp', name: 'Dining Pendant Chandelier', type: 'pendant-light', roomId: 'dining', position: [1.45, 0, -5.5], rotationY: 0, collidable: false },

    // --- MODULAR KITCHEN (9'-3" × 11'-0") ---
    // Placed flush against North wall so the East wall washyard door is 100% unobstructed
    { id: 'a24_kit_counter', name: 'Kitchen Modular Run', type: 'kitchen-counter', roomId: 'kitchen', position: [4.55, 0, -6.74], rotationY: Math.PI / 2, scale: [1, 1, 0.85], interactive: true },
    { id: 'a24_kit_fridge', name: 'Refrigerator', type: 'refrigerator', roomId: 'kitchen', position: [5.72, 0, -5.85], rotationY: -Math.PI / 2, interactive: true },

    // --- WASHYARD & STORE ---
    { id: 'a24_wash_m', name: 'Washing Machine', type: 'washing-machine', roomId: 'washyard', position: [7.95, 0, -6.2], rotationY: -Math.PI / 2 },
    { id: 'a24_store_s', name: 'Store Shelving', type: 'store-shelving', roomId: 'store', position: [7.85, 0, -3.6], rotationY: -Math.PI / 2 },

    // --- COMMON BATH ---
    { id: 'a24_cbath_v', name: 'Common Bath Vanity', type: 'washbasin-vanity', roomId: 'common-bath', position: [4.18, 0, -3.55], rotationY: 0 },
    { id: 'a24_cbath_wc', name: 'Common Bath Toilet', type: 'toilet-bowl', roomId: 'common-bath', position: [4.85, 0, -2.95], rotationY: -Math.PI / 2 },

    // --- GRAND LIVING ROOM (20'-4" × 22'-0" — exact A24.pdf seating arrangement) ---
    // 3-seater sofa on East side facing West toward TV/entrance
    { id: 'a24_liv_sofa', name: '3-Seater Main Sofa', type: 'three-seater-sofa', roomId: 'living', position: [3.95, 0, -0.55], rotationY: -Math.PI / 2, dimensions: { width: 2.35, depth: 0.9, height: 0.84 } },
    // 2-seater sofa on North side facing South
    { id: 'a24_liv_sofa2', name: '2-Seater Side Sofa', type: 'two-seater-sofa', roomId: 'living', position: [2.25, 0, -1.78], rotationY: 0, dimensions: { width: 1.65, depth: 0.86, height: 0.84 } },
    { id: 'a24_liv_rug', name: 'Living Area Rug', type: 'area-rug', roomId: 'living', position: [2.45, 0.012, -0.45], rotationY: 0, dimensions: { width: 2.9, depth: 2.9, height: 0.018 }, collidable: false },
    { id: 'a24_liv_coffee', name: 'Nested Coffee Tables', type: 'coffee-table-pair', roomId: 'living', position: [2.45, 0, -0.5], rotationY: Math.PI / 2 },
    // Two single lounge chairs on South side facing North (clear of staircase & front door)
    { id: 'a24_liv_chair', name: 'Designer Accent Chair W', type: 'accent-chair', roomId: 'living', position: [1.85, 0, 1.05], rotationY: Math.PI },
    { id: 'a24_liv_chair2', name: 'Designer Accent Chair E', type: 'accent-chair', roomId: 'living', position: [3.15, 0, 1.05], rotationY: Math.PI * 0.9 },
    { id: 'a24_liv_tv', name: 'Feature Media Console', type: 'tv-unit', roomId: 'living', position: [0.35, 0, -0.85], rotationY: Math.PI / 2, dimensions: { width: 2.1, depth: 0.42, height: 0.54 }, interactive: true },
    { id: 'a24_liv_lamp', name: 'Living Floor Lamp', type: 'floor-lamp', roomId: 'living', position: [0.75, 0, -2.0], rotationY: 0, interactive: true },
    { id: 'a24_liv_fan', name: 'Living Ceiling Fan', type: 'ceiling-fan', roomId: 'living', position: [2.45, 0, -0.45], rotationY: 0, interactive: true, collidable: false },
    { id: 'a24_stairs', name: 'Feature U-Shaped Staircase', type: 'staircase', roomId: 'living', position: [5.15, 0, 2.02], rotationY: 0, dimensions: { width: 1.84, depth: 2.2, height: 2.3 } },

    // --- BACKYARD DECK (18'-0" × 10'-0") ---
    { id: 'a24_back_c1', name: 'Backyard Chair 1', type: 'balcony-chair', roomId: 'backyard', position: [7.5, 0, -1.3], rotationY: Math.PI / 2 },
    { id: 'a24_back_t', name: 'Backyard Table', type: 'balcony-table', roomId: 'backyard', position: [7.5, 0, -0.2], rotationY: 0 },
    { id: 'a24_back_c2', name: 'Backyard Chair 2', type: 'balcony-chair', roomId: 'backyard', position: [7.5, 0, 0.9], rotationY: Math.PI / 2 },

    // --- MASTER BEDROOM (14'-0" × 13'-0") ---
    { id: 'a24_mbed', name: 'Master King Bed', type: 'double-bed', roomId: 'master-bedroom', position: [-0.58, 0, 5.25], rotationY: Math.PI, dimensions: { width: 1.9, depth: 2.06, height: 1.1 } },
    { id: 'a24_mbed_s1', name: 'Master Nightstand W', type: 'bedside-table', roomId: 'master-bedroom', position: [-1.82, 0, 6.0], rotationY: Math.PI },
    { id: 'a24_mbed_s2', name: 'Master Nightstand E', type: 'bedside-table', roomId: 'master-bedroom', position: [0.68, 0, 6.0], rotationY: Math.PI },
    { id: 'a24_mbed_w', name: 'Master Wardrobe', type: 'wardrobe', roomId: 'master-bedroom', position: [-1.45, 0, 2.86], rotationY: 0, dimensions: { width: 1.95, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'a24_mbed_fan', name: 'Master Ceiling Fan', type: 'ceiling-fan', roomId: 'master-bedroom', position: [-0.58, 0, 4.45], rotationY: 0, interactive: true, collidable: false },

    // --- BATHROOM 2 (5'-3" × 10'-6") ---
    { id: 'a24_b2_v', name: 'Bath 2 Vanity', type: 'washbasin-vanity', roomId: 'bathroom2', position: [2.22, 0, 3.65], rotationY: -Math.PI / 2 },
    { id: 'a24_b2_wc', name: 'Bath 2 Toilet', type: 'toilet-bowl', roomId: 'bathroom2', position: [2.58, 0, 4.65], rotationY: -Math.PI / 2 },
    { id: 'a24_b2_sh', name: 'Bath 2 Shower', type: 'shower-enclosure', roomId: 'bathroom2', position: [2.22, 0, 5.9], rotationY: 0 },

    // --- SECOND BEDROOM (14'-0" × 11'-0") ---
    { id: 'a24_bed2', name: 'Bedroom 2 Queen Bed', type: 'double-bed', roomId: 'bedroom2', position: [4.72, 0, 5.25], rotationY: Math.PI, dimensions: { width: 1.8, depth: 2.02, height: 1.05 } },
    { id: 'a24_bed2_s1', name: 'Bed 2 Nightstand W', type: 'bedside-table', roomId: 'bedroom2', position: [3.55, 0, 6.0], rotationY: Math.PI },
    { id: 'a24_bed2_s2', name: 'Bed 2 Nightstand E', type: 'bedside-table', roomId: 'bedroom2', position: [5.9, 0, 6.0], rotationY: Math.PI },
    // Positioned cleanly East of Bedroom 2 doorway (x=3.32..4.22) so door opens freely
    { id: 'a24_bed2_w', name: 'Bedroom 2 Wardrobe', type: 'wardrobe', roomId: 'bedroom2', position: [5.38, 0, 2.86], rotationY: 0, dimensions: { width: 1.65, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'a24_bed2_fan', name: 'Bedroom 2 Ceiling Fan', type: 'ceiling-fan', roomId: 'bedroom2', position: [4.72, 0, 4.45], rotationY: 0, interactive: true, collidable: false },

    // --- BATHROOM 1 (16'-0" × 5'-0") ---
    { id: 'a24_b1_v', name: 'Bath 1 Vanity', type: 'washbasin-vanity', roomId: 'bathroom1', position: [7.22, 0, 3.6], rotationY: -Math.PI / 2 },
    { id: 'a24_b1_wc', name: 'Bath 1 Toilet', type: 'toilet-bowl', roomId: 'bathroom1', position: [7.55, 0, 4.7], rotationY: -Math.PI / 2 },
    { id: 'a24_b1_sh', name: 'Bath 1 Shower', type: 'shower-enclosure', roomId: 'bathroom1', position: [7.22, 0, 5.95], rotationY: 0 },
  ],
  defaultCamera: {
    position: [-16.5, 16.5, 22.5],
    target: [0.2, 0.5, 0.5],
  },
  walkthroughSpawn: {
    position: [-3.55, 1.65, 5.6],
    yaw: 0.15,
  },
  cinematicTour: [
    {
      roomId: 'lawn',
      title: 'A24 Luxury Villa',
      subtitle: 'Complete estate aerial view — Devdhara Technologies',
      position: [-16.5, 15.0, 21.0],
      target: [0.5, 0.6, 0.5],
      durationSec: 5.5,
    },
    {
      roomId: 'parking',
      title: 'Three-Car Parking',
      subtitle: 'Paved southern driveway for three vehicles',
      position: [-8.5, 4.2, 14.5],
      target: [-1.0, 0.8, 8.7],
      durationSec: 4.5,
    },
    {
      roomId: 'lawn',
      title: 'Twin Water Bodies',
      subtitle: 'Signature reflective courtyard flanking the main entrance',
      position: [-5.8, 3.2, 1.2],
      target: [-1.2, 0.5, 0.7],
      durationSec: 5.0,
    },
    {
      roomId: 'living',
      title: 'Grand Living Room',
      subtitle: "20'-4\" × 22'-0\" central living hall & feature staircase",
      position: [-0.2, 1.8, 1.2],
      target: [3.2, 1.1, -0.8],
      durationSec: 5.0,
    },
    {
      roomId: 'dining',
      title: 'Dining & Verandah',
      subtitle: 'Six-seater dining connected directly to the shaded verandah',
      position: [1.0, 1.8, -3.2],
      target: [-0.5, 1.0, -5.5],
      durationSec: 4.5,
    },
    {
      roomId: 'kitchen',
      title: 'Modular Kitchen',
      subtitle: "9'-3\" × 11'-0\" quartz kitchen with washyard & store access",
      position: [3.4, 1.75, -3.8],
      target: [5.2, 1.0, -5.8],
      durationSec: 4.5,
    },
    {
      roomId: 'master-bedroom',
      title: 'Master Bedroom',
      subtitle: "14'-0\" × 13'-0\" suite with en-suite Bathroom 2",
      position: [-0.6, 1.75, 2.9],
      target: [-0.6, 1.0, 5.2],
      durationSec: 4.5,
    },
    {
      roomId: 'backyard',
      title: 'Backyard Deck',
      subtitle: "18'-0\" × 10'-0\" timber-paved courtyard beside the living room",
      position: [12.5, 4.8, 1.2],
      target: [7.5, 0.7, -0.2],
      durationSec: 4.5,
    },
  ],
  defaultCustomization: {
    ...createDefaultCustomization(),
    themeId: 'modern-luxury',
    wallMaterial: 'warm-beige',
    wallColor: '#f4efe6',
    globalLivingFloor: 'italian-marble',
    globalBedroomFloor: 'natural-oak',
    bathroomTileFloor: 'ceramic-tiles',
    sofaColor: '#c9bfb0',
    sofaMaterial: 'fabric',
    bedUpholsteryColor: '#7c8b83',
    cabinetColor: '#dfd7ca',
    countertopMaterial: 'white-quartz',
    doorFinishColor: '#6f4e37',
    windowFrameColor: '#27272a',
    curtainColor: '#e8e2d7',
    carpetColor: '#a39686',
  },
};
