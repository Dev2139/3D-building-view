import {
  CameraBookmark,
  FurnitureConfig,
  FurnitureModification,
  GraphicsPresetId,
  PropertyCustomization,
} from '../types/property';

const STORAGE_PREFIX = 'atelier3d_v2';

export interface SavedPropertyProject {
  customization: PropertyCustomization;
  furnitureMods: Record<string, FurnitureModification>;
  addedFurniture: FurnitureConfig[];
  bookmarks: CameraBookmark[];
  savedAt: string;
}

export interface SavedGlobalPrefs {
  activePropertyId: string;
  graphicsPreset: GraphicsPresetId;
}

export function loadGlobalPrefs(): SavedGlobalPrefs | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}_global`);
    return raw ? (JSON.parse(raw) as SavedGlobalPrefs) : null;
  } catch {
    return null;
  }
}

export function saveGlobalPrefs(prefs: SavedGlobalPrefs): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}_global`, JSON.stringify(prefs));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function loadPropertyProject(propertyId: string): SavedPropertyProject | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}_prop_${propertyId}`);
    return raw ? (JSON.parse(raw) as SavedPropertyProject) : null;
  } catch {
    return null;
  }
}

export function savePropertyProject(
  propertyId: string,
  project: SavedPropertyProject
): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}_prop_${propertyId}`, JSON.stringify(project));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function clearPropertyProject(propertyId: string): void {
  try {
    localStorage.removeItem(`${STORAGE_PREFIX}_prop_${propertyId}`);
  } catch {
    // Ignore
  }
}
