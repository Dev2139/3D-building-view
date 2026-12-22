import React, { useRef, useState } from 'react';
import {
  BookmarkPlus,
  Camera,
  Download,
  FileJson,
  FolderOpen,
  Lightbulb,
  Palette,
  Redo2,
  RotateCcw,
  Save,
  Sparkles,
  Sun,
  Trash2,
  Undo2,
  Video,
} from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import {
  COLOR_PALETTES,
  COUNTERTOP_MATERIALS,
  FLOOR_MATERIALS,
  FURNITURE_MATERIALS,
  GRAPHICS_PRESETS,
  INTERIOR_THEMES,
  LIGHTING_PRESETS,
  WALL_MATERIALS,
} from '../../data/materials';
import {
  CutawayMode,
  FloorMaterialId,
  FurnitureMaterialId,
  GraphicsPresetId,
  ViewMode,
  WallMaterialId,
} from '../../types/property';
import { StudioTab, useApartmentStore } from '../../store/useApartmentStore';
import { SavedPropertyProject } from '../../utils/storage';

export const StudioSettingsContent: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const studioTab = useApartmentStore((s) => s.studioTab);
  const setStudioTab = useApartmentStore((s) => s.setStudioTab);

  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);
  const setGraphicsPreset = useApartmentStore((s) => s.setGraphicsPreset);
  const cutawayMode = useApartmentStore((s) => s.cutawayMode);
  const setCutawayMode = useApartmentStore((s) => s.setCutawayMode);
  const showFurniture = useApartmentStore((s) => s.showFurniture);
  const showWalls = useApartmentStore((s) => s.showWalls);
  const showCeiling = useApartmentStore((s) => s.showCeiling);
  const showLabels = useApartmentStore((s) => s.showLabels);
  const dollhouseWallHeightScale = useApartmentStore((s) => s.dollhouseWallHeightScale);
  const headBobEnabled = useApartmentStore((s) => s.headBobEnabled);
  const setShowFurniture = useApartmentStore((s) => s.setShowFurniture);
  const setShowWalls = useApartmentStore((s) => s.setShowWalls);
  const setShowCeiling = useApartmentStore((s) => s.setShowCeiling);
  const setShowLabels = useApartmentStore((s) => s.setShowLabels);
  const setDollhouseWallHeightScale = useApartmentStore((s) => s.setDollhouseWallHeightScale);
  const setHeadBobEnabled = useApartmentStore((s) => s.setHeadBobEnabled);

  const customization = useApartmentStore(
    (s) => s.customizationsByProperty[activePropertyId]
  );
  const bookmarks = useApartmentStore(
    (s) => s.bookmarksByProperty[activePropertyId] ?? []
  );
  const undoCount = useApartmentStore((s) => s.undoStack.length);
  const redoCount = useApartmentStore((s) => s.redoStack.length);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const measurementUnit = useApartmentStore((s) => s.measurementUnit);
  const showWallLengths = useApartmentStore((s) => s.showWallLengths);

  const updateCustomization = useApartmentStore((s) => s.updateCustomization);
  const applyTheme = useApartmentStore((s) => s.applyTheme);
  const applyLightingPreset = useApartmentStore((s) => s.applyLightingPreset);
  const toggleRoomLight = useApartmentStore((s) => s.toggleRoomLight);
  const restoreDefaultDesign = useApartmentStore((s) => s.restoreDefaultDesign);
  const undo = useApartmentStore((s) => s.undo);
  const redo = useApartmentStore((s) => s.redo);

  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const requestSaveBookmark = useApartmentStore((s) => s.requestSaveBookmark);
  const jumpToBookmark = useApartmentStore((s) => s.jumpToBookmark);
  const deleteCameraBookmark = useApartmentStore((s) => s.deleteCameraBookmark);
  const setMeasurementUnit = useApartmentStore((s) => s.setMeasurementUnit);
  const setShowWallLengths = useApartmentStore((s) => s.setShowWallLengths);
  const triggerExport = useApartmentStore((s) => s.triggerExport);
  const saveProjectNow = useApartmentStore((s) => s.saveProjectNow);
  const importProjectJson = useApartmentStore((s) => s.importProjectJson);

  const [scopeRoomId, setScopeRoomId] = useState<string>('global');
  const [exportRes, setExportRes] = useState<'hd' | '2k' | '4k' | '8k'>('2k');
  const [exportFmt, setExportFmt] = useState<'png' | 'jpeg' | 'transparent-png'>('png');
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const property = getPropertyById(activePropertyId);
  const custom = customization ?? property.defaultCustomization;

  const tabs: { id: StudioTab; label: string; icon: React.ReactNode }[] = [
    { id: 'materials', label: 'Design', icon: <Palette className="h-3.5 w-3.5" /> },
    { id: 'themes', label: 'Themes', icon: <Sparkles className="h-3.5 w-3.5" /> },
    { id: 'lighting', label: 'Light', icon: <Sun className="h-3.5 w-3.5" /> },
    { id: 'camera', label: 'Views', icon: <Video className="h-3.5 w-3.5" /> },
    { id: 'export', label: 'Export', icon: <Download className="h-3.5 w-3.5" /> },
  ];

  const notify = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 2200);
  };

  const resMap = {
    hd: { w: 1920, h: 1080, label: 'HD 1920×1080' },
    '2k': { w: 2560, h: 1440, label: '2K 2560×1440' },
    '4k': { w: 3840, h: 2160, label: '4K 3840×2160' },
    '8k': { w: 7680, h: 4320, label: '8K 7680×4320' },
  };

  return (
    <div className="space-y-4">
      {/* Studio Sub-Navigation + Undo/Redo Bar */}
      <div className="space-y-2">
        <div
          role="tablist"
          aria-label="Studio Sections"
          className="grid grid-cols-5 gap-1 rounded-xl bg-stone-100 p-1"
        >
          {tabs.map((t) => {
            const active = studioTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStudioTab(t.id)}
                className={`flex min-h-[36px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[10px] font-semibold transition ${
                  active
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={undoCount === 0}
              onClick={undo}
              title="Undo"
              aria-label="Undo change"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 text-[11px] font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40"
            >
              <Undo2 className="h-3.5 w-3.5" />
              <span>Undo</span>
            </button>
            <button
              type="button"
              disabled={redoCount === 0}
              onClick={redo}
              title="Redo"
              aria-label="Redo change"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 text-[11px] font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40"
            >
              <Redo2 className="h-3.5 w-3.5" />
              <span>Redo</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              restoreDefaultDesign();
              notify('Restored original design');
            }}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 text-[11px] font-medium text-stone-600 hover:bg-stone-100"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {saveToast && (
        <div className="rounded-xl bg-stone-900 px-3 py-1.5 text-center text-[11px] font-medium text-amber-300">
          {saveToast}
        </div>
      )}

      {/* TAB 1: DESIGN, MATERIALS & GRAPHICS */}
      {studioTab === 'materials' && (
        <div className="space-y-5">
          {/* Graphics Quality Preset */}
          <section>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Graphics Quality
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {(['performance', 'balanced', 'high', 'ultra'] as GraphicsPresetId[]).map((pid) => {
                const g = GRAPHICS_PRESETS[pid];
                const active = graphicsPreset === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGraphicsPreset(pid)}
                    className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                      active
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <div>{g.name}</div>
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] text-stone-500">
              {GRAPHICS_PRESETS[graphicsPreset].description}
            </p>
          </section>

          {/* Smart Cutaway & Visibility */}
          <section>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Cutaway & Layers
            </h3>
            <select
              aria-label="Wall Cutaway Mode"
              value={cutawayMode}
              onChange={(e) => setCutawayMode(e.target.value as CutawayMode)}
              className="mb-2.5 h-10 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-stone-800"
            >
              <option value="smart-transparent">Smart Transparent Walls</option>
              <option value="camera-hide">Camera-Facing Wall Hiding</option>
              <option value="half-height">Half-Height Cutaway Walls</option>
              <option value="full-walls">Full Height Solid Walls</option>
              <option value="furniture-only">Furniture-Only View</option>
              <option value="structure-only">Structure-Only View</option>
            </select>

            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: 'Furniture', val: showFurniture, set: setShowFurniture },
                { label: 'Walls', val: showWalls, set: setShowWalls },
                { label: 'Ceiling', val: showCeiling, set: setShowCeiling },
                { label: 'Labels', val: showLabels, set: setShowLabels },
                { label: 'Head Bob', val: headBobEnabled, set: setHeadBobEnabled },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  role="switch"
                  aria-checked={t.val}
                  onClick={() => t.set(!t.val)}
                  className={`flex min-h-[38px] items-center justify-between rounded-xl border px-2.5 text-xs font-medium transition ${
                    t.val
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-700'
                  }`}
                >
                  <span>{t.label}</span>
                  <span className="text-[10px] opacity-80">{t.val ? 'ON' : 'OFF'}</span>
                </button>
              ))}
            </div>

            {viewMode === 'dollhouse' && (
              <div className="mt-2.5 rounded-xl border border-stone-200 bg-stone-50 p-2.5">
                <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-stone-700">
                  <span>Dollhouse Cutaway Wall Height</span>
                  <span>{Math.round(dollhouseWallHeightScale * 100)}%</span>
                </div>
                <input
                  type="range"
                  aria-label="Dollhouse wall height"
                  min={0.38}
                  max={1}
                  step={0.04}
                  value={dollhouseWallHeightScale}
                  onChange={(e) => setDollhouseWallHeightScale(parseFloat(e.target.value))}
                  className="w-full accent-stone-900"
                />
              </div>
            )}
          </section>

          {/* Scope Selector: Global or Per-Room */}
          <section>
            <label
              htmlFor="material-room-scope"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-stone-500"
            >
              Customization Scope
            </label>
            <select
              id="material-room-scope"
              value={scopeRoomId}
              onChange={(e) => setScopeRoomId(e.target.value)}
              className="h-10 w-full rounded-xl border border-stone-200 bg-amber-50/70 px-3 text-xs font-semibold text-stone-900"
            >
              <option value="global">Global (Entire Residence)</option>
              {property.rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  Room: {r.name}
                </option>
              ))}
            </select>
          </section>

          {/* Wall Material & Custom Color */}
          <section>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Wall Finish
              </h3>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-stone-600">
                <span>Custom</span>
                <input
                  type="color"
                  aria-label="Custom wall colour picker"
                  value={custom.wallColor}
                  onChange={(e) =>
                    updateCustomization({ wallColor: e.target.value, wallMaterial: 'custom' })
                  }
                  className="h-6 w-6 cursor-pointer rounded border border-stone-300 bg-transparent p-0"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {WALL_MATERIALS.map((wm) => {
                const active = custom.wallMaterial === wm.id && custom.wallColor === wm.hex;
                return (
                  <button
                    key={wm.id}
                    type="button"
                    onClick={() =>
                      updateCustomization({ wallMaterial: wm.id as WallMaterialId, wallColor: wm.hex })
                    }
                    className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium leading-tight transition ${
                      active
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: wm.hex }}
                    />
                    <span className="break-words">{wm.name}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Flooring Material */}
          <section>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              {scopeRoomId === 'global' ? 'Living / Main Flooring' : 'Room Flooring Override'}
            </h3>
            <div className="grid grid-cols-1 gap-1.5 min-[340px]:grid-cols-2">
              {FLOOR_MATERIALS.map((fm) => {
                const currentFloor =
                  scopeRoomId === 'global'
                    ? custom.globalLivingFloor
                    : custom.roomFloorMaterials[scopeRoomId];
                const active = currentFloor === fm.id;
                return (
                  <button
                    key={fm.id}
                    type="button"
                    onClick={() => {
                      if (scopeRoomId === 'global') {
                        updateCustomization({ globalLivingFloor: fm.id as FloorMaterialId });
                      } else {
                        updateCustomization({
                          roomFloorMaterials: {
                            ...custom.roomFloorMaterials,
                            [scopeRoomId]: fm.id as FloorMaterialId,
                          },
                        });
                      }
                    }}
                    className={`flex min-h-[42px] items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium leading-tight transition ${
                      active
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: fm.swatch }}
                    />
                    <span className="break-words whitespace-normal">{fm.name}</span>
                  </button>
                );
              })}
            </div>

            {scopeRoomId === 'global' && (
              <div className="mt-3">
                <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Bedroom Flooring
                </h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['natural-oak', 'dark-walnut', 'herringbone-wood', 'italian-marble'] as FloorMaterialId[]).map((fid) => {
                    const fm = FLOOR_MATERIALS.find((x) => x.id === fid)!;
                    const active = custom.globalBedroomFloor === fid;
                    return (
                      <button
                        key={fid}
                        type="button"
                        onClick={() => updateCustomization({ globalBedroomFloor: fid })}
                        className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium leading-tight ${
                          active
                            ? 'border-stone-900 bg-stone-900 text-white'
                            : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: fm.swatch }}
                        />
                        <span className="break-words">{fm.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* Furniture & Architectural Finishes */}
          <section className="space-y-3 border-t border-stone-200/70 pt-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Upholstery, Cabinetry & Trim
            </h3>

            {/* Sofa Color & Material */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-stone-700">Sofa</span>
                <select
                  aria-label="Sofa material"
                  value={custom.sofaMaterial}
                  onChange={(e) =>
                    updateCustomization({ sofaMaterial: e.target.value as FurnitureMaterialId })
                  }
                  className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-medium"
                >
                  {FURNITURE_MATERIALS.slice(0, 3).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap gap-2">
                {COLOR_PALETTES.sofa.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={`Sofa colour ${c.name}`}
                    onClick={() => updateCustomization({ sofaColor: c.hex })}
                    className={`h-7 w-7 rounded-full border-2 ${
                      custom.sofaColor === c.hex ? 'border-amber-600 scale-110' : 'border-stone-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Bed Upholstery */}
            <div>
              <div className="mb-1.5 text-xs font-medium text-stone-700">Bed Upholstery</div>
              <div className="flex flex-wrap gap-2">
                {COLOR_PALETTES.bed.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={`Bed colour ${c.name}`}
                    onClick={() => updateCustomization({ bedUpholsteryColor: c.hex })}
                    className={`h-7 w-7 rounded-full border-2 ${
                      custom.bedUpholsteryColor === c.hex
                        ? 'border-amber-600 scale-110'
                        : 'border-stone-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Kitchen Cabinets & Countertop */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-stone-700">Cabinets & Counter</span>
                <select
                  aria-label="Countertop material"
                  value={custom.countertopMaterial}
                  onChange={(e) =>
                    updateCustomization({
                      countertopMaterial: e.target.value as typeof custom.countertopMaterial,
                    })
                  }
                  className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-medium"
                >
                  {COUNTERTOP_MATERIALS.map((cm) => (
                    <option key={cm.id} value={cm.id}>
                      {cm.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap gap-2">
                {COLOR_PALETTES.cabinet.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={`Cabinet colour ${c.name}`}
                    onClick={() => updateCustomization({ cabinetColor: c.hex })}
                    className={`h-7 w-7 rounded-full border-2 ${
                      custom.cabinetColor === c.hex ? 'border-amber-600 scale-110' : 'border-stone-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Door Finish, Window Frame, Curtains, Carpet */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="mb-1 text-[11px] font-medium text-stone-600">Door Finish</div>
                <div className="flex flex-wrap gap-1.5">
                  {COLOR_PALETTES.door.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      title={c.name}
                      onClick={() => updateCustomization({ doorFinishColor: c.hex })}
                      className={`h-6 w-6 rounded-full border-2 ${
                        custom.doorFinishColor === c.hex ? 'border-amber-600' : 'border-stone-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-1 text-[11px] font-medium text-stone-600">Window Frame</div>
                <div className="flex flex-wrap gap-1.5">
                  {COLOR_PALETTES.windowFrame.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      title={c.name}
                      onClick={() => updateCustomization({ windowFrameColor: c.hex })}
                      className={`h-6 w-6 rounded-full border-2 ${
                        custom.windowFrameColor === c.hex ? 'border-amber-600' : 'border-stone-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-1 text-[11px] font-medium text-stone-600">Curtains</div>
                <div className="flex flex-wrap gap-1.5">
                  {COLOR_PALETTES.curtain.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      title={c.name}
                      onClick={() => updateCustomization({ curtainColor: c.hex })}
                      className={`h-6 w-6 rounded-full border-2 ${
                        custom.curtainColor === c.hex ? 'border-amber-600' : 'border-stone-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-1 text-[11px] font-medium text-stone-600">Carpet</div>
                <div className="flex flex-wrap gap-1.5">
                  {COLOR_PALETTES.carpet.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      title={c.name}
                      onClick={() => updateCustomization({ carpetColor: c.hex })}
                      className={`h-6 w-6 rounded-full border-2 ${
                        custom.carpetColor === c.hex ? 'border-amber-600' : 'border-stone-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: INTERIOR DESIGN THEMES */}
      {studioTab === 'themes' && (
        <div className="space-y-2.5">
          <p className="text-xs text-stone-500">
            One-click curated architectural palettes for {property.blockLabel}.
          </p>
          <div className="space-y-2">
            {INTERIOR_THEMES.map((theme) => {
              const active = custom.themeId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => applyTheme(theme.id)}
                  className={`flex w-full items-start justify-between gap-2.5 rounded-2xl border p-3 text-left transition ${
                    active
                      ? 'border-amber-500 bg-amber-50/60 ring-1 ring-amber-300'
                      : 'border-stone-200 bg-white hover:bg-stone-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-stone-900">{theme.name}</div>
                    <p className="mt-0.5 text-[11px] leading-snug text-stone-500">
                      {theme.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 -space-x-1.5 pt-0.5">
                    {theme.previewSwatches.map((hex, i) => (
                      <span
                        key={i}
                        className="h-5 w-5 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: LIGHTING STUDIO */}
      {studioTab === 'lighting' && (
        <div className="space-y-4">
          <section>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Atmosphere Presets
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {LIGHTING_PRESETS.map((lp) => {
                const active = custom.lightingPreset === lp.id;
                return (
                  <button
                    key={lp.id}
                    type="button"
                    onClick={() => applyLightingPreset(lp.id)}
                    className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium leading-tight transition ${
                      active
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {lp.name}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-3 border-t border-stone-200/70 pt-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Fine Controls
            </h3>
            {[
              { label: 'Sun Direction', val: custom.sunAzimuth, min: 0, max: 360, step: 5, fmt: `${custom.sunAzimuth}°`, key: 'sunAzimuth' as const },
              { label: 'Sun Elevation', val: custom.sunElevation, min: 8, max: 85, step: 2, fmt: `${custom.sunElevation}°`, key: 'sunElevation' as const },
              { label: 'Sunlight Intensity', val: custom.sunIntensity, min: 0, max: 2.5, step: 0.05, fmt: `${Math.round(custom.sunIntensity * 100)}%`, key: 'sunIntensity' as const },
              { label: 'Ambient Fill', val: custom.ambientIntensity, min: 0.1, max: 1.4, step: 0.05, fmt: `${Math.round(custom.ambientIntensity * 100)}%`, key: 'ambientIntensity' as const },
              { label: 'Interior Lights', val: custom.interiorIntensity, min: 0, max: 3.5, step: 0.1, fmt: `${custom.interiorIntensity.toFixed(1)}`, key: 'interiorIntensity' as const },
              { label: 'Exposure', val: custom.exposure, min: 0.7, max: 1.4, step: 0.02, fmt: `${custom.exposure.toFixed(2)}`, key: 'exposure' as const },
              { label: 'Shadow Opacity', val: custom.shadowIntensity, min: 0.1, max: 0.75, step: 0.05, fmt: `${Math.round(custom.shadowIntensity * 100)}%`, key: 'shadowIntensity' as const },
              { label: 'Color Temp', val: custom.colorTemperature, min: 2700, max: 6500, step: 100, fmt: `${custom.colorTemperature}K`, key: 'colorTemperature' as const },
            ].map((s) => (
              <div key={s.key}>
                <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                  <span>{s.label}</span>
                  <span className="font-semibold text-stone-900">{s.fmt}</span>
                </div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.val}
                  onChange={(e) =>
                    updateCustomization({ [s.key]: parseFloat(e.target.value) }, false)
                  }
                  className="h-1.5 w-full cursor-pointer accent-stone-900"
                />
              </div>
            ))}
          </section>

          <section className="border-t border-stone-200/70 pt-3">
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Individual Room Lights
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {property.rooms.slice(0, 8).map((r) => {
                const isOn = custom.roomLights[r.id] ?? true;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => toggleRoomLight(r.id)}
                    className={`flex min-h-[36px] items-center justify-between rounded-xl border px-2.5 text-xs font-medium ${
                      isOn
                        ? 'border-amber-400 bg-amber-50 text-amber-900'
                        : 'border-stone-200 bg-stone-50 text-stone-500'
                    }`}
                  >
                    <span className="truncate">{r.shortName}</span>
                    <Lightbulb className={`h-3.5 w-3.5 shrink-0 ${isOn ? 'text-amber-500' : 'text-stone-400'}`} />
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: CAMERA VIEWS, BOOKMARKS & MEASUREMENTS */}
      {studioTab === 'camera' && (
        <div className="space-y-4">
          <section>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Viewing Modes & Elevations
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['isometric', 'Isometric 3D'],
                  ['top', 'Top Orthographic'],
                  ['perspective', 'Perspective'],
                  ['dollhouse', 'Dollhouse'],
                  ['exploded', 'Exploded View'],
                  ['wireframe', 'Wireframe'],
                  ['front', 'Front Elevation'],
                  ['rear', 'Rear Elevation'],
                  ['left', 'Left Elevation'],
                  ['right', 'Right Elevation'],
                  ['walkthrough', 'Walkthrough'],
                  ['cinematic', 'Cinematic Tour'],
                  ['measurement', 'Measure Tool'],
                  ['plan2d', '2D Reference Plan'],
                ] as [ViewMode, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMode(m)}
                  className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium transition ${
                    viewMode === m
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="border-t border-stone-200/70 pt-3">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Camera Bookmarks
              </h3>
              <button
                type="button"
                onClick={requestSaveBookmark}
                className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-stone-800"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>Save View</span>
              </button>
            </div>
            {bookmarks.length === 0 ? (
              <p className="rounded-xl bg-stone-50 p-3 text-xs text-stone-500">
                Position the camera and click Save View to bookmark angles.
              </p>
            ) : (
              <div className="space-y-1.5">
                {bookmarks.map((bm) => (
                  <div
                    key={bm.id}
                    className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-2.5 py-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => jumpToBookmark(bm)}
                      className="flex-1 text-left text-xs font-semibold text-stone-800 hover:text-amber-600"
                    >
                      {bm.name}
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${bm.name}`}
                      onClick={() => deleteCameraBookmark(bm.id)}
                      className="p-1 text-stone-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="border-t border-stone-200/70 pt-3">
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Measurement Options (Estimated)
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMeasurementUnit(measurementUnit === 'ft' ? 'm' : 'ft')}
                className="flex-1 min-h-[38px] rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-stone-800"
              >
                Unit: {measurementUnit === 'ft' ? 'Feet / In' : 'Meters'}
              </button>
              <button
                type="button"
                onClick={() => setShowWallLengths(!showWallLengths)}
                className={`flex-1 min-h-[38px] rounded-xl border px-3 text-xs font-semibold ${
                  showWallLengths
                    ? 'border-amber-500 bg-amber-50 text-amber-900'
                    : 'border-stone-200 bg-stone-50 text-stone-700'
                }`}
              >
                Wall Lengths
              </button>
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: HIGH-RES EXPORT & LOCAL PROJECT SAVE */}
      {studioTab === 'export' && (
        <div className="space-y-4">
          <section>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              High-Res Render Export
            </h3>
            <div className="grid grid-cols-2 gap-1.5 mb-2">
              {(['hd', '2k', '4k', '8k'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setExportRes(r)}
                  className={`min-h-[38px] rounded-xl border px-2 py-1.5 text-xs font-semibold ${
                    exportRes === r
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-stone-50 text-stone-700'
                  }`}
                >
                  {resMap[r].label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-1.5 mb-2.5">
              {(
                [
                  ['png', 'PNG'],
                  ['jpeg', 'JPEG'],
                  ['transparent-png', 'Alpha PNG'],
                ] as const
              ).map(([fmt, lbl]) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setExportFmt(fmt)}
                  className={`min-h-[36px] rounded-xl border text-xs font-semibold ${
                    exportFmt === fmt
                      ? 'border-amber-500 bg-amber-50 text-amber-900'
                      : 'border-stone-200 bg-white text-stone-700'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={viewMode === 'plan2d'}
              onClick={() => {
                const { w, h } = resMap[exportRes];
                triggerExport({ kind: exportFmt, width: w, height: h });
                notify(`Rendering ${w}×${h} image…`);
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-stone-900 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-40"
            >
              <Camera className="h-4 w-4 text-amber-300" />
              <span>Export {resMap[exportRes].label}</span>
            </button>
          </section>

          <section className="space-y-2 border-t border-stone-200/70 pt-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              3D Model, Plan & Project
            </h3>
            <button
              type="button"
              disabled={viewMode === 'plan2d'}
              onClick={() => {
                triggerExport({ kind: 'glb', width: 0, height: 0 });
                notify('Exporting GLB 3D model…');
              }}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-semibold text-stone-800 hover:bg-stone-100 disabled:opacity-40"
            >
              <Download className="h-4 w-4" />
              <span>Export 3D Model (.GLB)</span>
            </button>

            <a
              href={property.referenceImage}
              download={`${property.id}-floor-plan.png`}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-semibold text-stone-800 hover:bg-stone-100"
            >
              <Download className="h-4 w-4" />
              <span>Download 2D Floor Plan</span>
            </a>

            <button
              type="button"
              onClick={() => {
                triggerExport({ kind: 'json', width: 0, height: 0 });
                notify('Exported JSON config');
              }}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-semibold text-stone-800 hover:bg-stone-100"
            >
              <FileJson className="h-4 w-4" />
              <span>Export JSON Configuration</span>
            </button>
          </section>

          <section className="space-y-2 border-t border-stone-200/70 pt-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Browser Project Storage
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  saveProjectNow();
                  notify('Saved locally');
                }}
                className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-amber-600 text-xs font-semibold text-white hover:bg-amber-700"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save Local</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-100"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>Import JSON</span>
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  try {
                    const parsed = JSON.parse(String(reader.result)) as SavedPropertyProject;
                    if (parsed.customization) {
                      importProjectJson(parsed);
                      notify('Imported design JSON');
                    }
                  } catch {
                    notify('Invalid JSON file');
                  }
                };
                reader.readAsText(file);
                e.target.value = '';
              }}
            />
          </section>
        </div>
      )}
    </div>
  );
};
