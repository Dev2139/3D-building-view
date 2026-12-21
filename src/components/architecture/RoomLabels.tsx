import React from 'react';
import { Html } from '@react-three/drei';
import { PropertyConfig } from '../../types/property';
import { useApartmentStore } from '../../store/useApartmentStore';

export const RoomLabels: React.FC<{ property: PropertyConfig }> = ({ property }) => {
  const showLabels = useApartmentStore((s) => s.showLabels);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const hoveredRoomId = useApartmentStore((s) => s.hoveredRoomId);
  const selectRoom = useApartmentStore((s) => s.selectRoom);
  const activeDrawer = useApartmentStore((s) => s.activeDrawer);
  const viewportSize = useApartmentStore((s) => s.viewportSize);

  if (
    !showLabels ||
    viewMode === 'walkthrough' ||
    viewMode === 'plan2d' ||
    viewMode === 'cinematic' ||
    activeDrawer !== 'none'
  ) {
    return null;
  }

  const isCompact = viewportSize.width < 640 || viewportSize.height < 380;
  const distanceFactor = isCompact ? 19 : 13;

  return (
    <group>
      {property.rooms.map((room) => {
        const isSelected = selectedRoomId === room.id;
        const isHovered = hoveredRoomId === room.id;
        const yPos = viewMode === 'top' ? 0.45 : 1.85;

        return (
          <Html
            key={room.id}
            position={[room.center[0], yPos, room.center[1]]}
            center
            distanceFactor={viewMode === 'top' ? undefined : distanceFactor}
            zIndexRange={[8, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectRoom(isSelected ? null : room.id);
              }}
              className={`group flex flex-col items-center rounded-full text-center shadow-md backdrop-blur-md transition-all duration-200 whitespace-nowrap border ${
                isCompact ? 'px-2 py-0.5' : 'px-2.5 py-1'
              } ${
                isSelected
                  ? 'bg-amber-600/95 text-white border-amber-400 scale-105'
                  : isHovered
                  ? 'bg-stone-900/90 text-white border-stone-600 scale-105'
                  : 'bg-white/88 text-stone-800 border-stone-300/80 hover:bg-stone-900 hover:text-white'
              }`}
            >
              <span
                className={`font-semibold tracking-tight leading-tight ${
                  isCompact ? 'text-[9px]' : 'text-[11px]'
                }`}
              >
                {room.shortName}
              </span>
              {!isCompact && (
                <span
                  className={`text-[9px] leading-tight ${
                    isSelected || isHovered
                      ? 'text-stone-200'
                      : 'text-stone-500 group-hover:text-stone-300'
                  }`}
                >
                  {room.dimensionsLabel}
                </span>
              )}
            </button>
          </Html>
        );
      })}
    </group>
  );
};
