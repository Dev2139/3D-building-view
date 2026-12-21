import React from 'react';
import {
  ArrowUpFromLine,
  Camera,
  Footprints,
  Maximize2,
  Minimize2,
  RotateCcw,
  RotateCw,
  Ruler,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApartmentStore } from '../../store/useApartmentStore';

interface ResponsiveToolbarProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const ResponsiveToolbar: React.FC<ResponsiveToolbarProps> = ({
  isFullscreen,
  onToggleFullscreen,
}) => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const autoRotate = useApartmentStore((s) => s.autoRotate);
  const setAutoRotate = useApartmentStore((s) => s.setAutoRotate);
  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const triggerZoom = useApartmentStore((s) => s.triggerZoom);
  const triggerCameraReset = useApartmentStore((s) => s.triggerCameraReset);
  const triggerExport = useApartmentStore((s) => s.triggerExport);

  const btnBase =
    'flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 py-1 text-[10px] font-medium transition lg:px-3';

  return (
    <div className="pointer-events-none absolute bottom-4 left-0 right-0 z-20 hidden justify-center px-3 md:flex pb-[env(safe-area-inset-bottom)]">
      <div
        role="toolbar"
        aria-label="3D Viewport Camera and View Toolbar"
        className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-stone-200/85 bg-white/92 p-1.5 shadow-xl backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => {
            if (viewMode !== 'isometric') setViewMode('isometric');
            setAutoRotate(!autoRotate);
          }}
          aria-label="Auto Rotate 3D Model"
          aria-pressed={autoRotate && viewMode === 'isometric'}
          className={`${btnBase} ${
            autoRotate && viewMode === 'isometric'
              ? 'bg-stone-900 text-white'
              : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <RotateCw className="h-4 w-4" />
          <span>Rotate</span>
        </button>

        <button
          type="button"
          onClick={() => triggerZoom(1)}
          disabled={viewMode === 'walkthrough' || viewMode === 'cinematic'}
          aria-label="Zoom In"
          className={`${btnBase} text-stone-700 hover:bg-stone-100 disabled:opacity-40`}
        >
          <ZoomIn className="h-4 w-4" />
          <span>Zoom In</span>
        </button>

        <button
          type="button"
          onClick={() => triggerZoom(-1)}
          disabled={viewMode === 'walkthrough' || viewMode === 'cinematic'}
          aria-label="Zoom Out"
          className={`${btnBase} text-stone-700 hover:bg-stone-100 disabled:opacity-40`}
        >
          <ZoomOut className="h-4 w-4" />
          <span>Zoom Out</span>
        </button>

        <div className="mx-0.5 h-6 w-px shrink-0 bg-stone-200" />

        <button
          type="button"
          onClick={() => setViewMode(viewMode === 'top' ? 'isometric' : 'top')}
          aria-label="Orthographic Top View"
          aria-pressed={viewMode === 'top'}
          className={`${btnBase} ${
            viewMode === 'top'
              ? 'bg-stone-900 text-white'
              : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <ArrowUpFromLine className="h-4 w-4" />
          <span>Top View</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (viewMode === 'plan2d') setViewMode('isometric');
            triggerCameraReset();
          }}
          aria-label="Reset Camera"
          className={`${btnBase} text-stone-700 hover:bg-stone-100`}
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setViewMode(viewMode === 'walkthrough' ? 'isometric' : 'walkthrough')
          }
          aria-label="First-Person Walkthrough"
          aria-pressed={viewMode === 'walkthrough'}
          className={`${btnBase} ${
            viewMode === 'walkthrough'
              ? 'bg-amber-600 text-white'
              : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Footprints className="h-4 w-4" />
          <span>Walkthrough</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setViewMode(viewMode === 'measurement' ? 'isometric' : 'measurement')
          }
          aria-label="Measurement Tool"
          aria-pressed={viewMode === 'measurement'}
          className={`${btnBase} ${
            viewMode === 'measurement'
              ? 'bg-amber-600 text-white'
              : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Ruler className="h-4 w-4" />
          <span>Measure</span>
        </button>

        <div className="mx-0.5 h-6 w-px shrink-0 bg-stone-200" />

        <button
          type="button"
          onClick={() => triggerExport({ kind: 'png', width: 1920, height: 1080 })}
          disabled={viewMode === 'plan2d'}
          aria-label="Download Screenshot"
          className={`${btnBase} text-stone-700 hover:bg-stone-100 disabled:opacity-40`}
        >
          <Camera className="h-4 w-4" />
          <span>Screenshot</span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className={`${btnBase} text-stone-700 hover:bg-stone-100`}
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
          <span>Fullscreen</span>
        </button>
      </div>
    </div>
  );
};
