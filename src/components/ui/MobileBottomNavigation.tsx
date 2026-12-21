import React from 'react';
import {
  ArrowUpFromLine,
  Footprints,
  MoreHorizontal,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApartmentStore } from '../../store/useApartmentStore';

export const MobileBottomNavigation: React.FC = () => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const activeDrawer = useApartmentStore((s) => s.activeDrawer);
  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const triggerZoom = useApartmentStore((s) => s.triggerZoom);
  const triggerCameraReset = useApartmentStore((s) => s.triggerCameraReset);
  const toggleDrawer = useApartmentStore((s) => s.toggleDrawer);

  const btnCls =
    'flex min-h-[44px] min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-medium transition';

  return (
    <nav
      aria-label="Mobile Camera and View Controls"
      className="relative z-30 shrink-0 border-t border-stone-200/85 bg-white/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-1">
        <button
          type="button"
          onClick={() => {
            if (viewMode === 'plan2d') setViewMode('isometric');
            triggerCameraReset();
          }}
          aria-label="Reset Camera"
          className={`${btnCls} text-stone-700 hover:bg-stone-100 active:bg-stone-200`}
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>

        <button
          type="button"
          onClick={() => triggerZoom(1)}
          disabled={viewMode === 'walkthrough'}
          aria-label="Zoom In"
          className={`${btnCls} text-stone-700 hover:bg-stone-100 active:bg-stone-200 disabled:opacity-40`}
        >
          <ZoomIn className="h-4 w-4" />
          <span>Zoom In</span>
        </button>

        <button
          type="button"
          onClick={() => triggerZoom(-1)}
          disabled={viewMode === 'walkthrough'}
          aria-label="Zoom Out"
          className={`${btnCls} text-stone-700 hover:bg-stone-100 active:bg-stone-200 disabled:opacity-40`}
        >
          <ZoomOut className="h-4 w-4" />
          <span>Zoom Out</span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode(viewMode === 'top' ? 'isometric' : 'top')}
          aria-label={viewMode === 'top' ? 'Switch to 3D View' : 'Switch to Top View'}
          aria-pressed={viewMode === 'top'}
          className={`${btnCls} ${
            viewMode === 'top'
              ? 'bg-stone-900 text-white'
              : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <ArrowUpFromLine className="h-4 w-4" />
          <span>{viewMode === 'top' ? '3D' : 'Top'}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setViewMode(viewMode === 'walkthrough' ? 'isometric' : 'walkthrough')
          }
          aria-label="Toggle First-Person Walkthrough"
          aria-pressed={viewMode === 'walkthrough'}
          className={`${btnCls} ${
            viewMode === 'walkthrough'
              ? 'bg-amber-600 text-white'
              : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Footprints className="h-4 w-4" />
          <span>Tour</span>
        </button>

        <button
          type="button"
          onClick={() => toggleDrawer('more')}
          aria-label="More Controls"
          aria-expanded={activeDrawer === 'more'}
          className={`${btnCls} ${
            activeDrawer === 'more'
              ? 'bg-stone-900 text-white'
              : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <MoreHorizontal className="h-4 w-4" />
          <span>More</span>
        </button>
      </div>
    </nav>
  );
};
