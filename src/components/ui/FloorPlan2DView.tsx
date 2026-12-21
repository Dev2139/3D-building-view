import React, { useEffect, useRef, useState } from 'react';
import floorPlanImg from '../../assets/floor-plan.png';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { useApartmentStore } from '../../store/useApartmentStore';

export const FloorPlan2DView: React.FC = () => {
  const showLabels = useApartmentStore((s) => s.showLabels);
  const selectRoom = useApartmentStore((s) => s.selectRoom);
  const zoomStepRequest = useApartmentStore((s) => s.zoomStepRequest);
  const cameraResetTick = useApartmentStore((s) => s.cameraResetTick);

  const [scale, setScale] = useState(1.0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const lastZoomTickRef = useRef(0);

  useEffect(() => {
    setScale(1.0);
    setOffset({ x: 0, y: 0 });
  }, [cameraResetTick]);

  useEffect(() => {
    if (!zoomStepRequest || zoomStepRequest.tick === lastZoomTickRef.current) return;
    lastZoomTickRef.current = zoomStepRequest.tick;
    setScale((prev) =>
      Math.max(0.6, Math.min(3.5, prev * (zoomStepRequest.delta > 0 ? 1.2 : 0.84)))
    );
  }, [zoomStepRequest]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setScale((prev) => Math.max(0.6, Math.min(3.5, prev * factor)));
  };

  return (
    <div
      className="relative flex h-full w-full touch-none items-center justify-center overflow-hidden bg-stone-100 p-3 select-none cursor-grab active:cursor-grabbing"
      onWheel={handleWheel}
      onPointerDown={(e) => {
        draggingRef.current = true;
        lastPosRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - lastPosRef.current.x;
        const dy = e.clientY - lastPosRef.current.y;
        lastPosRef.current = { x: e.clientX, y: e.clientY };
        setOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerLeave={() => {
        draggingRef.current = false;
      }}
    >
      {/* Subtle Blueprint Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(#a8a29e 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Transformed Reference Floor Plan Container */}
      <div
        className="relative max-h-full max-w-full rounded-2xl border border-stone-200 bg-white p-2.5 shadow-2xl transition-transform duration-75 sm:p-3"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
        }}
      >
        <div className="relative">
          <img
            src={floorPlanImg}
            alt="Original 2D Architectural Floor Plan"
            draggable={false}
            className="max-h-[68dvh] max-w-[88vw] w-auto rounded-lg object-contain md:max-w-[70vw]"
          />

          {/* Interactive Room Name Overlay Hotspots */}
          {showLabels &&
            FLOOR_PLAN.rooms.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectRoom(room.id);
                }}
                style={{
                  left: `${room.planHotspot.xPct + room.planHotspot.wPct / 2}%`,
                  top: `${room.planHotspot.yPct + room.planHotspot.hPct / 2}%`,
                }}
                title={`Focus ${room.name} in 3D`}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-stone-300/90 bg-white/92 px-2 py-0.5 text-[9px] font-semibold text-stone-800 shadow-sm backdrop-blur-sm transition hover:scale-110 hover:border-amber-500 hover:bg-stone-900 hover:text-white whitespace-nowrap sm:text-[10px]"
              >
                {room.shortName}
              </button>
            ))}
        </div>
      </div>

      {/* 2D Plan Hint Pill */}
      <div className="pointer-events-none absolute top-3 left-1/2 z-10 -translate-x-1/2 max-w-[92%] rounded-full border border-stone-200/80 bg-white/90 px-3 py-1 text-center text-[11px] font-medium text-stone-600 shadow-sm backdrop-blur-md">
        <span className="hidden sm:inline">
          Scroll to zoom • Drag to pan • Click any room label to focus in 3D
        </span>
        <span className="sm:hidden">Drag to pan • Tap any room label</span>
      </div>
    </div>
  );
};
