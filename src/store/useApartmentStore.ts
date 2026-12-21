import { create } from 'zustand';
import { FloorMaterialType, RoomCategory } from '../data/floorPlan';

export type ViewMode = 'isometric' | 'top' | 'plan2d' | 'walkthrough';
export type ActiveOverlayPanel = 'none' | 'spaces' | 'settings' | 'more';
export type SettingsSheetSnap = 'collapsed' | 'medium' | 'expanded';

export interface WallColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface FloorStyleOption {
  id: string;
  name: string;
  livingFloor: FloorMaterialType;
  bedroomFloor: FloorMaterialType;
  swatch: string;
}

export const WALL_COLOR_OPTIONS: WallColorOption[] = [
  { id: 'warm-white', name: 'Warm Chalk', hex: '#f4efe6' },
  { id: 'alabaster', name: 'Alabaster', hex: '#f8f6f2' },
  { id: 'greige', name: 'Soft Greige', hex: '#e4ddd2' },
  { id: 'sage-mist', name: 'Sage Mist', hex: '#dde4dc' },
  { id: 'sandstone', name: 'Sandstone', hex: '#ebe0cf' },
  { id: 'slate-wash', name: 'Cool Slate', hex: '#e3e7ea' },
];

export const FLOOR_STYLE_OPTIONS: FloorStyleOption[] = [
  {
    id: 'signature',
    name: 'Marble + Oak',
    livingFloor: 'marble-beige',
    bedroomFloor: 'wood-oak',
    swatch: '#d9cfc0',
  },
  {
    id: 'all-oak',
    name: 'Natural Oak',
    livingFloor: 'wood-oak',
    bedroomFloor: 'wood-oak',
    swatch: '#c8ab86',
  },
  {
    id: 'walnut-luxury',
    name: 'Marble + Walnut',
    livingFloor: 'marble-beige',
    bedroomFloor: 'wood-walnut',
    swatch: '#7c5b41',
  },
  {
    id: 'modern-terrazzo',
    name: 'Terrazzo + Oak',
    livingFloor: 'terrazzo',
    bedroomFloor: 'wood-oak',
    swatch: '#cbc8c2',
  },
];

interface ApartmentState {
  viewMode: ViewMode;
  selectedRoomId: string | null;
  hoveredRoomId: string | null;
  openDoors: Record<string, boolean>;

  // Visibility toggles
  showFurniture: boolean;
  showWalls: boolean;
  showCeiling: boolean;
  showLabels: boolean;
  smartWallCutaway: boolean;
  autoRotate: boolean;

  // Materials & Lighting
  wallColor: string;
  floorStyleId: string;
  lightingMode: 'day' | 'night';
  lightingIntensity: number;

  // Camera action pulses
  cameraResetTick: number;
  zoomStepRequest: { delta: number; tick: number } | null;
  screenshotTick: number;

  // Responsive UI panels:
  // - Desktop (>=1280px): independent collapsible left & right columns
  // - Tablet/Mobile (<1280px): mutually exclusive drawer / bottom sheet
  leftSidebarOpen: boolean;
  rightPanelOpen: boolean;
  activeDrawer: ActiveOverlayPanel;
  settingsSheetSnap: SettingsSheetSnap;
  viewportSize: { width: number; height: number };

  // Mobile walkthrough virtual joystick
  mobileMoveInput: { x: number; y: number };
  mobileLookDelta: { dx: number; dy: number; tick: number };

  // Actions
  setViewMode: (mode: ViewMode) => void;
  selectRoom: (roomId: string | null) => void;
  selectCategory: (category: RoomCategory) => void;
  setHoveredRoom: (roomId: string | null) => void;
  toggleDoor: (doorId: string) => void;
  setShowFurniture: (show: boolean) => void;
  setShowWalls: (show: boolean) => void;
  setShowCeiling: (show: boolean) => void;
  setShowLabels: (show: boolean) => void;
  setSmartWallCutaway: (enabled: boolean) => void;
  setAutoRotate: (enabled: boolean) => void;
  setWallColor: (hex: string) => void;
  setFloorStyleId: (id: string) => void;
  setLightingMode: (mode: 'day' | 'night') => void;
  setLightingIntensity: (val: number) => void;
  triggerCameraReset: () => void;
  triggerZoom: (delta: number) => void;
  triggerScreenshot: () => void;
  setLeftSidebarOpen: (open: boolean) => void;
  setRightPanelOpen: (open: boolean) => void;
  setActiveDrawer: (panel: ActiveOverlayPanel) => void;
  toggleDrawer: (panel: Exclude<ActiveOverlayPanel, 'none'>) => void;
  closeAllDrawers: () => void;
  setSettingsSheetSnap: (snap: SettingsSheetSnap) => void;
  setViewportSize: (width: number, height: number) => void;
  setMobileMoveInput: (x: number, y: number) => void;
  addMobileLookDelta: (dx: number, dy: number) => void;
}

const CATEGORY_DEFAULT_ROOM: Record<RoomCategory, string> = {
  living: 'living',
  bedroom1: 'bedroom1',
  bedroom2: 'bedroom2',
  kitchen: 'kitchen',
  dining: 'dining',
  bathrooms: 'bathroom1',
  balcony: 'balcony',
  utility: 'passage',
};

export const useApartmentStore = create<ApartmentState>((set) => ({
  viewMode: 'isometric',
  selectedRoomId: null,
  hoveredRoomId: null,
  openDoors: {},

  showFurniture: true,
  showWalls: true,
  showCeiling: false,
  showLabels: true,
  smartWallCutaway: true,
  autoRotate: false,

  wallColor: WALL_COLOR_OPTIONS[0].hex,
  floorStyleId: FLOOR_STYLE_OPTIONS[0].id,
  lightingMode: 'day',
  lightingIntensity: 1.0,

  cameraResetTick: 0,
  zoomStepRequest: null,
  screenshotTick: 0,

  leftSidebarOpen: true,
  rightPanelOpen: true,
  activeDrawer: 'none',
  settingsSheetSnap: 'medium',
  viewportSize: { width: 1280, height: 720 },

  mobileMoveInput: { x: 0, y: 0 },
  mobileLookDelta: { dx: 0, dy: 0, tick: 0 },

  setViewMode: (mode) =>
    set((state) => ({
      viewMode: mode,
      selectedRoomId: mode === 'walkthrough' ? null : state.selectedRoomId,
      showCeiling:
        mode === 'walkthrough'
          ? true
          : mode === 'isometric' || mode === 'top'
          ? false
          : state.showCeiling,
      autoRotate: mode === 'isometric' ? state.autoRotate : false,
      activeDrawer: mode === 'walkthrough' ? 'none' : state.activeDrawer,
    })),

  selectRoom: (roomId) =>
    set((state) => ({
      selectedRoomId: roomId,
      viewMode:
        roomId && (state.viewMode === 'plan2d' || state.viewMode === 'walkthrough')
          ? 'isometric'
          : state.viewMode,
      autoRotate: false,
    })),

  selectCategory: (category) =>
    set((state) => ({
      selectedRoomId: CATEGORY_DEFAULT_ROOM[category],
      viewMode:
        state.viewMode === 'plan2d' || state.viewMode === 'walkthrough'
          ? 'isometric'
          : state.viewMode,
      autoRotate: false,
    })),

  setHoveredRoom: (roomId) => set({ hoveredRoomId: roomId }),

  toggleDoor: (doorId) =>
    set((state) => ({
      openDoors: {
        ...state.openDoors,
        [doorId]: !state.openDoors[doorId],
      },
    })),

  setShowFurniture: (showFurniture) => set({ showFurniture }),
  setShowWalls: (showWalls) => set({ showWalls }),
  setShowCeiling: (showCeiling) => set({ showCeiling }),
  setShowLabels: (showLabels) => set({ showLabels }),
  setSmartWallCutaway: (smartWallCutaway) => set({ smartWallCutaway }),
  setAutoRotate: (autoRotate) => set({ autoRotate }),
  setWallColor: (wallColor) => set({ wallColor }),
  setFloorStyleId: (floorStyleId) => set({ floorStyleId }),
  setLightingMode: (lightingMode) => set({ lightingMode }),
  setLightingIntensity: (lightingIntensity) => set({ lightingIntensity }),

  triggerCameraReset: () =>
    set((state) => ({
      selectedRoomId: null,
      autoRotate: false,
      cameraResetTick: state.cameraResetTick + 1,
    })),

  triggerZoom: (delta) =>
    set((state) => ({
      zoomStepRequest: { delta, tick: (state.zoomStepRequest?.tick ?? 0) + 1 },
    })),

  triggerScreenshot: () =>
    set((state) => ({
      screenshotTick: state.screenshotTick + 1,
    })),

  setLeftSidebarOpen: (leftSidebarOpen) => set({ leftSidebarOpen }),
  setRightPanelOpen: (rightPanelOpen) => set({ rightPanelOpen }),

  setActiveDrawer: (activeDrawer) =>
    set((state) => ({
      activeDrawer,
      settingsSheetSnap:
        activeDrawer === 'settings' && state.settingsSheetSnap === 'collapsed'
          ? 'medium'
          : state.settingsSheetSnap,
    })),

  toggleDrawer: (panel) =>
    set((state) => ({
      activeDrawer: state.activeDrawer === panel ? 'none' : panel,
      settingsSheetSnap:
        panel === 'settings' && state.activeDrawer !== 'settings'
          ? 'medium'
          : state.settingsSheetSnap,
    })),

  closeAllDrawers: () => set({ activeDrawer: 'none' }),
  setSettingsSheetSnap: (settingsSheetSnap) => set({ settingsSheetSnap }),
  setViewportSize: (width, height) => set({ viewportSize: { width, height } }),
  setMobileMoveInput: (x, y) => set({ mobileMoveInput: { x, y } }),
  addMobileLookDelta: (dx, dy) =>
    set((state) => ({
      mobileLookDelta: { dx, dy, tick: state.mobileLookDelta.tick + 1 },
    })),
}));
