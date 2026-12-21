import React from 'react';
import {
  LogOut,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';

export const CinematicOverlay: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const cinematicPlaying = useApartmentStore((s) => s.cinematicPlaying);
  const cinematicIndex = useApartmentStore((s) => s.cinematicIndex);
  const cinematicSpeed = useApartmentStore((s) => s.cinematicSpeed);

  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const setCinematicPlaying = useApartmentStore((s) => s.setCinematicPlaying);
  const setCinematicIndex = useApartmentStore((s) => s.setCinematicIndex);
  const setCinematicSpeed = useApartmentStore((s) => s.setCinematicSpeed);

  if (viewMode !== 'cinematic') return null;

  const prop = getPropertyById(activePropertyId);
  const waypoints = prop.cinematicTour;
  const wp = waypoints[cinematicIndex % waypoints.length];
  if (!wp) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3 md:bottom-20">
      <div className="pointer-events-auto w-full max-w-md rounded-2xl border border-stone-700/70 bg-stone-900/92 p-3.5 text-white shadow-2xl backdrop-blur-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">
              Cinematic Tour • Stop {cinematicIndex + 1} / {waypoints.length}
            </div>
            <h3 className="mt-0.5 font-display text-lg font-semibold leading-tight">
              {wp.title}
            </h3>
            <p className="mt-0.5 text-xs text-stone-300">{wp.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setViewMode('isometric')}
            aria-label="Exit Cinematic Tour"
            className="flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl bg-white/10 px-2.5 text-xs font-semibold hover:bg-white/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Exit</span>
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous room"
              onClick={() =>
                setCinematicIndex(
                  (cinematicIndex - 1 + waypoints.length) % waypoints.length
                )
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={cinematicPlaying ? 'Pause tour' : 'Play tour'}
              onClick={() => setCinematicPlaying(!cinematicPlaying)}
              className="flex h-9 items-center gap-1.5 rounded-lg bg-amber-500 px-3 text-xs font-semibold text-stone-950 hover:bg-amber-400"
            >
              {cinematicPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Play
                </>
              )}
            </button>
            <button
              type="button"
              aria-label="Next room"
              onClick={() =>
                setCinematicIndex((cinematicIndex + 1) % waypoints.length)
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
            >
              <SkipForward className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Restart tour"
              onClick={() => {
                setCinematicIndex(0);
                setCinematicPlaying(true);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1 text-[11px]">
            {[0.75, 1, 1.5].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setCinematicSpeed(spd)}
                className={`rounded-lg px-2 py-1 font-semibold ${
                  cinematicSpeed === spd
                    ? 'bg-white text-stone-900'
                    : 'bg-white/10 text-stone-300 hover:bg-white/20'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
