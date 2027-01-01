import { PropertyConfig } from '../../types/property';
import { createDefaultCustomization } from '../materials';
import floorPlan3BhkImg from '../../assets/floor-plan-3bhk.jpg';

/**
 * Devdhara 3BHK Residence — Modern Luxury Open-Plan Apartment
 * Developed by Devdhara Technologies (https://devdhar.in | +91 6354236105)
 *
 * Orientation matches attached reference floor plan (North = -Z, South = +Z, West = -X, East = +X):
 * - Top-Left: Balcony | Middle-Left: Living Room | Top-Center: Dining Area
 * - Center: Open Modular Kitchen with Island & 3 Bar Stools
 * - Top-Right: Primary Bedroom | Middle-Right: Primary Bath (Dual Washbasins + Shower)
 * - Bottom-Left: Bedroom 2 | Bottom-Center: Main Entry & Hall Bath (Bathtub)
 * - Bottom-Right: Bedroom 3 | Utility / Storage Niches
 *
 * Note: Reference dimension labels are stylized/ambiguous and are not treated as verified
 * construction measurements. Proportional internal meter geometry is used.
 */
export const DEVDHARA_3BHK_PROPERTY: PropertyConfig = {
  id: 'devdhara-3bhk',
  name: 'Devdhara 3BHK Residence',
  blockLabel: 'Devdhara 3BHK',
  tagline: 'Open-plan luxury 3BHK with central kitchen island, dual-basin suite bath & balcony',
  bedrooms: 3,
  bathrooms: 2,
  balconies: 1,
  approximateAreaSqFt: 1400,
  approximateAreaSqM: 130,
  dimensionsNote:
    'Proportional visualization model traced from the attached 2D floor plan (11.4m × 11.4m est.). Stylized reference annotations are not verified construction dimensions.',
  referenceImage: floorPlan3BhkImg,
  unit: 'meters',
  wallHeight: 2.9,
  slabThickness: 0.22,
  boundary: [
    [-5.7, -5.7],
    [5.7, -5.7],
    [5.7, 5.7],
    [-5.7, 5.7],
  ],
  rooms: [
    {
      id: 'balcony',
      name: 'Balcony',
      shortName: 'Balcony',
      category: 'balcony',
      dimensionsLabel: "≈ 13'5\" × 5'11\"",
      dimensionsApproximate: true,
      areaSqFt: 80,
      areaSqM: 7.4,
      description:
        'Upper-left covered outdoor balcony with teak decking, glass railing, seating, planters, and direct access from the dining area.',
      polygon: [
        [-5.7, -5.7],
        [-1.6, -5.7],
        [-1.6, -3.9],
        [-5.7, -3.9],
      ],
      center: [-3.65, -4.8],
      floorMaterial: 'deck-teak',
      hasCeiling: false,
      cameraFocus: { position: [-6.8, 4.2, -7.8], target: [-3.65, 0.8, -4.8] },
      features: ['Direct Dining Access', 'Glass Railing', 'Outdoor Seating', 'Planter Border'],
      planHotspot: { xPct: 12, yPct: 11, wPct: 28, hPct: 13 },
    },
    {
      id: 'living',
      name: 'Living Room',
      shortName: 'Living Room',
      category: 'living',
      dimensionsLabel: "≈ 13'5\" × 18'8\"",
      dimensionsApproximate: true,
      areaSqFt: 251,
      areaSqM: 23.4,
      description:
        'Spacious open-plan living room featuring a 2-seater sofa along the north side, 3-seater sofa facing the west media wall, area rug, coffee table, and side console.',
      polygon: [
        [-5.7, -3.9],
        [-1.6, -3.9],
        [-1.6, 1.8],
        [-5.7, 1.8],
      ],
      center: [-3.65, -1.05],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [-2.2, 4.4, 3.6], target: [-4.0, 0.85, -1.1] },
      features: ['2-Seater + 3-Seater Sofas', 'West TV Media Wall', 'Open to Kitchen & Dining', 'Balcony View Window'],
      planHotspot: { xPct: 12, yPct: 26, wPct: 28, hPct: 37 },
    },
    {
      id: 'dining',
      name: 'Dining Area',
      shortName: 'Dining',
      category: 'dining',
      dimensionsLabel: "≈ 11'10\" × 12'2\"",
      dimensionsApproximate: true,
      areaSqFt: 143,
      areaSqM: 13.3,
      description:
        'Upper-center dining area anchored by a rectangular 6-seater dining table with pendant lighting, north windows, and direct balcony door access.',
      polygon: [
        [-1.6, -5.7],
        [2.0, -5.7],
        [2.0, -2.0],
        [-1.6, -2.0],
      ],
      center: [0.2, -3.85],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [-1.4, 4.5, -0.8], target: [0.2, 0.85, -3.85] },
      features: ['6-Seater Rectangular Table', 'Balcony Access Door', 'North Daylight Windows', 'Pendant Light'],
      planHotspot: { xPct: 41, yPct: 12, wPct: 23, hPct: 24 },
    },
    {
      id: 'kitchen',
      name: 'Open Modular Kitchen',
      shortName: 'Kitchen',
      category: 'kitchen',
      dimensionsLabel: "≈ 11'10\" × 12'6\"",
      dimensionsApproximate: true,
      areaSqFt: 147,
      areaSqM: 13.7,
      description:
        'Central open-plan modular kitchen with straight east countertop run, cooktop, hood, refrigerator, and a central island with integrated sink and three bar stools.',
      polygon: [
        [-1.6, -2.0],
        [2.0, -2.0],
        [2.0, 1.8],
        [-1.6, 1.8],
      ],
      center: [0.2, -0.1],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [-2.4, 4.3, 2.8], target: [0.35, 0.85, -0.2] },
      features: ['Central Kitchen Island', '3 Bar Stools', 'Integrated Island Sink', 'White Quartz Countertop'],
      planHotspot: { xPct: 42, yPct: 37, wPct: 22, hPct: 24 },
    },
    {
      id: 'primary-bedroom',
      name: 'Primary Bedroom',
      shortName: 'Primary Bed',
      category: 'bedroom1',
      dimensionsLabel: "≈ 12'2\" × 17'1\"",
      dimensionsApproximate: true,
      areaSqFt: 207,
      areaSqM: 19.2,
      description:
        'Upper-right primary suite with east-wall king bed headboard, twin nightstands, north dual built-in wardrobes, dressing console, north window, and private bath entry.',
      polygon: [
        [2.0, -5.7],
        [5.7, -5.7],
        [5.7, -0.5],
        [2.0, -0.5],
      ],
      center: [3.85, -3.1],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [1.6, 4.8, 0.2], target: [4.1, 0.9, -3.2] },
      features: ['East-Wall King Bed', 'Dual North Wardrobes', 'Dressing Console', 'En-suite Primary Bath'],
      planHotspot: { xPct: 64, yPct: 12, wPct: 25, hPct: 33 },
    },
    {
      id: 'primary-bath',
      name: 'Primary Bathroom',
      shortName: 'Primary Bath',
      category: 'bathrooms',
      dimensionsLabel: "≈ 8'6\" × 9'6\"",
      dimensionsApproximate: true,
      areaSqFt: 81,
      areaSqM: 7.5,
      description:
        'Middle-right en-suite bathroom featuring two separate washbasins on opposite sides, ceramic toilet along the east wall, and a glass shower enclosure.',
      polygon: [
        [3.1, -0.5],
        [5.7, -0.5],
        [5.7, 2.4],
        [3.1, 2.4],
      ],
      center: [4.4, 0.95],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [2.2, 4.6, 3.6], target: [4.4, 0.85, 0.95] },
      features: ['Dual Separate Washbasins', 'Glass Shower Enclosure', 'East-Wall WC', 'Anti-Slip Tiles'],
      planHotspot: { xPct: 72, yPct: 45, wPct: 17, hPct: 19 },
    },
    {
      id: 'bedroom2',
      name: 'Bedroom 2 (Front-Left)',
      shortName: 'Bedroom 2',
      category: 'bedroom2',
      dimensionsLabel: "≈ 13'5\" × 12'10\"",
      dimensionsApproximate: true,
      areaSqFt: 172,
      areaSqM: 16.0,
      description:
        'Bottom-left bedroom with south-wall double bed, twin nightstands, north-west built-in wardrobe, west window, and clear entry near the north-east corner.',
      polygon: [
        [-5.7, 1.8],
        [-1.6, 1.8],
        [-1.6, 5.7],
        [-5.7, 5.7],
      ],
      center: [-3.65, 3.75],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [-2.0, 4.8, 1.6], target: [-3.8, 0.85, 3.9] },
      features: ['South-Wall Double Bed', 'Built-in Wardrobe', 'West Window', 'Warm Oak Flooring'],
      planHotspot: { xPct: 12, yPct: 65, wPct: 28, hPct: 24 },
    },
    {
      id: 'bedroom3',
      name: 'Bedroom 3 (Front-Right)',
      shortName: 'Bedroom 3',
      category: 'bedroom3',
      dimensionsLabel: "≈ 12'2\" × 10'10\"",
      dimensionsApproximate: true,
      areaSqFt: 132,
      areaSqM: 12.2,
      description:
        'Bottom-right bedroom with east-wall double bed, twin nightstands, west-wall built-in wardrobe facing cleanly into the room, south window, and central hallway entry.',
      polygon: [
        [2.0, 2.4],
        [5.7, 2.4],
        [5.7, 5.7],
        [2.0, 5.7],
      ],
      center: [3.85, 4.05],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [1.6, 4.6, 1.4], target: [3.95, 0.85, 4.05] },
      features: ['East-Wall Double Bed', 'West-Wall Wardrobe', 'South Daylight Window', 'Hallway Entry'],
      planHotspot: { xPct: 64, yPct: 65, wPct: 25, hPct: 24 },
    },
    {
      id: 'hall-bath',
      name: 'Hall Bathroom',
      shortName: 'Hall Bath',
      category: 'bathrooms',
      dimensionsLabel: "≈ 5'11\" × 9'2\"",
      dimensionsApproximate: true,
      areaSqFt: 54,
      areaSqM: 5.0,
      description:
        'Bottom-center common bathroom featuring a full bathtub along the south wall, north-west washbasin vanity, and north-east toilet.',
      polygon: [
        [0.0, 2.9],
        [1.8, 2.9],
        [1.8, 5.7],
        [0.0, 5.7],
      ],
      center: [0.9, 4.3],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [-1.0, 4.5, 1.8], target: [0.9, 0.8, 4.4] },
      features: ['Full Alcove Bathtub', 'Washbasin Vanity', 'Ceramic Toilet', 'Hallway Access'],
      planHotspot: { xPct: 48, yPct: 68, wPct: 12, hPct: 20 },
    },
    {
      id: 'entrance',
      name: 'Entrance & Hallway',
      shortName: 'Entrance',
      category: 'utility',
      dimensionsLabel: "≈ 5'3\" × 12'10\"",
      dimensionsApproximate: true,
      areaSqFt: 67,
      areaSqM: 6.2,
      description:
        'Main residential entrance opening inward from the south into a welcoming foyer connected directly to the living room, kitchen, bedrooms, and hall bathroom.',
      polygon: [
        [-1.6, 1.8],
        [0.0, 1.8],
        [0.0, 5.7],
        [-1.6, 5.7],
      ],
      center: [-0.8, 3.75],
      floorMaterial: 'terrazzo',
      hasCeiling: true,
      cameraFocus: { position: [-0.8, 4.2, 7.6], target: [-0.8, 1.0, 3.2] },
      features: ['Main Entry Door', 'Entrance Mat', 'Central Circulation', 'Terrazzo Flooring'],
      planHotspot: { xPct: 40, yPct: 65, wPct: 8, hPct: 23 },
    },
    {
      id: 'utility-hall',
      name: 'Laundry & Linen Closet',
      shortName: 'Utility',
      category: 'utility',
      dimensionsLabel: "≈ 5'11\" × 3'7\"",
      dimensionsApproximate: true,
      areaSqFt: 21,
      areaSqM: 2.0,
      description:
        'Compact central utility alcove adjacent to the hall bathroom for laundry appliance and linen storage.',
      polygon: [
        [0.0, 1.8],
        [1.8, 1.8],
        [1.8, 2.9],
        [0.0, 2.9],
      ],
      center: [0.9, 2.35],
      floorMaterial: 'concrete-floor',
      hasCeiling: true,
      cameraFocus: { position: [-1.0, 4.0, 0.8], target: [0.9, 0.8, 2.35] },
      features: ['Laundry Appliance', 'Hallway Access'],
      planHotspot: { xPct: 51, yPct: 63, wPct: 9, hPct: 7 },
    },
  ],
  walls: [
    // --- OUTER EXTERIOR ENVELOPE ---
    // Balcony North & West parapet/exterior edge handled by railings; Living/Dining North wall
    {
      id: 'd3_w_north_dining',
      start: [-1.6, -5.7],
      end: [2.0, -5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'd3_win_dining1', type: 'window', offset: 0.55, width: 1.05, height: 1.6, sillHeight: 0.7, label: 'Dining Window West' },
        { id: 'd3_win_dining2', type: 'window', offset: 2.05, width: 1.05, height: 1.6, sillHeight: 0.7, label: 'Dining Window East' },
      ],
    },
    {
      id: 'd3_w_north_primary',
      start: [2.0, -5.7],
      end: [5.7, -5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'd3_win_primary', type: 'window', offset: 1.1, width: 1.55, height: 1.65, sillHeight: 0.7, label: 'Primary Bedroom North Window' },
      ],
    },
    // East Exterior Wall (Primary Bed + Primary Bath + Bed 3)
    {
      id: 'd3_w_east_primary',
      start: [5.7, -5.7],
      end: [5.7, -0.5],
      thickness: 0.2,
      kind: 'exterior',
      openings: [],
    },
    {
      id: 'd3_w_east_pbath',
      start: [5.7, -0.5],
      end: [5.7, 2.4],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'd3_win_pbath', type: 'window', offset: 0.95, width: 0.75, height: 0.95, sillHeight: 1.5, label: 'Primary Bath Vent Window' },
      ],
    },
    {
      id: 'd3_w_east_bed3',
      start: [5.7, 2.4],
      end: [5.7, 5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [],
    },
    // South Exterior Wall (Bed 2 + Main Entry + Hall Bath + Bed 3)
    {
      id: 'd3_w_south_bed2',
      start: [-5.7, 5.7],
      end: [-1.6, 5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [],
    },
    {
      id: 'd3_w_south_entry',
      start: [-1.6, 5.7],
      end: [0.0, 5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        // Main entrance door swings North (inward) into entry hallway
        { id: 'd3_door_main', type: 'door', offset: 0.28, width: 1.0, height: 2.2, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Main Entrance Door' },
      ],
    },
    {
      id: 'd3_w_south_hbath',
      start: [0.0, 5.7],
      end: [2.0, 5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'd3_win_hbath', type: 'window', offset: 0.55, width: 0.72, height: 0.9, sillHeight: 1.55, label: 'Hall Bath Vent Window' },
      ],
    },
    {
      id: 'd3_w_south_bed3',
      start: [2.0, 5.7],
      end: [5.7, 5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'd3_win_bed3', type: 'window', offset: 1.1, width: 1.55, height: 1.65, sillHeight: 0.7, label: 'Bedroom 3 South Window' },
      ],
    },
    // West Exterior Wall (Living + Bed 2)
    {
      id: 'd3_w_west_living',
      start: [-5.7, -3.9],
      end: [-5.7, 1.8],
      thickness: 0.2,
      kind: 'exterior',
      openings: [],
    },
    {
      id: 'd3_w_west_bed2',
      start: [-5.7, 1.8],
      end: [-5.7, 5.7],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'd3_win_bed2', type: 'window', offset: 1.05, width: 1.65, height: 1.65, sillHeight: 0.7, label: 'Bedroom 2 West Window' },
      ],
    },

    // --- BALCONY PARTITION ---
    {
      id: 'd3_w_balcony_south',
      start: [-5.7, -3.9],
      end: [-1.6, -3.9],
      thickness: 0.16,
      kind: 'exterior',
      openings: [
        { id: 'd3_win_living_balcony', type: 'window', offset: 0.85, width: 2.35, height: 1.9, sillHeight: 0.55, label: 'Living Balcony Window' },
      ],
    },
    {
      id: 'd3_w_balcony_east',
      start: [-1.6, -5.7],
      end: [-1.6, -3.9],
      thickness: 0.16,
      kind: 'glass-partition',
      openings: [
        // Balcony door opens from Dining into Balcony
        { id: 'd3_door_balcony', type: 'door', offset: 0.42, width: 0.92, height: 2.2, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Balcony Access Door' },
      ],
    },

    // --- PRIMARY SUITE & PRIMARY BATH INTERIOR WALLS ---
    {
      id: 'd3_w_dining_primary',
      start: [2.0, -5.7],
      end: [2.0, 1.05],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        // Solid wall running continuously behind the entire kitchen counter & refrigerator
      ],
    },
    {
      id: 'd3_w_primary_south',
      start: [2.0, -0.5],
      end: [5.7, -0.5],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        // Primary Bedroom door on west end (opens from vestibule), Primary Bath door on east side (opens into bath)
        { id: 'd3_door_primary', type: 'door', offset: 0.12, width: 0.86, height: 2.15, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Primary Bedroom Door' },
        { id: 'd3_door_pbath', type: 'door', offset: 1.95, width: 0.8, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'end', label: 'Primary Bath Door' },
      ],
    },
    {
      id: 'd3_w_pbath_west',
      start: [3.1, -0.5],
      end: [3.1, 2.4],
      thickness: 0.12,
      kind: 'interior',
      openings: [],
    },
    {
      id: 'd3_w_pbath_south',
      start: [3.1, 2.4],
      end: [5.7, 2.4],
      thickness: 0.14,
      kind: 'interior',
      openings: [],
    },
    {
      id: 'd3_w_bed3_north',
      start: [2.0, 2.4],
      end: [3.1, 2.4],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        // Clean hallway vestibule entry straight into Bedroom 3 (no wall bisecting door)
        { id: 'd3_door_bed3', type: 'door', offset: 0.12, width: 0.86, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Bedroom 3 Door' },
      ],
    },

    // --- BEDROOM 2 (BOTTOM-LEFT) INTERIOR WALLS ---
    {
      id: 'd3_w_bed2_north',
      start: [-5.7, 1.8],
      end: [-1.6, 1.8],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        // Door near North-East corner into Bedroom 2 from Entry Hallway
        { id: 'd3_door_bed2', type: 'door', offset: 3.05, width: 0.88, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'end', label: 'Bedroom 2 Door' },
      ],
    },
    {
      id: 'd3_w_bed2_east',
      start: [-1.6, 1.8],
      end: [-1.6, 5.7],
      thickness: 0.14,
      kind: 'interior',
      openings: [],
    },

    // --- HALL BATH, UTILITY & BEDROOM 3 INTERIOR WALLS ---
    {
      id: 'd3_w_utility_west',
      start: [0.0, 2.05],
      end: [0.0, 3.05],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        { id: 'd3_door_utility', type: 'door', offset: 0.14, width: 0.72, height: 2.1, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Utility Closet Door' },
      ],
    },
    {
      id: 'd3_w_utility_north',
      start: [0.0, 2.05],
      end: [2.0, 2.05],
      thickness: 0.12,
      kind: 'interior',
      openings: [],
    },
    {
      id: 'd3_w_hbath_north',
      start: [0.0, 3.05],
      end: [2.0, 3.05],
      thickness: 0.12,
      kind: 'interior',
      openings: [],
    },
    {
      id: 'd3_w_hbath_west',
      start: [0.0, 3.05],
      end: [0.0, 5.7],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        { id: 'd3_door_hbath', type: 'door', offset: 0.65, width: 0.78, height: 2.1, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Hall Bath Door' },
      ],
    },
    {
      id: 'd3_w_bed3_west',
      start: [2.0, 2.05],
      end: [2.0, 5.7],
      thickness: 0.14,
      kind: 'interior',
      openings: [],
    },
  ],
  railings: [
    { id: 'd3_rail_balcony_n', start: [-5.7, -5.7], end: [-1.6, -5.7], height: 1.08 },
    { id: 'd3_rail_balcony_w', start: [-5.7, -5.7], end: [-5.7, -3.9], height: 1.08 },
  ],
  planters: [
    {
      id: 'd3_planter_balcony',
      polygon: [[-5.7, -6.15], [-1.6, -6.15], [-1.6, -5.7], [-5.7, -5.7]],
    },
  ],
  columns: [
    { id: 'd3_col_nw', position: [-5.7, -5.7], width: 0.26, depth: 0.26, height: 1.12 },
    { id: 'd3_col_ne', position: [5.7, -5.7], width: 0.26, depth: 0.26 },
    { id: 'd3_col_sw', position: [-5.7, 5.7], width: 0.26, depth: 0.26 },
    { id: 'd3_col_se', position: [5.7, 5.7], width: 0.26, depth: 0.26 },
  ],
  furniture: [
    // --- BALCONY (Top-Left) ---
    { id: 'd3_bal_c1', name: 'Balcony Lounge Chair W', type: 'balcony-chair', roomId: 'balcony', position: [-4.9, 0, -4.8], rotationY: Math.PI / 2, duplicable: true, deletable: true },
    { id: 'd3_bal_t', name: 'Balcony Side Table', type: 'balcony-table', roomId: 'balcony', position: [-4.2, 0, -4.8], rotationY: 0, duplicable: true, deletable: true },
    { id: 'd3_bal_c2', name: 'Balcony Lounge Chair E', type: 'balcony-chair', roomId: 'balcony', position: [-3.5, 0, -4.8], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'd3_bal_plant', name: 'Balcony Corner Plant', type: 'potted-plant', roomId: 'balcony', position: [-5.3, 0, -5.3], rotationY: 0, duplicable: true, deletable: true },

    // --- LIVING ROOM (Middle-Left) ---
    // Two-seater sofa along North wall facing South
    { id: 'd3_liv_sofa2', name: '2-Seater Accent Sofa', type: 'two-seater-sofa', roomId: 'living', position: [-3.85, 0, -3.1], rotationY: 0, dimensions: { width: 1.65, depth: 0.86, height: 0.84 } },
    // Three-seater sofa along East side facing West/TV
    { id: 'd3_liv_sofa3', name: '3-Seater Lounge Sofa', type: 'three-seater-sofa', roomId: 'living', position: [-2.25, 0, -1.0], rotationY: -Math.PI / 2, dimensions: { width: 2.28, depth: 0.9, height: 0.84 } },
    { id: 'd3_liv_rug', name: 'Living Room Area Rug', type: 'area-rug', roomId: 'living', position: [-3.85, 0.012, -1.15], rotationY: 0, dimensions: { width: 2.65, depth: 3.1, height: 0.016 }, collidable: false },
    { id: 'd3_liv_coffee', name: 'Central Coffee Table', type: 'coffee-table-pair', roomId: 'living', position: [-3.75, 0, -1.05], rotationY: Math.PI / 2, duplicable: true, deletable: true },
    { id: 'd3_liv_tv', name: 'West Media Wall & OLED TV', type: 'tv-unit', roomId: 'living', position: [-5.36, 0, -1.05], rotationY: Math.PI / 2, dimensions: { width: 2.05, depth: 0.4, height: 0.52 }, interactive: true },
    { id: 'd3_liv_console', name: 'South Living Console', type: 'console-table', roomId: 'living', position: [-3.75, 0, 1.48], rotationY: Math.PI, dimensions: { width: 1.75, depth: 0.36, height: 0.78 } },
    { id: 'd3_liv_lamp', name: 'Living Floor Lamp', type: 'floor-lamp', roomId: 'living', position: [-2.3, 0, -3.15], rotationY: 0, duplicable: true, deletable: true, interactive: true },
    { id: 'd3_liv_plant', name: 'Living Indoor Plant', type: 'potted-plant', roomId: 'living', position: [-5.2, 0, 1.25], rotationY: 0, duplicable: true, deletable: true },
    { id: 'd3_liv_fan', name: 'Living Ceiling Fan', type: 'ceiling-fan', roomId: 'living', position: [-3.7, 0, -1.1], rotationY: 0, interactive: true, collidable: false },
    { id: 'd3_liv_art', name: 'Living Framed Artwork', type: 'wall-art', roomId: 'living', position: [-5.58, 0, -2.55], rotationY: Math.PI / 2, dimensions: { width: 0.9, depth: 0.05, height: 0.65 }, collidable: false },

    // --- DINING AREA (Top-Center) ---
    { id: 'd3_din_set', name: '6-Seater Dining Table', type: 'six-seater-dining', roomId: 'dining', position: [0.25, 0, -3.85], rotationY: 0 },
    { id: 'd3_din_pendant', name: 'Dining Pendant Chandelier', type: 'pendant-light', roomId: 'dining', position: [0.25, 0, -3.85], rotationY: 0, collidable: false },

    // --- OPEN MODULAR KITCHEN WITH ISLAND (Center) ---
    // Straight counter flush against the solid East wall (x=2.0, inner face=1.93)
    { id: 'd3_kit_counter', name: 'Modular Kitchen Run', type: 'kitchen-counter', roomId: 'kitchen', position: [1.61, 0, -0.82], rotationY: 0, scale: [1, 1, 0.78], interactive: true },
    // Refrigerator flush against the solid East wall right beside counter (leaving wide 1.0m hallway opening at z=1.05..2.05)
    { id: 'd3_kit_fridge', name: 'Side-by-Side Refrigerator', type: 'refrigerator', roomId: 'kitchen', position: [1.58, 0, 0.65], rotationY: Math.PI / 2, interactive: true },
    // Central Rectangular Island with Sink & 3 Bar Stools on Left (-X) side
    { id: 'd3_kit_island', name: 'Kitchen Island & 3 Bar Stools', type: 'kitchen-island', roomId: 'kitchen', position: [-0.12, 0, -0.58], rotationY: 0, dimensions: { width: 0.92, depth: 2.05, height: 0.9 } },

    // --- PRIMARY BEDROOM (Top-Right) ---
    // Headboard against East exterior wall facing West
    { id: 'd3_pbed', name: 'Primary King Bed', type: 'double-bed', roomId: 'primary-bedroom', position: [4.56, 0, -3.05], rotationY: -Math.PI / 2, dimensions: { width: 1.9, depth: 2.08, height: 1.1 } },
    { id: 'd3_pbed_s1', name: 'Primary Nightstand N', type: 'bedside-table', roomId: 'primary-bedroom', position: [5.32, 0, -4.28], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'd3_pbed_s2', name: 'Primary Nightstand S', type: 'bedside-table', roomId: 'primary-bedroom', position: [5.32, 0, -1.82], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'd3_pbed_wardrobe', name: 'Primary North Wardrobe', type: 'wardrobe', roomId: 'primary-bedroom', position: [4.65, 0, -5.32], rotationY: 0, dimensions: { width: 1.65, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'd3_pbed_dressing', name: 'Primary West Console', type: 'dressing-table', roomId: 'primary-bedroom', position: [2.42, 0, -3.05], rotationY: Math.PI / 2, dimensions: { width: 0.95, depth: 0.42, height: 1.75 } },
    { id: 'd3_pbed_curtains', name: 'Primary North Curtains', type: 'curtains', roomId: 'primary-bedroom', position: [3.85, 0, -5.52], rotationY: 0, dimensions: { width: 2.0, depth: 0.14, height: 2.5 }, interactive: true },
    { id: 'd3_pbed_fan', name: 'Primary Ceiling Fan', type: 'ceiling-fan', roomId: 'primary-bedroom', position: [3.85, 0, -3.05], rotationY: 0, interactive: true, collidable: false },
    { id: 'd3_pbed_ac', name: 'Primary Split AC', type: 'split-ac', roomId: 'primary-bedroom', position: [2.2, 0, -3.05], rotationY: Math.PI / 2, interactive: true, collidable: false },
    { id: 'd3_pbed_art', name: 'Primary Headboard Art', type: 'wall-art', roomId: 'primary-bedroom', position: [5.58, 0, -3.05], rotationY: -Math.PI / 2, dimensions: { width: 0.95, depth: 0.05, height: 0.65 }, collidable: false },

    // --- PRIMARY BATHROOM (Middle-Right — Dual Washbasins + WC + Shower) ---
    { id: 'd3_pbath_vanity_w', name: 'Primary Basin West', type: 'washbasin-vanity', roomId: 'primary-bath', position: [3.46, 0, 0.25], rotationY: Math.PI / 2 },
    { id: 'd3_pbath_vanity_e', name: 'Primary Basin East', type: 'washbasin-vanity', roomId: 'primary-bath', position: [5.32, 0, 0.25], rotationY: -Math.PI / 2 },
    { id: 'd3_pbath_wc', name: 'Primary Toilet', type: 'toilet-bowl', roomId: 'primary-bath', position: [5.3, 0, 1.12], rotationY: -Math.PI / 2 },
    { id: 'd3_pbath_shower', name: 'Primary Glass Shower', type: 'shower-enclosure', roomId: 'primary-bath', position: [4.85, 0, 1.92], rotationY: 0 },
    { id: 'd3_pbath_exhaust', name: 'Primary Bath Exhaust', type: 'exhaust-fan', roomId: 'primary-bath', position: [5.58, 0, 0.85], rotationY: -Math.PI / 2, collidable: false },

    // --- BEDROOM 2 (Bottom-Left) ---
    { id: 'd3_bed2', name: 'Bedroom 2 Double Bed', type: 'double-bed', roomId: 'bedroom2', position: [-3.75, 0, 4.55], rotationY: Math.PI, dimensions: { width: 1.82, depth: 2.02, height: 1.05 } },
    { id: 'd3_bed2_s1', name: 'Bed 2 Nightstand W', type: 'bedside-table', roomId: 'bedroom2', position: [-4.95, 0, 5.28], rotationY: Math.PI, duplicable: true, deletable: true },
    { id: 'd3_bed2_s2', name: 'Bed 2 Nightstand E', type: 'bedside-table', roomId: 'bedroom2', position: [-2.55, 0, 5.28], rotationY: Math.PI, duplicable: true, deletable: true },
    { id: 'd3_bed2_wardrobe', name: 'Bedroom 2 Wardrobe', type: 'wardrobe', roomId: 'bedroom2', position: [-4.45, 0, 2.22], rotationY: 0, dimensions: { width: 2.05, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'd3_bed2_curtains', name: 'Bedroom 2 Curtains', type: 'curtains', roomId: 'bedroom2', position: [-5.52, 0, 3.65], rotationY: Math.PI / 2, dimensions: { width: 2.1, depth: 0.14, height: 2.5 }, interactive: true },
    { id: 'd3_bed2_fan', name: 'Bedroom 2 Ceiling Fan', type: 'ceiling-fan', roomId: 'bedroom2', position: [-3.75, 0, 3.75], rotationY: 0, interactive: true, collidable: false },
    { id: 'd3_bed2_ac', name: 'Bedroom 2 Split AC', type: 'split-ac', roomId: 'bedroom2', position: [-1.78, 0, 3.8], rotationY: -Math.PI / 2, interactive: true, collidable: false },

    // --- BEDROOM 3 (Bottom-Right) ---
    { id: 'd3_bed3', name: 'Bedroom 3 Double Bed', type: 'double-bed', roomId: 'bedroom3', position: [4.56, 0, 4.15], rotationY: -Math.PI / 2, dimensions: { width: 1.8, depth: 2.02, height: 1.05 } },
    { id: 'd3_bed3_s1', name: 'Bed 3 Nightstand N', type: 'bedside-table', roomId: 'bedroom3', position: [5.32, 0, 2.96], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'd3_bed3_s2', name: 'Bed 3 Nightstand S', type: 'bedside-table', roomId: 'bedroom3', position: [5.32, 0, 5.26], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'd3_bed3_wardrobe', name: 'Bedroom 3 Wardrobe', type: 'wardrobe', roomId: 'bedroom3', position: [2.42, 0, 4.45], rotationY: Math.PI / 2, dimensions: { width: 1.75, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'd3_bed3_curtains', name: 'Bedroom 3 Curtains', type: 'curtains', roomId: 'bedroom3', position: [3.85, 0, 5.52], rotationY: Math.PI, dimensions: { width: 2.0, depth: 0.14, height: 2.5 }, interactive: true },
    { id: 'd3_bed3_fan', name: 'Bedroom 3 Ceiling Fan', type: 'ceiling-fan', roomId: 'bedroom3', position: [3.85, 0, 4.1], rotationY: 0, interactive: true, collidable: false },
    { id: 'd3_bed3_ac', name: 'Bedroom 3 Split AC', type: 'split-ac', roomId: 'bedroom3', position: [2.2, 0, 4.1], rotationY: Math.PI / 2, interactive: true, collidable: false },

    // --- HALL BATHROOM (Bottom-Center — Bathtub + Vanity + WC) ---
    { id: 'd3_hbath_tub', name: 'Hall Alcove Bathtub', type: 'bathtub', roomId: 'hall-bath', position: [0.9, 0, 5.2], rotationY: 0, dimensions: { width: 1.56, depth: 0.72, height: 0.54 } },
    { id: 'd3_hbath_vanity', name: 'Hall Washbasin Vanity', type: 'washbasin-vanity', roomId: 'hall-bath', position: [0.36, 0, 3.62], rotationY: Math.PI / 2 },
    { id: 'd3_hbath_wc', name: 'Hall Toilet', type: 'toilet-bowl', roomId: 'hall-bath', position: [1.46, 0, 3.62], rotationY: -Math.PI / 2 },

    // --- UTILITY & ENTRANCE ---
    { id: 'd3_util_washer', name: 'Washing Machine', type: 'washing-machine', roomId: 'utility-hall', position: [0.9, 0, 2.55], rotationY: -Math.PI / 2 },
    { id: 'd3_entry_mat', name: 'Entrance Welcome Mat', type: 'entrance-mat', roomId: 'entrance', position: [-0.82, 0, 5.25], rotationY: 0 },
    { id: 'd3_entry_shoe', name: 'Entry Shoe Cabinet', type: 'shoe-cabinet', roomId: 'entrance', position: [-1.32, 0, 3.6], rotationY: Math.PI / 2 },
  ],
  defaultCamera: {
    position: [-9.2, 12.2, 13.8],
    target: [0.1, 0.4, 0.0],
  },
  walkthroughSpawn: {
    position: [-0.8, 1.65, 4.9],
    yaw: 0,
  },
  cinematicTour: [
    {
      roomId: 'entrance',
      title: 'Welcome Home',
      subtitle: 'Main Entrance & Foyer — Devdhara 3BHK Residence',
      position: [-0.8, 1.65, 4.7],
      target: [-0.8, 1.4, 0.5],
      durationSec: 4.5,
    },
    {
      roomId: 'living',
      title: 'Living Room',
      subtitle: 'Open-plan lounge with 2+3 seating & balcony view',
      position: [-2.1, 1.75, 1.4],
      target: [-4.4, 1.15, -1.6],
      durationSec: 5.5,
    },
    {
      roomId: 'dining',
      title: 'Dining Area',
      subtitle: 'Six-seater dining beside the private balcony',
      position: [-1.1, 1.75, -1.8],
      target: [0.4, 1.05, -4.0],
      durationSec: 5.0,
    },
    {
      roomId: 'kitchen',
      title: 'Modular Kitchen',
      subtitle: 'Central island with integrated sink & 3 bar stools',
      position: [-1.8, 1.75, 0.9],
      target: [0.7, 1.05, -0.3],
      durationSec: 5.0,
    },
    {
      roomId: 'primary-bedroom',
      title: 'Primary Bedroom',
      subtitle: 'King suite with dual wardrobes & en-suite bath',
      position: [2.5, 1.75, -1.2],
      target: [4.6, 1.0, -3.3],
      durationSec: 5.0,
    },
    {
      roomId: 'primary-bath',
      title: 'Primary Bathroom',
      subtitle: 'Dual separate washbasins & glass shower enclosure',
      position: [3.4, 1.7, 0.1],
      target: [4.8, 1.0, 1.2],
      durationSec: 4.5,
    },
    {
      roomId: 'bedroom2',
      title: 'Bedroom 2',
      subtitle: 'Warm oak suite with south bed & west daylight',
      position: [-2.1, 1.7, 2.3],
      target: [-4.0, 0.95, 4.4],
      durationSec: 4.5,
    },
    {
      roomId: 'bedroom3',
      title: 'Bedroom 3',
      subtitle: 'Coordinated east-bed suite overlooking south garden',
      position: [2.5, 1.7, 2.9],
      target: [4.4, 0.95, 4.3],
      durationSec: 4.5,
    },
    {
      roomId: 'balcony',
      title: 'Balcony Retreat',
      subtitle: 'Teak decking, glass railing & landscaped planters',
      position: [-2.0, 1.7, -4.8],
      target: [-4.6, 1.0, -4.8],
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
