import React, { useState } from 'react';
import {
  Building2,
  ChevronDown,
  LayoutGrid,
  MoreVertical,
  SlidersHorizontal,
} from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';
import { ViewMode } from '../../types/property';
import { useEscapeKey } from '../../hooks/useEscapeKey';

export const MobileHeader: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const activeDrawer = useApartmentStore((s) => s.activeDrawer);
  const toggleDrawer = useApartmentStore((s) => s.toggleDrawer);
  const setPropertyPickerOpen = useApartmentStore((s) => s.setPropertyPickerOpen);

  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  useEscapeKey(modeMenuOpen, () => setModeMenuOpen(false));

  const property = getPropertyById(activePropertyId);

  const modeLabels: Partial<Record<ViewMode, string>> = {
    isometric: '3D',
    top: 'Top',
    plan2d: '2D Plan',
    walkthrough: 'Tour',
    cinematic: 'Cinema',
    dollhouse: 'Doll',
    exploded: 'Explode',
    measurement: 'Measure',
  };

  const modeOptions: { mode: ViewMode; label: string; desc: string }[] = [
    { mode: 'isometric', label: '3D Isometric', desc: 'Interactive 360° orbit' },
    { mode: 'top', label: 'Top View', desc: 'Orthographic plan view' },
    { mode: 'plan2d', label: '2D Floor Plan', desc: 'Original blueprint' },
    { mode: 'walkthrough', label: 'Virtual Tour', desc: 'First-person walkthrough' },
    { mode: 'cinematic', label: 'Cinematic Tour', desc: 'Automated guided tour' },
    { mode: 'measurement', label: 'Measure Tool', desc: 'Point-to-point distances' },
  ];

  return (
    <header className="relative z-30 shrink-0 border-b border-stone-200/80 bg-white/95 backdrop-blur-md pt-[env(safe-area-inset-top)] md:hidden">
      <div className="flex min-h-[54px] items-center justify-between gap-1.5 px-2.5 py-1.5">
        {/* Property Switcher Brand */}
        <button
          type="button"
          onClick={() => setPropertyPickerOpen(true)}
          aria-label="Switch apartment property"
          className="flex min-h-[44px] min-w-0 items-center gap-1.5 rounded-xl px-1.5 text-left transition hover:bg-stone-100"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-amber-300 shadow-inner">
            <Building2 className="h-4 w-4" />
          </div>
          <div className="min-w-0 hidden min-[360px]:block">
            <div className="flex items-center gap-0.5 font-display text-xs font-semibold tracking-wide text-stone-900 leading-none">
              <span>{property.id === 'block-cd' ? 'BLK C&D' : 'BLK E&G'}</span>
              <ChevronDown className="h-3 w-3 text-stone-500" />
            </div>
            <div className="text-[10px] font-medium text-stone-500 leading-tight">
              Devdhara • {property.bedrooms}BHK
            </div>
          </div>
        </button>

        {/* Action Cluster */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setModeMenuOpen(false);
              toggleDrawer('spaces');
            }}
            aria-label="Open Spaces room selector"
            aria-expanded={activeDrawer === 'spaces'}
            className={`flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition ${
              activeDrawer === 'spaces'
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100'
            }`}
          >
            <LayoutGrid className="h-4 w-4 shrink-0" />
            <span className="hidden min-[390px]:inline">Spaces</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setModeMenuOpen((v) => !v)}
              aria-label="Select viewing mode"
              aria-expanded={modeMenuOpen}
              className="flex min-h-[44px] items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 px-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-100"
            >
              <span>{modeLabels[viewMode] ?? '3D'}</span>
              <ChevronDown className="h-3.5 w-3.5 text-stone-500" />
            </button>

            {modeMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setModeMenuOpen(false)}
                  aria-hidden="true"
                />
                <div
                  role="menu"
                  aria-label="Viewing modes"
                  className="absolute right-0 top-[calc(100%+6px)] z-50 w-52 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xl"
                >
                  {modeOptions.map((opt) => {
                    const active = viewMode === opt.mode;
                    return (
                      <button
                        key={opt.mode}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setViewMode(opt.mode);
                          setModeMenuOpen(false);
                        }}
                        className={`flex min-h-[44px] w-full flex-col justify-center rounded-xl px-3 py-1.5 text-left transition ${
                          active
                            ? 'bg-stone-900 text-white'
                            : 'text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        <span className="text-xs font-semibold">{opt.label}</span>
                        <span className={`text-[10px] ${active ? 'text-stone-300' : 'text-stone-500'}`}>
                          {opt.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setModeMenuOpen(false);
              toggleDrawer('settings');
            }}
            aria-label="Open Studio Settings"
            aria-expanded={activeDrawer === 'settings'}
            className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition ${
              activeDrawer === 'settings'
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setModeMenuOpen(false);
              toggleDrawer('more');
            }}
            aria-label="More options and fullscreen"
            aria-expanded={activeDrawer === 'more'}
            className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition ${
              activeDrawer === 'more'
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100'
            }`}
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
