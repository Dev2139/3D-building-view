import React from 'react';
import {
  Bath,
  BedDouble,
  ChevronRight,
  CookingPot,
  Sofa,
  SunMedium,
  UtensilsCrossed,
} from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { RoomCategory } from '../../types/property';
import { useApartmentStore } from '../../store/useApartmentStore';

interface SpacesContentProps {
  onSelectRoomDone?: () => void;
}

const CATEGORY_ICON: Record<RoomCategory, React.ReactNode> = {
  living: <Sofa className="h-4 w-4" />,
  bedroom1: <BedDouble className="h-4 w-4" />,
  bedroom2: <BedDouble className="h-4 w-4" />,
  bedroom3: <BedDouble className="h-4 w-4" />,
  kitchen: <CookingPot className="h-4 w-4" />,
  dining: <UtensilsCrossed className="h-4 w-4" />,
  bathrooms: <Bath className="h-4 w-4" />,
  balcony: <SunMedium className="h-4 w-4" />,
  utility: <Sofa className="h-4 w-4" />,
};

export const SpacesContent: React.FC<SpacesContentProps> = ({ onSelectRoomDone }) => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const selectRoom = useApartmentStore((s) => s.selectRoom);

  const property = getPropertyById(activePropertyId);
  const primaryRooms = property.rooms.filter(
    (r) => r.category !== 'bathrooms' && r.category !== 'utility'
  );
  const bathroomRooms = property.rooms.filter((r) => r.category === 'bathrooms');
  const utilityRooms = property.rooms.filter((r) => r.category === 'utility');

  const handleRoomPick = (roomId: string | null) => {
    selectRoom(roomId);
    onSelectRoomDone?.();
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="custom-scrollbar flex-1 space-y-1.5 overflow-y-auto overscroll-contain p-3">
        {primaryRooms.map((room) => {
          const active = selectedRoomId === room.id;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => handleRoomPick(active ? null : room.id)}
              aria-pressed={active}
              className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-all ${
                active
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-700 hover:bg-stone-100/90 active:bg-stone-200/70'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className={`shrink-0 ${active ? 'text-amber-300' : 'text-stone-500'}`}>
                  {CATEGORY_ICON[room.category]}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold leading-snug break-words">
                    {room.name}
                  </div>
                  <div className={`text-[11px] leading-tight ${active ? 'text-stone-300' : 'text-stone-500'}`}>
                    {room.dimensionsLabel} • ≈ {room.areaSqFt} sq ft
                  </div>
                </div>
              </div>
              <ChevronRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  active ? 'rotate-90 text-amber-300' : 'text-stone-400'
                }`}
              />
            </button>
          );
        })}

        {/* Bathrooms Group */}
        {bathroomRooms.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              <Bath className="h-3.5 w-3.5" />
              <span>Bathrooms ({bathroomRooms.length})</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {bathroomRooms.map((r) => {
                const active = selectedRoomId === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRoomPick(active ? null : r.id)}
                    aria-pressed={active}
                    className={`min-h-[42px] rounded-xl px-2.5 py-1.5 text-left text-xs font-medium transition ${
                      active
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'bg-stone-100/80 text-stone-700 hover:bg-stone-200/80'
                    }`}
                  >
                    <div className="leading-tight">{r.shortName}</div>
                    <div className={`text-[10px] ${active ? 'text-amber-100' : 'text-stone-500'}`}>
                      {r.dimensionsLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Utility & Entry */}
        {utilityRooms.length > 0 && (
          <div className="pt-2">
            <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              Utility & Entry
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {utilityRooms.map((r) => {
                const active = selectedRoomId === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRoomPick(active ? null : r.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-xl px-2.5 py-2 text-left text-xs font-medium transition ${
                      active
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100/80 text-stone-700 hover:bg-stone-200/80'
                    }`}
                  >
                    <div className="leading-snug">{r.shortName}</div>
                    <div className={`text-[10px] ${active ? 'text-stone-300' : 'text-stone-500'}`}>
                      {r.dimensionsLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Approximate Area Summary Footer */}
      <div className="shrink-0 border-t border-stone-200/70 bg-stone-50/90 px-4 py-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-stone-500">Est. Total Area</span>
          <span className="font-semibold text-stone-900">
            ≈ {property.approximateAreaSqFt} sq ft ({property.approximateAreaSqM} m²)
          </span>
        </div>
        <p className="mt-0.5 text-[10px] text-stone-400">
          {property.dimensionsNote}
        </p>
      </div>
    </div>
  );
};
