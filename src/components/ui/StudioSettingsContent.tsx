import React from 'react';
import {
  Armchair,
  BrickWall,
  Eye,
  LampCeiling,
  Moon,
  Sun,
  Tag,
} from 'lucide-react';
import {
  FLOOR_STYLE_OPTIONS,
  useApartmentStore,
  WALL_COLOR_OPTIONS,
} from '../../store/useApartmentStore';

export const StudioSettingsContent: React.FC = () => {
  const showFurniture = useApartmentStore((s) => s.showFurniture);
  const showWalls = useApartmentStore((s) => s.showWalls);
  const showCeiling = useApartmentStore((s) => s.showCeiling);
  const showLabels = useApartmentStore((s) => s.showLabels);
  const smartWallCutaway = useApartmentStore((s) => s.smartWallCutaway);

  const wallColor = useApartmentStore((s) => s.wallColor);
  const floorStyleId = useApartmentStore((s) => s.floorStyleId);
  const lightingMode = useApartmentStore((s) => s.lightingMode);
  const lightingIntensity = useApartmentStore((s) => s.lightingIntensity);

  const setShowFurniture = useApartmentStore((s) => s.setShowFurniture);
  const setShowWalls = useApartmentStore((s) => s.setShowWalls);
  const setShowCeiling = useApartmentStore((s) => s.setShowCeiling);
  const setShowLabels = useApartmentStore((s) => s.setShowLabels);
  const setSmartWallCutaway = useApartmentStore((s) => s.setSmartWallCutaway);
  const setWallColor = useApartmentStore((s) => s.setWallColor);
  const setFloorStyleId = useApartmentStore((s) => s.setFloorStyleId);
  const setLightingMode = useApartmentStore((s) => s.setLightingMode);
  const setLightingIntensity = useApartmentStore((s) => s.setLightingIntensity);

  const toggles = [
    {
      label: 'Furniture',
      active: showFurniture,
      onClick: () => setShowFurniture(!showFurniture),
      icon: <Armchair className="h-4 w-4" />,
    },
    {
      label: 'Walls',
      active: showWalls,
      onClick: () => setShowWalls(!showWalls),
      icon: <BrickWall className="h-4 w-4" />,
    },
    {
      label: 'Ceiling',
      active: showCeiling,
      onClick: () => setShowCeiling(!showCeiling),
      icon: <LampCeiling className="h-4 w-4" />,
    },
    {
      label: 'Room Labels',
      active: showLabels,
      onClick: () => setShowLabels(!showLabels),
      icon: <Tag className="h-4 w-4" />,
    },
    {
      label: 'Smart Cutaway',
      active: smartWallCutaway,
      onClick: () => setSmartWallCutaway(!smartWallCutaway),
      icon: <Eye className="h-4 w-4" />,
    },
  ];

  const activeWallObj = WALL_COLOR_OPTIONS.find((w) => w.hex === wallColor);

  return (
    <div className="space-y-5">
      {/* Scene Layers */}
      <section aria-labelledby="settings-layers-heading">
        <h3
          id="settings-layers-heading"
          className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500"
        >
          Visibility Layers
        </h3>
        <div className="space-y-1">
          {toggles.map((item) => (
            <button
              key={item.label}
              type="button"
              role="switch"
              aria-checked={item.active}
              onClick={item.onClick}
              className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left text-[13px] font-medium text-stone-700 transition hover:bg-stone-100/90 active:bg-stone-200/70"
            >
              <span className="flex items-center gap-2.5">
                <span className="text-stone-500">{item.icon}</span>
                <span>{item.label}</span>
              </span>
              <span
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  item.active ? 'bg-stone-900' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                    item.active ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Wall Colours */}
      <section aria-labelledby="settings-wall-heading">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h3
            id="settings-wall-heading"
            className="text-[11px] font-semibold uppercase tracking-wider text-stone-500"
          >
            Wall Colour
          </h3>
          {activeWallObj && (
            <span className="text-[11px] font-medium text-stone-600">
              {activeWallObj.name}
            </span>
          )}
        </div>
        <div className="grid grid-cols-6 gap-2.5">
          {WALL_COLOR_OPTIONS.map((c) => {
            const selected = wallColor === c.hex;
            return (
              <button
                key={c.id}
                type="button"
                aria-label={`Wall colour ${c.name}`}
                aria-pressed={selected}
                title={c.name}
                onClick={() => setWallColor(c.hex)}
                className="flex min-h-[40px] items-center justify-center rounded-xl"
              >
                <span
                  className={`h-8 w-8 rounded-full border-2 transition-transform ${
                    selected
                      ? 'scale-110 border-amber-600 ring-2 ring-amber-200'
                      : 'border-stone-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Flooring Materials — adaptive grid, full readable names without truncation */}
      <section aria-labelledby="settings-floor-heading">
        <h3
          id="settings-floor-heading"
          className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500"
        >
          Flooring Material
        </h3>
        <div className="grid grid-cols-1 gap-2 min-[340px]:grid-cols-2">
          {FLOOR_STYLE_OPTIONS.map((opt) => {
            const active = floorStyleId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFloorStyleId(opt.id)}
                className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium leading-snug transition ${
                  active
                    ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                    : 'border-stone-200 bg-stone-50/80 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <span
                  className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                  style={{ backgroundColor: opt.swatch }}
                />
                <span className="break-words whitespace-normal">{opt.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lighting Atmosphere */}
      <section aria-labelledby="settings-light-heading">
        <h3
          id="settings-light-heading"
          className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500"
        >
          Lighting Atmosphere
        </h3>
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-stone-100 p-1">
          <button
            type="button"
            aria-pressed={lightingMode === 'day'}
            onClick={() => setLightingMode('day')}
            className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition ${
              lightingMode === 'day'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Sun className="h-4 w-4 text-amber-500" />
            <span>Day</span>
          </button>
          <button
            type="button"
            aria-pressed={lightingMode === 'night'}
            onClick={() => setLightingMode('night')}
            className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition ${
              lightingMode === 'night'
                ? 'bg-stone-900 text-white shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Moon className="h-4 w-4 text-indigo-400" />
            <span>Night</span>
          </button>
        </div>

        <div className="mt-3.5">
          <div className="mb-1.5 flex items-center justify-between text-xs text-stone-600">
            <label htmlFor="lighting-intensity-slider">Intensity</label>
            <span className="font-semibold text-stone-900">
              {Math.round(lightingIntensity * 100)}%
            </span>
          </div>
          <input
            id="lighting-intensity-slider"
            type="range"
            min={0.4}
            max={1.7}
            step={0.05}
            value={lightingIntensity}
            onChange={(e) => setLightingIntensity(parseFloat(e.target.value))}
            className="h-2 w-full cursor-pointer accent-stone-900"
          />
        </div>
      </section>
    </div>
  );
};
