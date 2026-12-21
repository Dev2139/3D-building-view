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
import { FLOOR_PLAN } from '../../data/floorPlan';
import { useApartmentStore } from '../../store/useApartmentStore';

interface SidebarGroup {
  label: string;
  roomIds: string[];
  icon: React.ReactNode;
}

const SIDEBAR_GROUPS: SidebarGroup[] = [
  { label: 'Living Room', roomIds: ['living'], icon: <Sofa className="h-4 w-4" /> },
  { label: 'Bedroom 1', roomIds: ['bedroom1'], icon: <BedDouble className="h-4 w-4" /> },
  { label: 'Bedroom 2', roomIds: ['bedroom2'], icon: <BedDouble className="h-4 w-4" /> },
  { label: 'Kitchen', roomIds: ['kitchen'], icon: <CookingPot className="h-4 w-4" /> },
  { label: 'Dining Area', roomIds: ['dining'], icon: <UtensilsCrossed className="h-4 w-4" /> },
  { label: 'Bathrooms', roomIds: ['bathroom1', 'bathroom2'], icon: <Bath className="h-4 w-4" /> },
  { label: 'Balcony', roomIds: ['balcony'], icon: <SunMedium className="h-4 w-4" /> },
];

interface SpacesContentProps {
  onSelectRoomDone?: () => void;
}

export const SpacesContent: React.FC<SpacesContentProps> = ({ onSelectRoomDone }) => {
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const selectRoom = useApartmentStore((s) => s.selectRoom);

  const totalSqFt = FLOOR_PLAN.rooms.reduce((acc, r) => acc + r.areaSqFt, 0);
  const totalSqM = FLOOR_PLAN.rooms.reduce((acc, r) => acc + r.areaSqM, 0);

  const handleRoomPick = (roomId: string | null) => {
    selectRoom(roomId);
    onSelectRoomDone?.();
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="custom-scrollbar flex-1 space-y-1.5 overflow-y-auto overscroll-contain p-3">
        {SIDEBAR_GROUPS.map((group) => {
          const isGroupActive = group.roomIds.includes(selectedRoomId ?? '');
          const primaryRoom = FLOOR_PLAN.rooms.find((r) => r.id === group.roomIds[0]);
          const isMulti = group.roomIds.length > 1;

          return (
            <div key={group.label} className="space-y-1.5">
              <button
                type="button"
                onClick={() =>
                  handleRoomPick(isGroupActive && !isMulti ? null : group.roomIds[0])
                }
                aria-pressed={isGroupActive}
                className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-all ${
                  isGroupActive
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-stone-100/90 active:bg-stone-200/70'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`shrink-0 ${
                      isGroupActive ? 'text-amber-300' : 'text-stone-500'
                    }`}
                  >
                    {group.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold leading-snug break-words">
                      {group.label}
                    </div>
                    {primaryRoom && !isMulti && (
                      <div
                        className={`text-[11px] leading-tight ${
                          isGroupActive ? 'text-stone-300' : 'text-stone-500'
                        }`}
                      >
                        {primaryRoom.dimensionsLabel} • {primaryRoom.areaSqFt} sq ft
                      </div>
                    )}
                  </div>
                </div>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isGroupActive ? 'rotate-90 text-amber-300' : 'text-stone-400'
                  }`}
                />
              </button>

              {isMulti && (
                <div className="ml-4 grid grid-cols-2 gap-1.5 pl-2">
                  {group.roomIds.map((rid) => {
                    const r = FLOOR_PLAN.rooms.find((item) => item.id === rid);
                    if (!r) return null;
                    const active = selectedRoomId === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => handleRoomPick(active ? null : r.id)}
                        aria-pressed={active}
                        className={`min-h-[40px] rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                          active
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'bg-stone-100/80 text-stone-700 hover:bg-stone-200/80'
                        }`}
                      >
                        <div className="leading-tight">
                          {r.id === 'bathroom1' ? 'En-suite' : 'Common'}
                        </div>
                        <div
                          className={`text-[10px] ${
                            active ? 'text-amber-100' : 'text-stone-500'
                          }`}
                        >
                          {r.dimensionsLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Utility & Entry */}
        <div className="pt-2">
          <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            Utility & Entry
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {['wash', 'store', 'passage', 'foyer'].map((id) => {
              const r = FLOOR_PLAN.rooms.find((item) => item.id === id);
              if (!r) return null;
              const active = selectedRoomId === r.id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleRoomPick(active ? null : id)}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-xl px-2.5 py-2 text-left text-xs font-medium transition ${
                    active
                      ? 'bg-stone-900 text-white'
                      : 'bg-stone-100/80 text-stone-700 hover:bg-stone-200/80'
                  }`}
                >
                  <div className="leading-snug">{r.shortName}</div>
                  <div
                    className={`text-[10px] ${
                      active ? 'text-stone-300' : 'text-stone-500'
                    }`}
                  >
                    {r.dimensionsLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Total Area Summary Footer */}
      <div className="shrink-0 border-t border-stone-200/70 bg-stone-50/90 px-4 py-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-stone-500">Total Area</span>
          <span className="font-semibold text-stone-900">
            {totalSqFt} sq ft ({totalSqM.toFixed(0)} m²)
          </span>
        </div>
      </div>
    </div>
  );
};
