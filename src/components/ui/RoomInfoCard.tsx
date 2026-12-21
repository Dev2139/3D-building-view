import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, DoorOpen, Ruler, X } from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';

export const RoomInfoCard: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const selectedObjectId = useApartmentStore((s) => s.selectedObjectId);
  const hoveredRoomId = useApartmentStore((s) => s.hoveredRoomId);
  const selectRoom = useApartmentStore((s) => s.selectRoom);
  const viewMode = useApartmentStore((s) => s.viewMode);

  const property = getPropertyById(activePropertyId);
  const selectedRoom = property.rooms.find((r) => r.id === selectedRoomId);
  const hoveredRoom = property.rooms.find((r) => r.id === hoveredRoomId);

  if (
    viewMode === 'walkthrough' ||
    viewMode === 'plan2d' ||
    viewMode === 'cinematic' ||
    selectedObjectId
  ) {
    return null;
  }

  return (
    <>
      <AnimatePresence>
        {hoveredRoom && hoveredRoom.id !== selectedRoomId && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="pointer-events-none absolute top-3 left-1/2 z-10 -translate-x-1/2 max-w-[90%] rounded-full border border-stone-200 bg-white/92 px-3.5 py-1.5 text-center text-xs font-semibold text-stone-800 shadow-md backdrop-blur-md"
          >
            {hoveredRoom.name} •{' '}
            <span className="font-normal text-stone-500">
              {hoveredRoom.dimensionsLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute bottom-3 left-1/2 z-10 max-h-[calc(100%-1.5rem)] w-[min(94%,400px)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-stone-200/90 bg-white/94 p-3.5 shadow-xl backdrop-blur-md md:bottom-20 md:max-h-[calc(100%-6rem)] md:p-4"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-amber-600" />
                  <h3 className="font-display text-base font-semibold text-stone-900 leading-tight sm:text-lg">
                    {selectedRoom.name}
                  </h3>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-medium text-stone-500">
                  <span className="flex items-center gap-1">
                    <Ruler className="h-3 w-3 text-amber-600" />
                    {selectedRoom.dimensionsLabel}
                  </span>
                  <span>•</span>
                  <span>
                    ≈ {selectedRoom.areaSqFt} sq ft ({selectedRoom.areaSqM.toFixed(1)} m²)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => selectRoom(null)}
                aria-label="Close room details"
                title="Back to Full Overview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-stone-600 line-clamp-3 md:line-clamp-none">
              {selectedRoom.description}
            </p>

            <div className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
              {selectedRoom.features.map((feat) => (
                <span
                  key={feat}
                  className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-medium text-stone-700"
                >
                  <CheckCircle2 className="h-2.5 w-2.5 text-amber-600" />
                  {feat}
                </span>
              ))}
            </div>

            <div className="mt-2.5 hidden items-center justify-between border-t border-stone-200/70 pt-2 text-[10px] text-stone-400 sm:flex">
              <span className="flex items-center gap-1">
                <DoorOpen className="h-3 w-3" />
                Click doors to swing inward • Click furniture to customize/move
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
