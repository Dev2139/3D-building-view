import React from 'react';
import { LogOut, Ruler, Trash2 } from 'lucide-react';
import { useApartmentStore } from '../../store/useApartmentStore';

export const MeasurementOverlay: React.FC = () => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const points = useApartmentStore((s) => s.measurementPoints);
  const unit = useApartmentStore((s) => s.measurementUnit);
  const showWallLengths = useApartmentStore((s) => s.showWallLengths);

  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const clearMeasurementPoints = useApartmentStore((s) => s.clearMeasurementPoints);
  const setMeasurementUnit = useApartmentStore((s) => s.setMeasurementUnit);
  const setShowWallLengths = useApartmentStore((s) => s.setShowWallLengths);

  if (viewMode !== 'measurement') return null;

  let distLabel = 'Click 2 points on floors or walls to measure';
  if (points.length === 1) {
    distLabel = 'Select second point…';
  } else if (points.length === 2) {
    const d = Math.hypot(
      points[1][0] - points[0][0],
      points[1][1] - points[0][1],
      points[1][2] - points[0][2]
    );
    if (unit === 'm') {
      distLabel = `Distance ≈ ${d.toFixed(2)} m`;
    } else {
      const totalIn = Math.round(d * 39.3701);
      distLabel = `Distance ≈ ${Math.floor(totalIn / 12)}'${totalIn % 12}"`;
    }
  }

  return (
    <div className="pointer-events-auto absolute top-3 left-1/2 z-20 flex -translate-x-1/2 max-w-[94%] flex-wrap items-center justify-center gap-2 rounded-2xl border border-amber-300 bg-white/95 px-3.5 py-2 text-xs shadow-lg backdrop-blur-md">
      <span className="flex items-center gap-1.5 font-semibold text-stone-900">
        <Ruler className="h-4 w-4 text-amber-600" />
        {distLabel}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setMeasurementUnit(unit === 'ft' ? 'm' : 'ft')}
          className="rounded-lg border border-stone-200 bg-stone-100 px-2 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-200"
        >
          Unit: {unit === 'ft' ? 'Feet' : 'Meters'}
        </button>

        <button
          type="button"
          onClick={() => setShowWallLengths(!showWallLengths)}
          className={`rounded-lg border px-2 py-1 text-[11px] font-semibold ${
            showWallLengths
              ? 'border-amber-500 bg-amber-50 text-amber-800'
              : 'border-stone-200 bg-stone-100 text-stone-700'
          }`}
        >
          Walls
        </button>

        {points.length > 0 && (
          <button
            type="button"
            onClick={clearMeasurementPoints}
            aria-label="Clear measurement points"
            className="rounded-lg bg-stone-100 p-1.5 text-stone-600 hover:bg-stone-200"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setViewMode('isometric')}
          className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2.5 py-1 text-[11px] font-semibold text-white"
        >
          <LogOut className="h-3 w-3" /> Done
        </button>
      </div>
    </div>
  );
};
