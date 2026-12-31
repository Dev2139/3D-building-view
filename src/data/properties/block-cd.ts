import floorPlanCdImg from '../../assets/floor-plan-cd.png';
import { PropertyConfig } from '../../types/property';
import { createDefaultCustomization } from '../materials';

export const BLOCK_CD_PROPERTY: PropertyConfig = {
  id: 'block-cd',
  name: 'Block C & D — 3BHK Corner Residence',
  blockLabel: 'BLOCK C & D',
  tagline: 'Spacious 3-bedroom residence with puja niche, upper balcony & 3 baths',
  bedrooms: 3,
  bathrooms: 3,
  balconies: 1,
  approximateAreaSqFt: 1320,
  approximateAreaSqM: 123,
  dimensionsNote: 'Room dimensions are approximate architectural estimates derived from the reference plan.',
  referenceImage: floorPlanCdImg,
  unit: 'meters',
  wallHeight: 3.0,
  slabThickness: 0.18,
  boundary: [
    [-5.94, -5.09],
    [4.41, -5.09],
    [4.41, -3.65],
    [6.3, -3.65],
    [6.3, 5.0],
    [-3.33, 5.0],
    [-3.33, 3.24],
    [-6.8, 3.24],
    [-6.8, -0.09],
    [-5.94, -0.09],
  ],
  rooms: [
    {
      id: 'living',
      name: 'Living Room & Puja',
      shortName: 'Living',
      category: 'living',
      dimensionsLabel: "≈ 12'1\" × 18'6\"",
      dimensionsApproximate: true,
      areaSqFt: 224,
      areaSqM: 20.8,
      description:
        'Expansive east-side living lounge featuring a top-right L-shaped sectional overlooking the balcony, dual coffee tables, media console, and dedicated Puja niche.',
      polygon: [
        [2.61, -3.65],
        [6.3, -3.65],
        [6.3, 1.98],
        [2.61, 1.98],
      ],
      center: [4.45, -0.85],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [5.5, 5.2, 6.4], target: [4.4, 0.9, -0.7] },
      features: ['L-Shaped Sectional', 'Balcony Sliding Glass', 'Puja Niche', 'Media Wall'],
      planHotspot: { xPct: 68, yPct: 38, wPct: 24, hPct: 32 },
    },
    {
      id: 'bedroom1',
      name: 'Bedroom 1 (Master)',
      shortName: 'Bedroom 1',
      category: 'bedroom1',
      dimensionsLabel: "≈ 15'0\" × 10'11\"",
      dimensionsApproximate: true,
      areaSqFt: 164,
      areaSqM: 15.2,
      description:
        'Lower-left master suite with south-facing double bed, twin nightstands, east built-in wardrobe, north TV console, and private access to Bath 1.',
      polygon: [
        [-6.8, -0.09],
        [-2.21, -0.09],
        [-2.21, 3.24],
        [-6.8, 3.24],
      ],
      center: [-4.5, 1.58],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [-8.2, 5.0, 5.6], target: [-4.5, 0.9, 1.55] },
      features: ['Private En-suite Bath', 'Built-in Wardrobe', 'South Landscape Window', 'Oak Flooring'],
      planHotspot: { xPct: 8, yPct: 60, wPct: 28, hPct: 19 },
    },
    {
      id: 'bedroom2',
      name: 'Bedroom 2',
      shortName: 'Bedroom 2',
      category: 'bedroom2',
      dimensionsLabel: "≈ 12'0\" × 16'5\"",
      dimensionsApproximate: true,
      areaSqFt: 196,
      areaSqM: 18.2,
      description:
        'Generous upper-left bedroom with west-facing bed, accent lounge corner by the north window, south wardrobe wall, and private en-suite Bath 2.',
      polygon: [
        [-4.37, -5.09],
        [-0.72, -5.09],
        [-0.72, -0.09],
        [-4.37, -0.09],
      ],
      center: [-2.55, -2.59],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [-3.2, 5.5, 3.2], target: [-2.55, 0.9, -2.5] },
      features: ['En-suite Bath 2', 'Reading Lounge Chair', 'North Window', 'Full Wardrobe'],
      planHotspot: { xPct: 24, yPct: 30, wPct: 22, hPct: 28 },
    },
    {
      id: 'bedroom3',
      name: 'Bedroom 3',
      shortName: 'Bedroom 3',
      category: 'bedroom3',
      dimensionsLabel: "≈ 10'11\" × 11'8\"",
      dimensionsApproximate: true,
      areaSqFt: 127,
      areaSqM: 11.8,
      description:
        'Upper-middle bedroom with east-facing double bed, twin bedside tables, south wardrobe, and wide glass slider opening directly onto the upper balcony.',
      polygon: [
        [-0.72, -3.65],
        [2.61, -3.65],
        [2.61, -0.09],
        [-0.72, -0.09],
      ],
      center: [0.95, -1.87],
      floorMaterial: 'natural-oak',
      hasCeiling: true,
      cameraFocus: { position: [1.4, 5.0, 2.8], target: [0.95, 0.9, -1.85] },
      features: ['Direct Balcony Access', 'Built-in Wardrobe', 'TV Console', 'Oak Flooring'],
      planHotspot: { xPct: 48, yPct: 38, wPct: 20, hPct: 20 },
    },
    {
      id: 'dining',
      name: 'Dining Area',
      shortName: 'Dining',
      category: 'dining',
      dimensionsLabel: "≈ 10'11\" × 6'9\"",
      dimensionsApproximate: true,
      areaSqFt: 74,
      areaSqM: 6.9,
      description:
        'Central dining space placed cleanly between the Living Room and Kitchen, anchored by a 4-seater table and pendant fixture.',
      polygon: [
        [-0.72, -0.09],
        [2.61, -0.09],
        [2.61, 1.98],
        [-0.72, 1.98],
      ],
      center: [0.95, 0.95],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [2.2, 4.6, 5.2], target: [0.95, 0.9, 0.95] },
      features: ['4-Seater Dining Set', 'Pendant Lighting', 'Central Hub'],
      planHotspot: { xPct: 48, yPct: 58, wPct: 20, hPct: 12 },
    },
    {
      id: 'kitchen',
      name: 'Kitchen',
      shortName: 'Kitchen',
      category: 'kitchen',
      dimensionsLabel: "≈ 10'11\" × 9'11\"",
      dimensionsApproximate: true,
      areaSqFt: 108,
      areaSqM: 10.0,
      description:
        'Lower-middle L-organized kitchen with south countertop, sink, hob, west refrigerator & appliance counter, connected store pantry, and wash utility.',
      polygon: [
        [-0.72, 1.98],
        [2.61, 1.98],
        [2.61, 5.0],
        [-0.72, 5.0],
      ],
      center: [0.95, 3.49],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [1.6, 4.8, 8.2], target: [0.95, 0.9, 3.5] },
      features: ['South Quartz Counter', '4-Burner Stove', 'Refrigerator & Pantry', 'Wash & Store Access'],
      planHotspot: { xPct: 48, yPct: 70, wPct: 20, hPct: 18 },
    },
    {
      id: 'bathroom2',
      name: 'Bathroom 2 (Upper-Left)',
      shortName: 'Bath 2',
      category: 'bathrooms',
      dimensionsLabel: "≈ 5'2\" × 8'7\"",
      dimensionsApproximate: true,
      areaSqFt: 44,
      areaSqM: 4.1,
      description:
        'Upper-left en-suite bathroom serving Bedroom 2, featuring vanity counter, ceramic WC, shower bay, and west ventilation window.',
      polygon: [
        [-5.94, -5.09],
        [-4.37, -5.09],
        [-4.37, -2.48],
        [-5.94, -2.48],
      ],
      center: [-5.15, -3.78],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [-7.2, 4.8, -1.6], target: [-5.15, 0.9, -3.78] },
      features: ['En-suite to Bed 2', 'Vanity & Mirror', 'Glass Shower'],
      planHotspot: { xPct: 12, yPct: 30, wPct: 10, hPct: 14 },
    },
    {
      id: 'bathroom1',
      name: 'Bathroom 1 (Middle-Left)',
      shortName: 'Bath 1',
      category: 'bathrooms',
      dimensionsLabel: "≈ 5'2\" × 7'10\"",
      dimensionsApproximate: true,
      areaSqFt: 40,
      areaSqM: 3.7,
      description:
        'Middle-left en-suite bathroom attached to Bedroom 1 with shower enclosure, WC, vanity sink, and west window.',
      polygon: [
        [-5.94, -2.48],
        [-4.37, -2.48],
        [-4.37, -0.09],
        [-5.94, -0.09],
      ],
      center: [-5.15, -1.28],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [-7.2, 4.8, 1.0], target: [-5.15, 0.9, -1.28] },
      features: ['En-suite to Bed 1', 'Shower Enclosure', 'Ceramic Tiles'],
      planHotspot: { xPct: 12, yPct: 44, wPct: 10, hPct: 14 },
    },
    {
      id: 'bathroom3',
      name: 'Bathroom 3 (Common)',
      shortName: 'Bath 3',
      category: 'bathrooms',
      dimensionsLabel: "≈ 4'11\" × 7'6\"",
      dimensionsApproximate: true,
      areaSqFt: 37,
      areaSqM: 3.4,
      description:
        'Lower-middle guest and Bedroom 3 bathroom accessed off the dining/kitchen corridor with shower zone, WC, and adjacent passage vanity.',
      polygon: [
        [-2.21, 0.95],
        [-0.72, 0.95],
        [-0.72, 3.24],
        [-2.21, 3.24],
      ],
      center: [-1.46, 2.1],
      floorMaterial: 'ceramic-tiles',
      hasCeiling: true,
      cameraFocus: { position: [-0.2, 4.6, 5.4], target: [-1.46, 0.9, 2.1] },
      features: ['Guest Access', 'Shower Bay', 'Adjacent Vanity'],
      planHotspot: { xPct: 37, yPct: 66, wPct: 9, hPct: 12 },
    },
    {
      id: 'balcony',
      name: 'Upper Balcony',
      shortName: 'Balcony',
      category: 'balcony',
      dimensionsLabel: "≈ 16'10\" × 4'9\"",
      dimensionsApproximate: true,
      areaSqFt: 80,
      areaSqM: 7.4,
      description:
        'Wide upper timber-decked outdoor balcony shared by Bedroom 3 and the Living Room, complete with twin outdoor armchairs, coffee table, and green planter border.',
      polygon: [
        [-0.72, -5.09],
        [4.41, -5.09],
        [4.41, -3.65],
        [-0.72, -3.65],
      ],
      center: [1.85, -4.37],
      floorMaterial: 'deck-teak',
      hasCeiling: false,
      cameraFocus: { position: [2.2, 4.8, -8.2], target: [1.85, 0.8, -4.35] },
      features: ['Teak Decking', 'Twin Outdoor Chairs', 'Planter Border', 'Dual Sliding Access'],
      planHotspot: { xPct: 48, yPct: 27, wPct: 30, hPct: 10 },
    },
    {
      id: 'passage',
      name: 'Bedroom Passage & Vanity',
      shortName: 'Passage',
      category: 'utility',
      dimensionsLabel: "≈ 4'11\" × 3'5\"",
      dimensionsApproximate: true,
      areaSqFt: 17,
      areaSqM: 1.6,
      description:
        'Inner bedroom lobby connecting Bedrooms 1, 2, and 3 with a recessed handwash vanity.',
      polygon: [
        [-2.21, -0.09],
        [-0.72, -0.09],
        [-0.72, 0.95],
        [-2.21, 0.95],
      ],
      center: [-1.46, 0.43],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [0.6, 4.4, 3.2], target: [-1.46, 0.9, 0.43] },
      features: ['Vanity Sink', '3-Bedroom Hub'],
      planHotspot: { xPct: 37, yPct: 58, wPct: 9, hPct: 6 },
    },
    {
      id: 'wash',
      name: 'Wash & Utility',
      shortName: 'Wash Area',
      category: 'utility',
      dimensionsLabel: "≈ 8'7\" × 5'9\"",
      dimensionsApproximate: true,
      areaSqFt: 49,
      areaSqM: 4.6,
      description:
        'Utility laundry bay south of Bedroom 1 and Toilet 3, accessed directly from the kitchen.',
      polygon: [
        [-3.33, 3.24],
        [-0.72, 3.24],
        [-0.72, 5.0],
        [-3.33, 5.0],
      ],
      center: [-2.02, 4.12],
      floorMaterial: 'concrete-floor',
      hasCeiling: true,
      cameraFocus: { position: [-2.8, 4.6, 8.0], target: [-2.02, 0.85, 4.1] },
      features: ['Washing Machine', 'Kitchen Access', 'Planter View'],
      planHotspot: { xPct: 30, yPct: 80, wPct: 16, hPct: 10 },
    },
    {
      id: 'store',
      name: 'Store Pantry',
      shortName: 'Store',
      category: 'utility',
      dimensionsLabel: "≈ 4'9\" × 5'4\"",
      dimensionsApproximate: true,
      areaSqFt: 25,
      areaSqM: 2.3,
      description:
        'Walk-in kitchen pantry adjacent to the entrance vestibule with L-shaped storage shelving.',
      polygon: [
        [2.61, 3.38],
        [4.05, 3.38],
        [4.05, 5.0],
        [2.61, 5.0],
      ],
      center: [3.33, 4.19],
      floorMaterial: 'concrete-floor',
      hasCeiling: true,
      cameraFocus: { position: [2.2, 4.6, 7.6], target: [3.33, 0.9, 4.19] },
      features: ['L-Shaped Shelving', 'Kitchen Pantry'],
      planHotspot: { xPct: 68, yPct: 80, wPct: 9, hPct: 10 },
    },
    {
      id: 'vestibule',
      name: 'Entrance Vestibule',
      shortName: 'Vestibule',
      category: 'utility',
      dimensionsLabel: "≈ 4'9\" × 4'7\"",
      dimensionsApproximate: true,
      areaSqFt: 22,
      areaSqM: 2.0,
      description:
        'Private indoor entry foyer opening from the main door into the Living and Dining areas.',
      polygon: [
        [2.61, 1.98],
        [4.05, 1.98],
        [4.05, 3.38],
        [2.61, 3.38],
      ],
      center: [3.33, 2.68],
      floorMaterial: 'italian-marble',
      hasCeiling: true,
      cameraFocus: { position: [5.4, 4.2, 5.4], target: [3.33, 0.9, 2.68] },
      features: ['Entry Privacy Wall', 'Living Transition'],
      planHotspot: { xPct: 68, yPct: 69, wPct: 9, hPct: 8 },
    },
    {
      id: 'foyer',
      name: 'Main Entrance Foyer',
      shortName: 'Foyer',
      category: 'utility',
      dimensionsLabel: "≈ 7'5\" × 9'11\"",
      dimensionsApproximate: true,
      areaSqFt: 73,
      areaSqM: 6.8,
      description:
        'Covered lower-right lift/entry lobby outside the main apartment entrance door.',
      polygon: [
        [4.05, 1.98],
        [6.3, 1.98],
        [6.3, 5.0],
        [4.05, 5.0],
      ],
      center: [5.17, 3.49],
      floorMaterial: 'terrazzo',
      hasCeiling: true,
      cameraFocus: { position: [8.2, 4.6, 7.6], target: [5.1, 1.0, 3.5] },
      features: ['Main Entry Door', 'Stone Landing'],
      planHotspot: { xPct: 79, yPct: 69, wPct: 14, hPct: 20 },
    },
  ],
  walls: [
    // Service duct north of Bath 2
    { id: 'cd_w_duct_top', start: [-5.94, -5.72], end: [-4.0, -5.72], thickness: 0.14, height: 2.8, kind: 'parapet', openings: [] },
    { id: 'cd_w_duct_left', start: [-5.94, -5.72], end: [-5.94, -5.09], thickness: 0.16, height: 2.8, kind: 'exterior', openings: [] },
    { id: 'cd_w_duct_right', start: [-4.0, -5.72], end: [-4.0, -5.09], thickness: 0.14, height: 2.8, kind: 'parapet', openings: [] },

    // North wall of Bath 2 & Bedroom 2
    {
      id: 'cd_w_north_left',
      start: [-5.94, -5.09],
      end: [-0.72, -5.09],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'cd_win_bed2', type: 'window', offset: 2.05, width: 2.4, height: 1.75, sillHeight: 0.65, label: 'Bedroom 2 Window' },
      ],
    },
    // West wall of Bath 2 & Bath 1
    {
      id: 'cd_w_west_baths',
      start: [-5.94, -5.09],
      end: [-5.94, -0.09],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'cd_win_bath2', type: 'window', offset: 0.9, width: 0.85, height: 1.0, sillHeight: 1.5, label: 'Bath 2 Vent Window' },
        { id: 'cd_win_bath1', type: 'window', offset: 3.4, width: 0.85, height: 1.0, sillHeight: 1.5, label: 'Bath 1 Vent Window' },
      ],
    },
    // Divider between Bath 2 and Bath 1
    { id: 'cd_w_bath2_div', start: [-5.94, -2.48], end: [-4.37, -2.48], thickness: 0.12, kind: 'interior', openings: [] },
    // East wall of Bath 2 & Bath 1 (shared with Bedroom 2)
    {
      id: 'cd_w_bath_east',
      start: [-4.37, -5.09],
      end: [-4.37, -0.09],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        // Swings West (inwards) into Bath 2
        { id: 'cd_door_bath2', type: 'door', offset: 0.2, width: 0.78, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Bath 2 Door' },
      ],
    },
    // South wall of Bath 1, Bedroom 2, Bedroom 3
    {
      id: 'cd_w_mid_b1',
      start: [-5.94, -0.09],
      end: [-2.21, -0.09],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        // Swings North (inwards) into Bath 1
        { id: 'cd_door_bath1', type: 'door', offset: 0.42, width: 0.78, height: 2.15, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Bath 1 Door' },
      ],
    },
    {
      id: 'cd_w_mid_b2',
      start: [-2.21, -0.09],
      end: [-0.72, -0.09],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        // Swings North (inwards) into Bedroom 2
        { id: 'cd_door_bed2', type: 'door', offset: 0.42, width: 0.9, height: 2.15, sillHeight: 0, swingDirection: 1, hingeSide: 'end', label: 'Bedroom 2 Door' },
      ],
    },
    {
      id: 'cd_w_mid_b3',
      start: [-0.72, -0.09],
      end: [2.61, -0.09],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        // Swings North (inwards) into Bedroom 3 from Passage/Dining hallway
        { id: 'cd_door_bed3', type: 'door', offset: 0.14, width: 0.88, height: 2.15, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Bedroom 3 Door' },
      ],
    },

    // Bedroom 2 East Exterior Wall facing Balcony (closes gap between z=-5.09 and z=-3.65)
    {
      id: 'cd_w_bed2_balcony_east',
      start: [-0.72, -5.09],
      end: [-0.72, -3.65],
      thickness: 0.18,
      kind: 'exterior',
      openings: [],
    },
    // Bedroom 2 <-> Bedroom 3 solid partition wall (no door merging between bedrooms)
    {
      id: 'cd_w_bed2_bed3',
      start: [-0.72, -3.65],
      end: [-0.72, -0.09],
      thickness: 0.12,
      kind: 'interior',
      openings: [],
    },
    // Balcony partition north of Bedroom 3 & Living Room
    {
      id: 'cd_w_bed3_north',
      start: [-0.72, -3.65],
      end: [2.61, -3.65],
      thickness: 0.14,
      kind: 'glass-partition',
      openings: [
        { id: 'cd_door_balcony_bed3', type: 'sliding-door', offset: 0.35, width: 2.2, height: 2.35, sillHeight: 0, label: 'Bedroom 3 Balcony Slider' },
      ],
    },
    {
      id: 'cd_w_living_north',
      start: [2.61, -3.65],
      end: [6.3, -3.65],
      thickness: 0.16,
      kind: 'glass-partition',
      openings: [
        { id: 'cd_door_balcony_living', type: 'sliding-door', offset: 0.35, width: 2.8, height: 2.35, sillHeight: 0, label: 'Living Balcony Slider' },
      ],
    },
    // Bedroom 3 <-> Living Room wall
    { id: 'cd_w_bed3_living', start: [2.61, -3.65], end: [2.61, -0.09], thickness: 0.14, kind: 'interior', openings: [] },

    // Living Room East Exterior Wall
    { id: 'cd_w_east_living', start: [6.3, -3.65], end: [6.3, 1.98], thickness: 0.2, kind: 'exterior', openings: [] },

    // Puja Niche South Wall (Living <-> Foyer)
    { id: 'cd_w_puja_south', start: [4.05, 1.98], end: [6.3, 1.98], thickness: 0.16, kind: 'exterior', openings: [] },

    // Bedroom 1 West & South Exterior Walls
    { id: 'cd_w_bed1_west', start: [-6.8, -0.09], end: [-6.8, 3.24], thickness: 0.2, kind: 'exterior', openings: [] },
    { id: 'cd_w_bed1_nib', start: [-6.8, -0.09], end: [-5.94, -0.09], thickness: 0.16, kind: 'exterior', openings: [] },
    {
      id: 'cd_w_bed1_south',
      start: [-6.8, 3.24],
      end: [-2.21, 3.24],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'cd_win_bed1', type: 'window', offset: 1.05, width: 2.3, height: 1.75, sillHeight: 0.65, label: 'Bedroom 1 South Window' },
      ],
    },
    // Bedroom 1 East Wall (shared with Passage & Bath 3)
    {
      id: 'cd_w_bed1_east',
      start: [-2.21, -0.09],
      end: [-2.21, 3.24],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        // Swings West (inwards) into Bedroom 1
        { id: 'cd_door_bed1', type: 'door', offset: 0.08, width: 0.9, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Bedroom 1 Door' },
      ],
    },

    // Bath 3 (Lower-Middle Bathroom)
    { id: 'cd_w_bath3_top', start: [-2.21, 0.95], end: [-0.72, 0.95], thickness: 0.12, kind: 'interior', openings: [] },
    {
      id: 'cd_w_bath3_right',
      start: [-0.72, 0.95],
      end: [-0.72, 3.24],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        // Swings West (inwards) into Bath 3
        { id: 'cd_door_bath3', type: 'door', offset: 0.08, width: 0.78, height: 2.15, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Bath 3 Door' },
      ],
    },
    {
      id: 'cd_w_bath3_bottom',
      start: [-2.21, 3.24],
      end: [-0.72, 3.24],
      thickness: 0.14,
      kind: 'interior',
      openings: [
        { id: 'cd_win_bath3', type: 'window', offset: 0.35, width: 0.72, height: 0.95, sillHeight: 1.5, label: 'Bath 3 Vent Window' },
      ],
    },

    // Wash Utility Area Walls
    {
      id: 'cd_w_wash_west',
      start: [-3.33, 3.24],
      end: [-3.33, 5.0],
      thickness: 0.14,
      kind: 'exterior',
      openings: [
        { id: 'cd_win_wash', type: 'window', offset: 0.25, width: 1.25, height: 1.5, sillHeight: 0.95, label: 'Wash Utility Window' },
      ],
    },
    { id: 'cd_w_wash_south', start: [-3.33, 5.0], end: [-0.72, 5.0], thickness: 0.16, kind: 'exterior', openings: [] },
    {
      id: 'cd_w_wash_kitchen',
      start: [-0.72, 3.24],
      end: [-0.72, 5.0],
      thickness: 0.1,
      kind: 'interior',
      openings: [
        // Swings West (inwards) into Wash
        { id: 'cd_door_wash', type: 'door', offset: 0.1, width: 0.85, height: 2.2, sillHeight: 0, swingDirection: -1, hingeSide: 'start', label: 'Wash Utility Door' },
      ],
    },

    // Kitchen South Wall
    {
      id: 'cd_w_kitchen_south',
      start: [-0.72, 5.0],
      end: [2.61, 5.0],
      thickness: 0.2,
      kind: 'exterior',
      openings: [
        { id: 'cd_win_kitchen', type: 'window', offset: 0.65, width: 1.45, height: 1.15, sillHeight: 1.15, label: 'Kitchen South Window' },
      ],
    },

    // Vestibule & Store Walls
    { id: 'cd_w_vestibule_west', start: [2.61, 1.98], end: [2.61, 3.38], thickness: 0.14, kind: 'interior', openings: [] },
    { id: 'cd_w_vestibule_south', start: [2.61, 3.38], end: [4.05, 3.38], thickness: 0.14, kind: 'interior', openings: [] },
    {
      id: 'cd_w_store_west',
      start: [2.61, 3.38],
      end: [2.61, 5.0],
      thickness: 0.12,
      kind: 'interior',
      openings: [
        // Swings East (inwards) into Store
        { id: 'cd_door_store', type: 'door', offset: 0.12, width: 0.76, height: 2.15, sillHeight: 0, swingDirection: 1, hingeSide: 'start', label: 'Store Room Door' },
      ],
    },
    { id: 'cd_w_store_south', start: [2.61, 5.0], end: [4.05, 5.0], thickness: 0.18, kind: 'exterior', openings: [] },
    { id: 'cd_w_store_east', start: [4.05, 3.38], end: [4.05, 5.0], thickness: 0.18, kind: 'exterior', openings: [] },

    // Main Entrance Wall (Foyer <-> Vestibule)
    {
      id: 'cd_w_main_entry',
      start: [4.05, 1.98],
      end: [4.05, 3.38],
      thickness: 0.16,
      kind: 'interior',
      openings: [
        // Swings West (inwards) into Entrance Vestibule
        { id: 'cd_door_main', type: 'door', offset: 0.2, width: 1.02, height: 2.25, sillHeight: 0, swingDirection: -1, hingeSide: 'end', label: 'Main Entrance Door' },
      ],
    },
  ],
  railings: [
    { id: 'cd_rail_balcony_n', start: [-0.72, -5.09], end: [4.41, -5.09], height: 1.08 },
    { id: 'cd_rail_balcony_e', start: [4.41, -5.09], end: [4.41, -3.65], height: 1.08 },
  ],
  planters: [
    {
      id: 'cd_planter_north',
      polygon: [[-4.37, -5.65], [4.9, -5.65], [4.9, -5.09], [-4.37, -5.09]],
    },
    {
      id: 'cd_planter_living_ne',
      polygon: [[4.41, -4.35], [6.3, -4.35], [6.3, -3.65], [4.41, -3.65]],
    },
    {
      id: 'cd_planter_south_bed1',
      polygon: [
        [-6.8, 3.24],
        [-3.33, 3.24],
        [-3.33, 5.0],
        [-0.72, 5.0],
        [-0.72, 5.55],
        [-3.88, 5.55],
        [-3.88, 3.8],
        [-6.8, 3.8],
      ],
    },
  ],
  columns: [
    { id: 'cd_col_living_ne', position: [6.3, -3.65], width: 0.24, depth: 0.24 },
    { id: 'cd_col_bed1_sw', position: [-6.8, 3.24], width: 0.24, depth: 0.24 },
    { id: 'cd_col_bath2_nw', position: [-5.94, -5.09], width: 0.24, depth: 0.24 },
    { id: 'cd_col_kitchen_se', position: [2.61, 5.0], width: 0.24, depth: 0.24 },
  ],
  furniture: [
    // --- BEDROOM 1 (Bottom-Left) ---
    { id: 'cd_f_bed1', name: 'Master Double Bed', type: 'double-bed', roomId: 'bedroom1', position: [-4.65, 0, 2.1], rotationY: Math.PI, dimensions: { width: 1.85, depth: 2.02, height: 1.05 } },
    { id: 'cd_f_bed1_s1', name: 'Master Nightstand Left', type: 'bedside-table', roomId: 'bedroom1', position: [-5.92, 0, 2.88], rotationY: Math.PI, duplicable: true, deletable: true },
    { id: 'cd_f_bed1_s2', name: 'Master Nightstand Right', type: 'bedside-table', roomId: 'bedroom1', position: [-3.38, 0, 2.88], rotationY: Math.PI, duplicable: true, deletable: true },
    { id: 'cd_f_bed1_wardrobe', name: 'Master Wardrobe', type: 'wardrobe', roomId: 'bedroom1', position: [-2.58, 0, 1.95], rotationY: -Math.PI / 2, dimensions: { width: 2.25, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'cd_f_bed1_tv', name: 'Bedroom 1 Media Unit', type: 'tv-unit', roomId: 'bedroom1', position: [-4.65, 0, 0.22], rotationY: 0, dimensions: { width: 1.65, depth: 0.34, height: 0.52 }, interactive: true },
    { id: 'cd_f_bed1_dressing', name: 'Master Dressing Vanity', type: 'dressing-table', roomId: 'bedroom1', position: [-6.35, 0, 1.15], rotationY: Math.PI / 2, dimensions: { width: 0.85, depth: 0.42, height: 1.75 } },
    { id: 'cd_f_bed1_curtains', name: 'Bedroom 1 Curtains', type: 'curtains', roomId: 'bedroom1', position: [-4.55, 0, 3.06], rotationY: Math.PI, dimensions: { width: 2.45, depth: 0.14, height: 2.5 }, interactive: true },
    { id: 'cd_f_bed1_fan', name: 'Bedroom 1 Ceiling Fan', type: 'ceiling-fan', roomId: 'bedroom1', position: [-4.65, 0, 1.65], rotationY: 0, interactive: true, collidable: false },
    { id: 'cd_f_bed1_ac', name: 'Bedroom 1 Split AC', type: 'split-ac', roomId: 'bedroom1', position: [-4.65, 0, 0.05], rotationY: 0, interactive: true, collidable: false },
    { id: 'cd_f_bed1_art', name: 'Bedroom 1 Artwork', type: 'wall-art', roomId: 'bedroom1', position: [-6.68, 0, 2.1], rotationY: Math.PI / 2, dimensions: { width: 0.9, depth: 0.05, height: 0.62 }, collidable: false },
    { id: 'cd_f_bed1_switch', name: 'Bed 1 Switch Panel', type: 'electrical-panel', roomId: 'bedroom1', position: [-2.32, 0, 1.05], rotationY: -Math.PI / 2, collidable: false },

    // --- BEDROOM 2 (Top-Left) ---
    { id: 'cd_f_bed2', name: 'Bedroom 2 Queen Bed', type: 'double-bed', roomId: 'bedroom2', position: [-3.24, 0, -2.25], rotationY: Math.PI / 2, dimensions: { width: 1.8, depth: 2.02, height: 1.05 } },
    { id: 'cd_f_bed2_s1', name: 'Bed 2 Nightstand North', type: 'bedside-table', roomId: 'bedroom2', position: [-4.02, 0, -3.5], rotationY: Math.PI / 2, duplicable: true, deletable: true },
    { id: 'cd_f_bed2_s2', name: 'Bed 2 Nightstand South', type: 'bedside-table', roomId: 'bedroom2', position: [-4.02, 0, -1.05], rotationY: Math.PI / 2, duplicable: true, deletable: true },
    { id: 'cd_f_bed2_wardrobe', name: 'Bedroom 2 Wardrobe', type: 'wardrobe', roomId: 'bedroom2', position: [-3.1, 0, -0.46], rotationY: Math.PI, dimensions: { width: 2.15, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'cd_f_bed2_tv', name: 'Bedroom 2 Media Unit', type: 'tv-unit', roomId: 'bedroom2', position: [-1.02, 0, -2.2], rotationY: -Math.PI / 2, dimensions: { width: 1.6, depth: 0.34, height: 0.52 }, interactive: true },
    { id: 'cd_f_bed2_chair', name: 'Bedroom 2 Accent Chair', type: 'accent-chair', roomId: 'bedroom2', position: [-1.75, 0, -4.15], rotationY: 0.6, duplicable: true, deletable: true },
    { id: 'cd_f_bed2_table', name: 'Bedroom 2 Side Table', type: 'balcony-table', roomId: 'bedroom2', position: [-1.25, 0, -3.72], rotationY: 0, duplicable: true, deletable: true },
    { id: 'cd_f_bed2_curtains', name: 'Bedroom 2 Curtains', type: 'curtains', roomId: 'bedroom2', position: [-2.45, 0, -4.9], rotationY: 0, dimensions: { width: 2.55, depth: 0.14, height: 2.5 }, interactive: true },
    { id: 'cd_f_bed2_fan', name: 'Bedroom 2 Ceiling Fan', type: 'ceiling-fan', roomId: 'bedroom2', position: [-2.5, 0, -2.5], rotationY: 0, interactive: true, collidable: false },
    { id: 'cd_f_bed2_ac', name: 'Bedroom 2 Split AC', type: 'split-ac', roomId: 'bedroom2', position: [-0.88, 0, -2.2], rotationY: -Math.PI / 2, interactive: true, collidable: false },
    { id: 'cd_f_bed2_art', name: 'Bedroom 2 Artwork', type: 'wall-art', roomId: 'bedroom2', position: [-4.22, 0, -2.25], rotationY: Math.PI / 2, dimensions: { width: 0.9, depth: 0.05, height: 0.62 }, collidable: false },

    // --- BEDROOM 3 (Upper-Middle) ---
    { id: 'cd_f_bed3', name: 'Bedroom 3 Queen Bed', type: 'double-bed', roomId: 'bedroom3', position: [1.48, 0, -2.0], rotationY: -Math.PI / 2, dimensions: { width: 1.78, depth: 2.0, height: 1.05 } },
    { id: 'cd_f_bed3_s1', name: 'Bed 3 Nightstand North', type: 'bedside-table', roomId: 'bedroom3', position: [2.25, 0, -3.15], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'cd_f_bed3_s2', name: 'Bed 3 Nightstand South', type: 'bedside-table', roomId: 'bedroom3', position: [2.25, 0, -0.88], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'cd_f_bed3_wardrobe', name: 'Bedroom 3 Wardrobe', type: 'wardrobe', roomId: 'bedroom3', position: [1.46, 0, -0.46], rotationY: Math.PI, dimensions: { width: 1.85, depth: 0.56, height: 2.35 }, interactive: true },
    { id: 'cd_f_bed3_tv', name: 'Bedroom 3 Media Unit', type: 'tv-unit', roomId: 'bedroom3', position: [-0.42, 0, -1.95], rotationY: Math.PI / 2, dimensions: { width: 1.5, depth: 0.32, height: 0.52 }, interactive: true },
    { id: 'cd_f_bed3_curtains', name: 'Bedroom 3 Balcony Curtains', type: 'curtains', roomId: 'bedroom3', position: [0.95, 0, -3.48], rotationY: 0, dimensions: { width: 2.2, depth: 0.14, height: 2.5 }, interactive: true },
    { id: 'cd_f_bed3_fan', name: 'Bedroom 3 Ceiling Fan', type: 'ceiling-fan', roomId: 'bedroom3', position: [1.0, 0, -2.0], rotationY: 0, interactive: true, collidable: false },
    { id: 'cd_f_bed3_ac', name: 'Bedroom 3 Split AC', type: 'split-ac', roomId: 'bedroom3', position: [-0.56, 0, -1.95], rotationY: Math.PI / 2, interactive: true, collidable: false },
    { id: 'cd_f_bed3_art', name: 'Bedroom 3 Artwork', type: 'wall-art', roomId: 'bedroom3', position: [2.47, 0, -2.0], rotationY: -Math.PI / 2, dimensions: { width: 0.85, depth: 0.05, height: 0.58 }, collidable: false },

    // --- LIVING ROOM (Right) ---
    { id: 'cd_f_living_sofa', name: 'L-Shaped Sectional Sofa', type: 'l-sofa', roomId: 'living', position: [4.85, 0, -2.25], rotationY: Math.PI },
    { id: 'cd_f_living_rug', name: 'Living Area Carpet', type: 'area-rug', roomId: 'living', position: [4.45, 0.012, -1.55], rotationY: Math.PI / 2, dimensions: { width: 2.5, depth: 1.85, height: 0.018 }, collidable: false },
    { id: 'cd_f_living_coffee', name: 'Nested Coffee Tables', type: 'coffee-table-pair', roomId: 'living', position: [4.45, 0, -1.55], rotationY: Math.PI / 2, duplicable: true, deletable: true },
    { id: 'cd_f_living_tv', name: 'Living Room Media Wall', type: 'tv-unit', roomId: 'living', position: [2.9, 0, -1.5], rotationY: Math.PI / 2, dimensions: { width: 2.15, depth: 0.4, height: 0.52 }, interactive: true },
    { id: 'cd_f_living_puja', name: 'Puja Console & Altar', type: 'puja-console', roomId: 'living', position: [5.15, 0, 1.66], rotationY: 0 },
    { id: 'cd_f_living_chair', name: 'Living Lounge Armchair', type: 'accent-chair', roomId: 'living', position: [4.55, 0, 0.42], rotationY: Math.PI * 0.8, duplicable: true, deletable: true },
    { id: 'cd_f_living_lamp', name: 'Living Floor Lamp', type: 'floor-lamp', roomId: 'living', position: [5.85, 0, 1.15], rotationY: -0.5, duplicable: true, deletable: true, interactive: true },
    { id: 'cd_f_living_curtains', name: 'Living Balcony Drapery', type: 'curtains', roomId: 'living', position: [4.35, 0, -3.48], rotationY: 0, dimensions: { width: 2.8, depth: 0.14, height: 2.5 }, interactive: true },
    { id: 'cd_f_living_plant', name: 'Living Corner Plant', type: 'potted-plant', roomId: 'living', position: [3.05, 0, -3.2], rotationY: 0.4, duplicable: true, deletable: true },
    { id: 'cd_f_living_fan', name: 'Living Ceiling Fan', type: 'ceiling-fan', roomId: 'living', position: [4.45, 0, -1.15], rotationY: 0, interactive: true, collidable: false },
    { id: 'cd_f_living_ac', name: 'Living Split AC', type: 'split-ac', roomId: 'living', position: [2.76, 0, -1.5], rotationY: Math.PI / 2, interactive: true, collidable: false },
    { id: 'cd_f_living_art', name: 'Living Gallery Art', type: 'wall-art', roomId: 'living', position: [6.16, 0, 0.25], rotationY: -Math.PI / 2, dimensions: { width: 1.05, depth: 0.05, height: 0.7 }, collidable: false },

    // --- VESTIBULE ---
    { id: 'cd_f_vestibule_mat', name: 'Foyer Welcome Mat', type: 'entrance-mat', roomId: 'vestibule', position: [3.55, 0, 2.68], rotationY: -Math.PI / 2, collidable: false },
    { id: 'cd_f_vestibule_shoe', name: 'Foyer Shoe Console', type: 'shoe-cabinet', roomId: 'vestibule', position: [3.33, 0, 3.12], rotationY: Math.PI },
    { id: 'cd_f_vestibule_switch', name: 'Foyer Switch Panel', type: 'electrical-panel', roomId: 'vestibule', position: [3.9, 0, 2.08], rotationY: 0, collidable: false },

    // --- DINING & KITCHEN ---
    { id: 'cd_f_dining_set', name: '4-Seater Dining Set', type: 'dining-set', roomId: 'dining', position: [0.95, 0, 0.72], rotationY: Math.PI / 2 },
    { id: 'cd_f_dining_pendant', name: 'Dining Pendant Lamp', type: 'pendant-light', roomId: 'dining', position: [0.95, 0, 0.72], rotationY: 0, collidable: false },

    { id: 'cd_f_kitchen_counter', name: 'South Kitchen Counter', type: 'kitchen-counter', roomId: 'kitchen', position: [0.92, 0, 4.55], rotationY: Math.PI / 2, interactive: true },
    { id: 'cd_f_kitchen_fridge', name: 'Double-Door Refrigerator', type: 'refrigerator', roomId: 'kitchen', position: [-0.25, 0, 2.55], rotationY: -Math.PI / 2, interactive: true },

    // --- BATHROOMS & UTILITY ---
    { id: 'cd_f_bath2_vanity', name: 'Bath 2 Vanity & Mirror', type: 'washbasin-vanity', roomId: 'bathroom2', position: [-5.48, 0, -4.68], rotationY: 0 },
    { id: 'cd_f_bath2_wc', name: 'Bath 2 Ceramic WC', type: 'toilet-bowl', roomId: 'bathroom2', position: [-5.48, 0, -3.8], rotationY: Math.PI / 2 },
    { id: 'cd_f_bath2_shower', name: 'Bath 2 Glass Shower', type: 'shower-enclosure', roomId: 'bathroom2', position: [-4.8, 0, -4.65], rotationY: 0 },
    { id: 'cd_f_bath2_exhaust', name: 'Bath 2 Exhaust Fan', type: 'exhaust-fan', roomId: 'bathroom2', position: [-5.15, 0, -4.95], rotationY: 0, collidable: false },

    { id: 'cd_f_bath1_vanity', name: 'Bath 1 Vanity & Mirror', type: 'washbasin-vanity', roomId: 'bathroom1', position: [-4.72, 0, -0.45], rotationY: Math.PI },
    { id: 'cd_f_bath1_wc', name: 'Bath 1 Ceramic WC', type: 'toilet-bowl', roomId: 'bathroom1', position: [-4.82, 0, -1.3], rotationY: -Math.PI / 2 },
    { id: 'cd_f_bath1_shower', name: 'Bath 1 Glass Shower', type: 'shower-enclosure', roomId: 'bathroom1', position: [-5.48, 0, -0.55], rotationY: Math.PI },
    { id: 'cd_f_bath1_exhaust', name: 'Bath 1 Exhaust Fan', type: 'exhaust-fan', roomId: 'bathroom1', position: [-5.8, 0, -1.2], rotationY: Math.PI / 2, collidable: false },

    { id: 'cd_f_bath3_wc', name: 'Bath 3 Ceramic WC', type: 'toilet-bowl', roomId: 'bathroom3', position: [-1.76, 0, 2.58], rotationY: Math.PI / 2 },
    { id: 'cd_f_bath3_shower', name: 'Bath 3 Glass Shower', type: 'shower-enclosure', roomId: 'bathroom3', position: [-1.15, 0, 2.7], rotationY: 0 },
    { id: 'cd_f_bath3_exhaust', name: 'Bath 3 Exhaust Fan', type: 'exhaust-fan', roomId: 'bathroom3', position: [-1.45, 0, 3.1], rotationY: Math.PI, collidable: false },

    // --- PASSAGE, WASH, STORE ---
    { id: 'cd_f_passage_vanity', name: 'Passage Handwash Vanity', type: 'washbasin-vanity', roomId: 'passage', position: [-1.85, 0, 0.55], rotationY: Math.PI },
    { id: 'cd_f_wash_machine', name: 'Front-Load Washer', type: 'washing-machine', roomId: 'wash', position: [-1.15, 0, 4.5], rotationY: -Math.PI / 2 },
    { id: 'cd_f_store_shelves', name: 'Pantry Shelving Rack', type: 'store-shelving', roomId: 'store', position: [3.33, 0, 4.22], rotationY: 0 },

    // --- UPPER BALCONY ---
    { id: 'cd_f_balcony_c1', name: 'Balcony Chair West', type: 'balcony-chair', roomId: 'balcony', position: [0.55, 0, -4.35], rotationY: Math.PI / 2, duplicable: true, deletable: true },
    { id: 'cd_f_balcony_table', name: 'Balcony Bistro Table', type: 'balcony-table', roomId: 'balcony', position: [1.4, 0, -4.35], rotationY: 0, duplicable: true, deletable: true },
    { id: 'cd_f_balcony_c2', name: 'Balcony Chair East', type: 'balcony-chair', roomId: 'balcony', position: [2.25, 0, -4.35], rotationY: -Math.PI / 2, duplicable: true, deletable: true },
    { id: 'cd_f_balcony_plant', name: 'Balcony Planter', type: 'potted-plant', roomId: 'balcony', position: [3.95, 0, -4.45], rotationY: 0.2, duplicable: true, deletable: true },
  ],
  defaultCamera: {
    position: [10.4, 11.8, 12.6],
    target: [0.0, 0.35, 0.0],
  },
  walkthroughSpawn: {
    position: [3.35, 1.65, 2.5],
    yaw: 0.2,
  },
  cinematicTour: [
    { roomId: 'vestibule', title: 'Main Entrance Vestibule', subtitle: 'Entering the 3BHK suite from the lower-right foyer', position: [3.35, 1.75, 2.5], target: [4.2, 1.1, -0.8], durationSec: 4.5 },
    { roomId: 'living', title: 'Living Room & Puja', subtitle: 'Open-plan living lounge with balcony glazing & puja niche', position: [4.2, 1.75, 0.8], target: [4.6, 1.0, -2.5], durationSec: 4.5 },
    { roomId: 'dining', title: 'Dining & Kitchen', subtitle: 'Central dining hub opening onto the modular kitchen', position: [2.2, 1.75, 0.6], target: [0.8, 1.0, 3.6], durationSec: 4.5 },
    { roomId: 'bedroom1', title: 'Bedroom 1 (Master Suite)', subtitle: 'Lower-left master bedroom with private en-suite', position: [-1.4, 1.75, 0.4], target: [-4.6, 1.0, 1.8], durationSec: 4.5 },
    { roomId: 'bedroom2', title: 'Bedroom 2', subtitle: 'Upper-left suite with reading corner and en-suite Bath 2', position: [-1.4, 1.75, -0.8], target: [-2.8, 1.0, -3.0], durationSec: 4.5 },
    { roomId: 'bedroom3', title: 'Bedroom 3 & Upper Balcony', subtitle: 'Upper-middle bedroom connecting directly to the outdoor balcony', position: [0.2, 1.75, -1.6], target: [1.5, 1.0, -4.3], durationSec: 4.5 },
  ],
  defaultCustomization: createDefaultCustomization(),
};
