import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Copy,
  Grid,
  Move,
  RotateCcw,
  RotateCw,
  Scaling,
  Trash2,
  X,
} from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { COLOR_PALETTES, FURNITURE_MATERIALS } from '../../data/materials';
import { FurnitureMaterialId } from '../../types/property';
import { useApartmentStore } from '../../store/useApartmentStore';

const OBJECT_COLOR_SWATCHES = [
  ...COLOR_PALETTES.sofa.slice(0, 4),
  { name: 'Walnut', hex: '#7c5b41' },
  { name: 'Charcoal', hex: '#3b3e42' },
];

export const ObjectInspectorCard: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const selectedObjectId = useApartmentStore((s) => s.selectedObjectId);
  const transformMode = useApartmentStore((s) => s.transformMode);
  const gridSnap = useApartmentStore((s) => s.gridSnap);
  const viewMode = useApartmentStore((s) => s.viewMode);

  const mods = useApartmentStore((s) => s.furnitureModsByProperty[activePropertyId] ?? {});
  const added = useApartmentStore((s) => s.addedFurnitureByProperty[activePropertyId] ?? []);

  const selectObject = useApartmentStore((s) => s.selectObject);
  const setTransformMode = useApartmentStore((s) => s.setTransformMode);
  const setGridSnap = useApartmentStore((s) => s.setGridSnap);
  const modifyFurniture = useApartmentStore((s) => s.modifyFurniture);
  const duplicateFurniture = useApartmentStore((s) => s.duplicateFurniture);
  const deleteFurniture = useApartmentStore((s) => s.deleteFurniture);
  const resetFurnitureObject = useApartmentStore((s) => s.resetFurnitureObject);

  if (
    !selectedObjectId ||
    viewMode === 'walkthrough' ||
    viewMode === 'cinematic' ||
    viewMode === 'plan2d'
  ) {
    return null;
  }

  const prop = getPropertyById(activePropertyId);
  const item = [...prop.furniture, ...added].find((f) => f.id === selectedObjectId);
  if (!item) return null;

  const mod = mods[item.id];
  const currentMat = mod?.materialId ?? item.materialId ?? 'fabric';
  const currentCol = mod?.color ?? item.color ?? '#e2dcd2';
  const currentMatLabel =
    FURNITURE_MATERIALS.find((m) => m.id === currentMat)?.name ?? currentMat;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.18 }}
        className="pointer-events-auto absolute bottom-3 left-1/2 z-10 max-h-[calc(100%-1.5rem)] w-[min(94%,410px)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-stone-200 bg-white/95 p-3.5 shadow-xl backdrop-blur-md md:bottom-20"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-amber-600" />
              <h3 className="font-display text-base font-semibold text-stone-900 leading-tight">
                {item.name}
              </h3>
            </div>
            <p className="mt-0.5 text-[11px] text-stone-500">
              Material: <strong className="text-stone-700">{currentMatLabel}</strong> • Drag gizmo to adjust
            </p>
          </div>
          <button
            type="button"
            onClick={() => selectObject(null)}
            aria-label="Close object inspector"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Transform Mode + Grid Snap */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {[
            { id: 'translate' as const, label: 'Move', icon: <Move className="h-3.5 w-3.5" /> },
            { id: 'rotate' as const, label: 'Rotate', icon: <RotateCw className="h-3.5 w-3.5" /> },
            { id: 'scale' as const, label: 'Resize', icon: <Scaling className="h-3.5 w-3.5" /> },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setTransformMode(m.id)}
              className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 text-xs font-semibold transition ${
                transformMode === m.id
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {m.icon}
              <span>{m.label}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setGridSnap(!gridSnap)}
            aria-pressed={gridSnap}
            className={`ml-auto inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition ${
              gridSnap
                ? 'border-amber-500 bg-amber-50 text-amber-800'
                : 'border-stone-200 bg-white text-stone-600'
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            <span>Snap</span>
          </button>
        </div>

        {/* Color Swatches & Material Dropdown */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {OBJECT_COLOR_SWATCHES.map((sw) => (
              <button
                key={sw.name}
                type="button"
                title={sw.name}
                aria-label={`Set color ${sw.name}`}
                onClick={() => modifyFurniture(item.id, { color: sw.hex })}
                className={`h-6 w-6 rounded-full border-2 transition ${
                  currentCol === sw.hex ? 'border-amber-600 scale-110' : 'border-stone-300'
                }`}
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>

          <select
            aria-label="Object Material"
            value={currentMat}
            onChange={(e) =>
              modifyFurniture(item.id, { materialId: e.target.value as FurnitureMaterialId })
            }
            className="h-8 rounded-lg border border-stone-200 bg-stone-50 px-2 text-xs font-medium text-stone-700"
          >
            {FURNITURE_MATERIALS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* Actions: Duplicate, Hide/Delete, Reset */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-stone-200/70 pt-2.5">
          {item.duplicable && (
            <button
              type="button"
              onClick={() => duplicateFurniture(item.id)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-stone-100 px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-200"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Duplicate</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => deleteFurniture(item.id)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-stone-100 px-2.5 text-xs font-medium text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{item.deletable ? 'Remove' : 'Hide'}</span>
          </button>
          <button
            type="button"
            onClick={() => resetFurnitureObject(item.id)}
            className="ml-auto inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-stone-100 px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
