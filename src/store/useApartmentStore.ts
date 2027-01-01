import { create } from 'zustand';
import {
  CameraBookmark,
  CutawayMode,
  FurnitureConfig,
  FurnitureModification,
  GraphicsPresetId,
  InteriorThemeId,
  LightingPresetId,
  PropertyCustomization,
  RoomCategory,
  Vec3,
  ViewMode,
} from '../types/property';
import {
  createDefaultCustomization,
  detectDefaultGraphicsPreset,
  INTERIOR_THEMES,
  LIGHTING_PRESETS,
} from '../data/materials';
import {
  DEFAULT_PROPERTY_ID,
  getPropertyById,
  getPropertyIdFromPath,
  getPropertyRoute,
  PROPERTIES,
} from '../data/properties';
import {
  clearPropertyProject,
  loadGlobalPrefs,
  loadPropertyProject,
  SavedPropertyProject,
  saveGlobalPrefs,
  savePropertyProject,
} from '../utils/storage';

export type ActiveOverlayPanel = 'none' | 'spaces' | 'settings' | 'more' | 'inspector';
export type SettingsSheetSnap = 'collapsed' | 'medium' | 'expanded';
export type StudioTab = 'materials' | 'themes' | 'lighting' | 'camera' | 'export';
export type TransformMode = 'translate' | 'rotate' | 'scale';

export interface ExportRequest {
  tick: number;
  kind: 'png' | 'jpeg' | 'transparent-png' | 'glb' | 'json';
  width: number;
  height: number;
}

interface HistorySnapshot {
  customization: PropertyCustomization;
  furnitureMods: Record<string, FurnitureModification>;
  addedFurniture: FurnitureConfig[];
}

function buildInitialPropertyStates() {
  const customizations: Record<string, PropertyCustomization> = {};
  const furnitureMods: Record<string, Record<string, FurnitureModification>> = {};
  const addedFurniture: Record<string, FurnitureConfig[]> = {};
  const bookmarks: Record<string, CameraBookmark[]> = {};

  for (const prop of PROPERTIES) {
    const saved = loadPropertyProject(prop.id);
    customizations[prop.id] = saved?.customization
      ? { ...createDefaultCustomization(), ...saved.customization }
      : { ...prop.defaultCustomization };
    furnitureMods[prop.id] = saved?.furnitureMods ?? {};
    addedFurniture[prop.id] = saved?.addedFurniture ?? [];
    bookmarks[prop.id] = saved?.bookmarks ?? [];
  }

  return { customizations, furnitureMods, addedFurniture, bookmarks };
}

const initialGlobal = loadGlobalPrefs();
const initialPropData = buildInitialPropertyStates();

interface ApartmentState {
  activePropertyId: string;
  isSwitchingProperty: boolean;
  viewMode: ViewMode;
  selectedRoomId: string | null;
  hoveredRoomId: string | null;
  selectedObjectId: string | null;
  transformMode: TransformMode;
  gridSnap: boolean;
  openDoors: Record<string, boolean>;
  interactiveStates: Record<string, boolean>;

  // Visibility & Cutaway
  showFurniture: boolean;
  showWalls: boolean;
  showCeiling: boolean;
  showLabels: boolean;
  cutawayMode: CutawayMode;
  dollhouseWallHeightScale: number;
  autoRotate: boolean;

  // Graphics & Rendering
  graphicsPreset: GraphicsPresetId;
  studioTab: StudioTab;

  // Per-property customizations & furniture modifications
  customizationsByProperty: Record<string, PropertyCustomization>;
  furnitureModsByProperty: Record<string, Record<string, FurnitureModification>>;
  addedFurnitureByProperty: Record<string, FurnitureConfig[]>;
  bookmarksByProperty: Record<string, CameraBookmark[]>;

  // Undo/Redo stacks for active property
  undoStack: HistorySnapshot[];
  redoStack: HistorySnapshot[];

  // Walkthrough & Cinematic Tour
  walkSpeed: number;
  headBobEnabled: boolean;
  walkPlayerPos: Vec3;
  walkPlayerYaw: number;
  cinematicPlaying: boolean;
  cinematicIndex: number;
  cinematicSpeed: number;

  // Measurement tool
  measurementPoints: Vec3[];
  measurementUnit: 'm' | 'ft';
  showWallLengths: boolean;

  // Camera action pulses & custom camera bookmark jump
  cameraResetTick: number;
  zoomStepRequest: { delta: number; tick: number } | null;
  customCameraTarget: { position: Vec3; target: Vec3; tick: number } | null;
  saveBookmarkRequestTick: number;
  exportRequest: ExportRequest | null;

  // Responsive UI state
  leftSidebarOpen: boolean;
  rightPanelOpen: boolean;
  activeDrawer: ActiveOverlayPanel;
  settingsSheetSnap: SettingsSheetSnap;
  viewportSize: { width: number; height: number };
  propertyPickerOpen: boolean;
  compareOpen: boolean;

  // Mobile walkthrough virtual joystick
  mobileMoveInput: { x: number; y: number };
  mobileLookDelta: { dx: number; dy: number; tick: number };

  // Actions
  switchProperty: (propertyId: string) => void;
  setViewMode: (mode: ViewMode) => void;
  selectRoom: (roomId: string | null) => void;
  selectCategory: (category: RoomCategory) => void;
  setHoveredRoom: (roomId: string | null) => void;
  selectObject: (objectId: string | null) => void;
  setTransformMode: (mode: TransformMode) => void;
  setGridSnap: (snap: boolean) => void;
  toggleDoor: (doorId: string) => void;
  toggleInteractiveState: (id: string, defaultValue?: boolean) => void;

  setShowFurniture: (show: boolean) => void;
  setShowWalls: (show: boolean) => void;
  setShowCeiling: (show: boolean) => void;
  setShowLabels: (show: boolean) => void;
  setCutawayMode: (mode: CutawayMode) => void;
  setDollhouseWallHeightScale: (scale: number) => void;
  setAutoRotate: (enabled: boolean) => void;
  setGraphicsPreset: (preset: GraphicsPresetId) => void;
  setStudioTab: (tab: StudioTab) => void;

  updateCustomization: (patch: Partial<PropertyCustomization>, recordHistory?: boolean) => void;
  applyTheme: (themeId: InteriorThemeId) => void;
  applyLightingPreset: (presetId: LightingPresetId) => void;
  toggleRoomLight: (roomId: string) => void;
  restoreDefaultDesign: () => void;

  modifyFurniture: (id: string, patch: FurnitureModification, recordHistory?: boolean) => void;
  duplicateFurniture: (id: string) => void;
  deleteFurniture: (id: string) => void;
  resetFurnitureObject: (id: string) => void;
  undo: () => void;
  redo: () => void;

  setWalkSpeed: (speed: number) => void;
  setHeadBobEnabled: (enabled: boolean) => void;
  setWalkPlayerPose: (pos: Vec3, yaw: number) => void;
  setCinematicPlaying: (playing: boolean) => void;
  setCinematicIndex: (idx: number) => void;
  setCinematicSpeed: (speed: number) => void;

  addMeasurementPoint: (pt: Vec3) => void;
  clearMeasurementPoints: () => void;
  setMeasurementUnit: (unit: 'm' | 'ft') => void;
  setShowWallLengths: (show: boolean) => void;

  triggerCameraReset: () => void;
  triggerZoom: (delta: number) => void;
  jumpToBookmark: (bookmark: CameraBookmark) => void;
  requestSaveBookmark: () => void;
  addCameraBookmark: (name: string, position: Vec3, target: Vec3) => void;
  deleteCameraBookmark: (id: string) => void;
  triggerExport: (req: Omit<ExportRequest, 'tick'>) => void;

  saveProjectNow: () => void;
  importProjectJson: (data: SavedPropertyProject) => void;

  setLeftSidebarOpen: (open: boolean) => void;
  setRightPanelOpen: (open: boolean) => void;
  setActiveDrawer: (panel: ActiveOverlayPanel) => void;
  toggleDrawer: (panel: Exclude<ActiveOverlayPanel, 'none'>) => void;
  closeAllDrawers: () => void;
  setSettingsSheetSnap: (snap: SettingsSheetSnap) => void;
  setViewportSize: (width: number, height: number) => void;
  setPropertyPickerOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setMobileMoveInput: (x: number, y: number) => void;
  addMobileLookDelta: (dx: number, dy: number) => void;
}

function persistActiveProperty(state: ApartmentState) {
  const id = state.activePropertyId;
  savePropertyProject(id, {
    customization: state.customizationsByProperty[id],
    furnitureMods: state.furnitureModsByProperty[id] ?? {},
    addedFurniture: state.addedFurnitureByProperty[id] ?? [],
    bookmarks: state.bookmarksByProperty[id] ?? [],
    savedAt: new Date().toISOString(),
  });
}

function snapshotOf(state: ApartmentState): HistorySnapshot {
  const id = state.activePropertyId;
  return {
    customization: structuredClone(state.customizationsByProperty[id]),
    furnitureMods: structuredClone(state.furnitureModsByProperty[id] ?? {}),
    addedFurniture: structuredClone(state.addedFurnitureByProperty[id] ?? []),
  };
}

export const useApartmentStore = create<ApartmentState>((set, get) => ({
  activePropertyId:
    (typeof window !== 'undefined' ? getPropertyIdFromPath(window.location.pathname) : null) ??
    initialGlobal?.activePropertyId ??
    DEFAULT_PROPERTY_ID,
  isSwitchingProperty: false,
  viewMode: 'isometric',
  selectedRoomId: null,
  hoveredRoomId: null,
  selectedObjectId: null,
  transformMode: 'translate',
  gridSnap: true,
  openDoors: {},
  interactiveStates: {},

  showFurniture: true,
  showWalls: true,
  showCeiling: false,
  showLabels: false,
  cutawayMode: 'smart-transparent',
  dollhouseWallHeightScale: 0.72,
  autoRotate: false,

  graphicsPreset: initialGlobal?.graphicsPreset ?? detectDefaultGraphicsPreset(),
  studioTab: 'materials',

  customizationsByProperty: initialPropData.customizations,
  furnitureModsByProperty: initialPropData.furnitureMods,
  addedFurnitureByProperty: initialPropData.addedFurniture,
  bookmarksByProperty: initialPropData.bookmarks,

  undoStack: [],
  redoStack: [],

  walkSpeed: 3.2,
  headBobEnabled: true,
  walkPlayerPos: getPropertyById(initialGlobal?.activePropertyId ?? DEFAULT_PROPERTY_ID).walkthroughSpawn.position,
  walkPlayerYaw: getPropertyById(initialGlobal?.activePropertyId ?? DEFAULT_PROPERTY_ID).walkthroughSpawn.yaw,
  cinematicPlaying: false,
  cinematicIndex: 0,
  cinematicSpeed: 1.0,

  measurementPoints: [],
  measurementUnit: 'ft',
  showWallLengths: false,

  cameraResetTick: 0,
  zoomStepRequest: null,
  customCameraTarget: null,
  saveBookmarkRequestTick: 0,
  exportRequest: null,

  leftSidebarOpen: true,
  rightPanelOpen: true,
  activeDrawer: 'none',
  settingsSheetSnap: 'medium',
  viewportSize: { width: 1280, height: 720 },
  propertyPickerOpen: false,
  compareOpen: false,

  mobileMoveInput: { x: 0, y: 0 },
  mobileLookDelta: { dx: 0, dy: 0, tick: 0 },

  switchProperty: (propertyId) => {
    const prop = getPropertyById(propertyId);
    set({ isSwitchingProperty: true });
    saveGlobalPrefs({ activePropertyId: prop.id, graphicsPreset: get().graphicsPreset });
    if (typeof window !== 'undefined') {
      const targetRoute = getPropertyRoute(prop.id);
      if (window.location.pathname !== targetRoute) {
        window.history.pushState({ propertyId: prop.id }, '', targetRoute);
      }
    }

    setTimeout(() => {
      set((state) => ({
        activePropertyId: prop.id,
        isSwitchingProperty: false,
        selectedRoomId: null,
        hoveredRoomId: null,
        selectedObjectId: null,
        openDoors: {},
        interactiveStates: {},
        measurementPoints: [],
        cinematicPlaying: false,
        cinematicIndex: 0,
        undoStack: [],
        redoStack: [],
        walkPlayerPos: prop.walkthroughSpawn.position,
        walkPlayerYaw: prop.walkthroughSpawn.yaw,
        cameraResetTick: state.cameraResetTick + 1,
        propertyPickerOpen: false,
      }));
    }, 180);
  },

  setViewMode: (mode) =>
    set((state) => ({
      viewMode: mode,
      selectedRoomId: mode === 'walkthrough' || mode === 'cinematic' ? null : state.selectedRoomId,
      selectedObjectId: mode === 'walkthrough' || mode === 'cinematic' || mode === 'measurement' ? null : state.selectedObjectId,
      showCeiling:
        mode === 'walkthrough'
          ? true
          : mode === 'isometric' || mode === 'top' || mode === 'dollhouse' || mode === 'exploded'
          ? false
          : state.showCeiling,
      autoRotate: mode === 'isometric' ? state.autoRotate : false,
      cinematicPlaying: mode === 'cinematic',
      cinematicIndex: mode === 'cinematic' ? 0 : state.cinematicIndex,
      activeDrawer: mode === 'walkthrough' || mode === 'cinematic' ? 'none' : state.activeDrawer,
    })),

  selectRoom: (roomId) =>
    set((state) => ({
      selectedRoomId: roomId,
      viewMode:
        roomId && (state.viewMode === 'plan2d' || state.viewMode === 'walkthrough' || state.viewMode === 'cinematic')
          ? 'isometric'
          : state.viewMode,
      autoRotate: false,
    })),

  selectCategory: (category) => {
    const prop = getPropertyById(get().activePropertyId);
    const match = prop.rooms.find((r) => r.category === category);
    if (match) {
      get().selectRoom(match.id);
    }
  },

  setHoveredRoom: (roomId) => set({ hoveredRoomId: roomId }),

  selectObject: (objectId) =>
    set((state) => ({
      selectedObjectId: objectId,
      autoRotate: objectId ? false : state.autoRotate,
    })),

  setTransformMode: (transformMode) => set({ transformMode }),
  setGridSnap: (gridSnap) => set({ gridSnap }),

  toggleDoor: (doorId) =>
    set((state) => ({
      openDoors: {
        ...state.openDoors,
        [doorId]: !state.openDoors[doorId],
      },
    })),

  toggleInteractiveState: (id, defaultValue = false) =>
    set((state) => {
      const current = state.interactiveStates[id] ?? defaultValue;
      return {
        interactiveStates: {
          ...state.interactiveStates,
          [id]: !current,
        },
      };
    }),

  setShowFurniture: (showFurniture) => set({ showFurniture }),
  setShowWalls: (showWalls) => set({ showWalls }),
  setShowCeiling: (showCeiling) => set({ showCeiling }),
  setShowLabels: (showLabels) => set({ showLabels }),
  setCutawayMode: (cutawayMode) => set({ cutawayMode }),
  setDollhouseWallHeightScale: (dollhouseWallHeightScale) =>
    set({ dollhouseWallHeightScale: Math.max(0.35, Math.min(1, dollhouseWallHeightScale)) }),
  setAutoRotate: (autoRotate) => set({ autoRotate }),

  setGraphicsPreset: (graphicsPreset) => {
    saveGlobalPrefs({ activePropertyId: get().activePropertyId, graphicsPreset });
    set({ graphicsPreset });
  },

  setStudioTab: (studioTab) => set({ studioTab }),

  updateCustomization: (patch, recordHistory = true) => {
    set((state) => {
      const id = state.activePropertyId;
      const undoStack = recordHistory
        ? [...state.undoStack.slice(-19), snapshotOf(state)]
        : state.undoStack;
      const next: ApartmentState = {
        ...state,
        undoStack,
        redoStack: recordHistory ? [] : state.redoStack,
        customizationsByProperty: {
          ...state.customizationsByProperty,
          [id]: {
            ...state.customizationsByProperty[id],
            ...patch,
          },
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  applyTheme: (themeId) => {
    const theme = INTERIOR_THEMES.find((t) => t.id === themeId);
    if (!theme) return;
    get().updateCustomization({
      themeId,
      roomWallMaterials: {},
      roomFloorMaterials: {},
      ...theme.patch,
    });
  },

  applyLightingPreset: (presetId) => {
    const preset = LIGHTING_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    get().updateCustomization({
      lightingPreset: preset.id,
      sunAzimuth: preset.sunAzimuth,
      sunElevation: preset.sunElevation,
      sunIntensity: preset.sunIntensity,
      ambientIntensity: preset.ambientIntensity,
      interiorIntensity: preset.interiorIntensity,
      shadowIntensity: preset.shadowIntensity,
      exposure: preset.exposure,
      colorTemperature: preset.colorTemperature,
    });
  },

  toggleRoomLight: (roomId) => {
    const current = get().customizationsByProperty[get().activePropertyId]?.roomLights ?? {};
    const isCurrentlyOn = current[roomId] ?? true;
    get().updateCustomization(
      {
        roomLights: {
          ...current,
          [roomId]: !isCurrentlyOn,
        },
      },
      false
    );
  },

  restoreDefaultDesign: () => {
    const id = get().activePropertyId;
    const prop = getPropertyById(id);
    clearPropertyProject(id);
    set((state) => ({
      undoStack: [...state.undoStack.slice(-19), snapshotOf(state)],
      redoStack: [],
      customizationsByProperty: {
        ...state.customizationsByProperty,
        [id]: { ...prop.defaultCustomization },
      },
      furnitureModsByProperty: {
        ...state.furnitureModsByProperty,
        [id]: {},
      },
      addedFurnitureByProperty: {
        ...state.addedFurnitureByProperty,
        [id]: [],
      },
      selectedObjectId: null,
    }));
  },

  modifyFurniture: (objId, patch, recordHistory = true) => {
    set((state) => {
      const propId = state.activePropertyId;
      const undoStack = recordHistory
        ? [...state.undoStack.slice(-19), snapshotOf(state)]
        : state.undoStack;
      const prevMods = state.furnitureModsByProperty[propId] ?? {};
      const next: ApartmentState = {
        ...state,
        undoStack,
        redoStack: recordHistory ? [] : state.redoStack,
        furnitureModsByProperty: {
          ...state.furnitureModsByProperty,
          [propId]: {
            ...prevMods,
            [objId]: {
              ...prevMods[objId],
              ...patch,
            },
          },
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  duplicateFurniture: (objId) => {
    const state = get();
    const prop = getPropertyById(state.activePropertyId);
    const allItems = [
      ...prop.furniture,
      ...(state.addedFurnitureByProperty[prop.id] ?? []),
    ];
    const source = allItems.find((f) => f.id === objId);
    if (!source) return;

    const mod = state.furnitureModsByProperty[prop.id]?.[objId];
    const basePos = mod?.position ?? source.position;
    const newId = `${source.id}_copy_${Date.now().toString(36)}`;
    const copy: FurnitureConfig = {
      ...source,
      id: newId,
      name: `${source.name} (Copy)`,
      position: [basePos[0] + 0.45, basePos[1], basePos[2] + 0.45],
      rotationY: mod?.rotationY ?? source.rotationY,
      scale: mod?.scale ?? source.scale,
      color: mod?.color ?? source.color,
      materialId: mod?.materialId ?? source.materialId,
      duplicable: true,
      deletable: true,
    };

    set((s) => {
      const next: ApartmentState = {
        ...s,
        undoStack: [...s.undoStack.slice(-19), snapshotOf(s)],
        redoStack: [],
        selectedObjectId: newId,
        addedFurnitureByProperty: {
          ...s.addedFurnitureByProperty,
          [prop.id]: [...(s.addedFurnitureByProperty[prop.id] ?? []), copy],
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  deleteFurniture: (objId) => {
    const state = get();
    const propId = state.activePropertyId;
    const isAdded = (state.addedFurnitureByProperty[propId] ?? []).some((f) => f.id === objId);

    set((s) => {
      const next: ApartmentState = {
        ...s,
        undoStack: [...s.undoStack.slice(-19), snapshotOf(s)],
        redoStack: [],
        selectedObjectId: s.selectedObjectId === objId ? null : s.selectedObjectId,
        addedFurnitureByProperty: isAdded
          ? {
              ...s.addedFurnitureByProperty,
              [propId]: (s.addedFurnitureByProperty[propId] ?? []).filter((f) => f.id !== objId),
            }
          : s.addedFurnitureByProperty,
        furnitureModsByProperty: isAdded
          ? s.furnitureModsByProperty
          : {
              ...s.furnitureModsByProperty,
              [propId]: {
                ...(s.furnitureModsByProperty[propId] ?? {}),
                [objId]: {
                  ...(s.furnitureModsByProperty[propId]?.[objId] ?? {}),
                  hidden: true,
                },
              },
            },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  resetFurnitureObject: (objId) => {
    const propId = get().activePropertyId;
    set((s) => {
      const prevMods = { ...(s.furnitureModsByProperty[propId] ?? {}) };
      delete prevMods[objId];
      const next: ApartmentState = {
        ...s,
        undoStack: [...s.undoStack.slice(-19), snapshotOf(s)],
        redoStack: [],
        furnitureModsByProperty: {
          ...s.furnitureModsByProperty,
          [propId]: prevMods,
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  undo: () => {
    set((s) => {
      if (s.undoStack.length === 0) return s;
      const propId = s.activePropertyId;
      const target = s.undoStack[s.undoStack.length - 1];
      const currentSnap = snapshotOf(s);
      const next: ApartmentState = {
        ...s,
        undoStack: s.undoStack.slice(0, -1),
        redoStack: [...s.redoStack, currentSnap],
        customizationsByProperty: {
          ...s.customizationsByProperty,
          [propId]: target.customization,
        },
        furnitureModsByProperty: {
          ...s.furnitureModsByProperty,
          [propId]: target.furnitureMods,
        },
        addedFurnitureByProperty: {
          ...s.addedFurnitureByProperty,
          [propId]: target.addedFurniture,
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  redo: () => {
    set((s) => {
      if (s.redoStack.length === 0) return s;
      const propId = s.activePropertyId;
      const target = s.redoStack[s.redoStack.length - 1];
      const currentSnap = snapshotOf(s);
      const next: ApartmentState = {
        ...s,
        redoStack: s.redoStack.slice(0, -1),
        undoStack: [...s.undoStack, currentSnap],
        customizationsByProperty: {
          ...s.customizationsByProperty,
          [propId]: target.customization,
        },
        furnitureModsByProperty: {
          ...s.furnitureModsByProperty,
          [propId]: target.furnitureMods,
        },
        addedFurnitureByProperty: {
          ...s.addedFurnitureByProperty,
          [propId]: target.addedFurniture,
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  setWalkSpeed: (walkSpeed) => set({ walkSpeed }),
  setHeadBobEnabled: (headBobEnabled) => set({ headBobEnabled }),
  setWalkPlayerPose: (walkPlayerPos, walkPlayerYaw) => set({ walkPlayerPos, walkPlayerYaw }),
  setCinematicPlaying: (cinematicPlaying) => set({ cinematicPlaying }),
  setCinematicIndex: (cinematicIndex) => set({ cinematicIndex }),
  setCinematicSpeed: (cinematicSpeed) => set({ cinematicSpeed }),

  addMeasurementPoint: (pt) =>
    set((s) => ({
      measurementPoints: s.measurementPoints.length >= 2 ? [pt] : [...s.measurementPoints, pt],
    })),
  clearMeasurementPoints: () => set({ measurementPoints: [] }),
  setMeasurementUnit: (measurementUnit) => set({ measurementUnit }),
  setShowWallLengths: (showWallLengths) => set({ showWallLengths }),

  triggerCameraReset: () =>
    set((state) => ({
      selectedRoomId: null,
      selectedObjectId: null,
      autoRotate: false,
      cameraResetTick: state.cameraResetTick + 1,
    })),

  triggerZoom: (delta) =>
    set((state) => ({
      zoomStepRequest: { delta, tick: (state.zoomStepRequest?.tick ?? 0) + 1 },
    })),

  jumpToBookmark: (bookmark) =>
    set((state) => ({
      viewMode: 'isometric',
      selectedRoomId: null,
      autoRotate: false,
      customCameraTarget: {
        position: bookmark.position,
        target: bookmark.target,
        tick: (state.customCameraTarget?.tick ?? 0) + 1,
      },
    })),

  requestSaveBookmark: () =>
    set((s) => ({ saveBookmarkRequestTick: s.saveBookmarkRequestTick + 1 })),

  addCameraBookmark: (name, position, target) => {
    set((s) => {
      const propId = s.activePropertyId;
      const bm: CameraBookmark = {
        id: `bm_${Date.now().toString(36)}`,
        name,
        position,
        target,
      };
      const next: ApartmentState = {
        ...s,
        bookmarksByProperty: {
          ...s.bookmarksByProperty,
          [propId]: [...(s.bookmarksByProperty[propId] ?? []), bm],
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  deleteCameraBookmark: (id) => {
    set((s) => {
      const propId = s.activePropertyId;
      const next: ApartmentState = {
        ...s,
        bookmarksByProperty: {
          ...s.bookmarksByProperty,
          [propId]: (s.bookmarksByProperty[propId] ?? []).filter((b) => b.id !== id),
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

  triggerExport: (req) =>
    set((s) => ({
      exportRequest: {
        ...req,
        tick: (s.exportRequest?.tick ?? 0) + 1,
      },
    })),

  saveProjectNow: () => persistActiveProperty(get()),

  importProjectJson: (data) => {
    const propId = get().activePropertyId;
    set((s) => {
      const next: ApartmentState = {
        ...s,
        undoStack: [...s.undoStack.slice(-19), snapshotOf(s)],
        redoStack: [],
        customizationsByProperty: {
          ...s.customizationsByProperty,
          [propId]: { ...createDefaultCustomization(), ...data.customization },
        },
        furnitureModsByProperty: {
          ...s.furnitureModsByProperty,
          [propId]: data.furnitureMods ?? {},
        },
        addedFurnitureByProperty: {
          ...s.addedFurnitureByProperty,
          [propId]: data.addedFurniture ?? [],
        },
        bookmarksByProperty: {
          ...s.bookmarksByProperty,
          [propId]: data.bookmarks ?? [],
        },
      };
      persistActiveProperty(next);
      return next;
    });
  },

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
  setPropertyPickerOpen: (propertyPickerOpen) => set({ propertyPickerOpen }),
  setCompareOpen: (compareOpen) => set({ compareOpen }),
  setMobileMoveInput: (x, y) => set({ mobileMoveInput: { x, y } }),
  addMobileLookDelta: (dx, dy) =>
    set((state) => ({
      mobileLookDelta: { dx, dy, tick: state.mobileLookDelta.tick + 1 },
    })),
}));
