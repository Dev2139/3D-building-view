import React, { useMemo, useRef, useState } from 'react';
import { Footprints, Gauge, LogOut, MapPin } from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';
import { isPointInPolygon } from '../../utils/collision';

export const WalkthroughOverlay: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const walkSpeed = useApartmentStore((s) => s.walkSpeed);
  const walkPlayerPos = useApartmentStore((s) => s.walkPlayerPos);
  const walkPlayerYaw = useApartmentStore((s) => s.walkPlayerYaw);

  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const setWalkSpeed = useApartmentStore((s) => s.setWalkSpeed);
  const setMobileMoveInput = useApartmentStore((s) => s.setMobileMoveInput);
  const addMobileLookDelta = useApartmentStore((s) => s.addMobileLookDelta);

  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const joyOriginRef = useRef<{ x: number; y: number } | null>(null);
  const lookLastRef = useRef<{ x: number; y: number } | null>(null);

  const property = getPropertyById(activePropertyId);

  const currentRoom = useMemo(
    () =>
      property.rooms.find((r) =>
        isPointInPolygon([walkPlayerPos[0], walkPlayerPos[2]], r.polygon)
      ) ?? null,
    [property.rooms, walkPlayerPos]
  );

  const minimapBounds = useMemo(() => {
    const xs = property.boundary.map((p) => p[0]);
    const zs = property.boundary.map((p) => p[1]);
    const minX = Math.min(...xs) - 0.5;
    const maxX = Math.max(...xs) + 0.5;
    const minZ = Math.min(...zs) - 0.5;
    const maxZ = Math.max(...zs) + 0.5;
    return { minX, maxX, minZ, maxZ, w: maxX - minX, h: maxZ - minZ };
  }, [property.boundary]);

  if (viewMode !== 'walkthrough') return null;

  const maxDist = 32;
  const pxPct = ((walkPlayerPos[0] - minimapBounds.minX) / minimapBounds.w) * 100;
  const pzPct = ((walkPlayerPos[2] - minimapBounds.minZ) / minimapBounds.h) * 100;
  const facingDeg = (-walkPlayerYaw * 180) / Math.PI;

  return (
    <>
      {/* Top HUD Instructions + Speed Control */}
      <div className="pointer-events-none absolute top-3 left-1/2 z-20 flex -translate-x-1/2 max-w-[95%] flex-wrap items-center justify-center gap-2 rounded-2xl border border-stone-700/70 bg-stone-900/90 px-3.5 py-1.5 text-[11px] font-medium text-stone-100 shadow-lg backdrop-blur-md">
        <Footprints className="h-3.5 w-3.5 shrink-0 text-amber-400" />
        {currentRoom && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
            <MapPin className="h-2.5 w-2.5" />
            {currentRoom.name}
          </span>
        )}
        <span className="hidden sm:inline whitespace-nowrap">
          <strong className="text-amber-300">W A S D</strong> / Arrows • Drag look • Click doors/fans
        </span>
        <span className="sm:hidden whitespace-nowrap">Pads to roam • Tap doors</span>

        <label className="pointer-events-auto hidden md:inline-flex items-center gap-1.5 border-l border-white/15 pl-2 text-[10px] text-stone-300">
          <Gauge className="h-3 w-3 text-amber-400" />
          <input
            type="range"
            aria-label="Walking speed"
            min={1.6}
            max={5.4}
            step={0.2}
            value={walkSpeed}
            onChange={(e) => setWalkSpeed(parseFloat(e.target.value))}
            className="w-14 accent-amber-400"
          />
        </label>

        <button
          type="button"
          onClick={() => setViewMode('isometric')}
          aria-label="Exit Walkthrough"
          className="pointer-events-auto ml-1 flex min-h-[28px] shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white transition hover:bg-white/25"
        >
          <LogOut className="h-3 w-3" />
          <span>Exit</span>
        </button>
      </div>

      {/* Live 2D Walkthrough Minimap */}
      <div
        aria-label="Walkthrough Minimap"
        className="pointer-events-none absolute top-16 right-3 z-10 hidden h-28 w-28 overflow-hidden rounded-2xl border border-stone-200/80 bg-white/90 p-1.5 shadow-lg backdrop-blur-md sm:block"
      >
        <svg
          viewBox={`${minimapBounds.minX} ${minimapBounds.minZ} ${minimapBounds.w} ${minimapBounds.h}`}
          className="h-full w-full"
        >
          <polygon
            points={property.boundary.map((p) => p.join(',')).join(' ')}
            fill="#f5f2eb"
            stroke="#57534e"
            strokeWidth={0.18}
          />
          {property.walls.map((w) => (
            <line
              key={w.id}
              x1={w.start[0]}
              y1={w.start[1]}
              x2={w.end[0]}
              y2={w.end[1]}
              stroke="#44403c"
              strokeWidth={w.thickness}
            />
          ))}
        </svg>
        <div
          className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${pxPct}%`, top: `${pzPct}%`, transform: `translate(-50%, -50%) rotate(${facingDeg}deg)` }}
        >
          <div className="h-2.5 w-2.5 rounded-full border border-white bg-amber-600 shadow" />
          <div className="mx-auto -mt-3 h-2 w-0.5 bg-amber-500" />
        </div>
      </div>

      {/* Center Crosshair */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="h-2 w-2 rounded-full border border-white/80 bg-stone-900/40 shadow-sm" />
      </div>

      {/* Mobile / Tablet Touch Virtual Controls */}
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between md:bottom-20 lg:hidden">
        <div
          aria-label="Walkthrough Movement Joystick"
          className="pointer-events-auto relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-white/40 bg-stone-900/55 shadow-lg backdrop-blur-md"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const rect = e.currentTarget.getBoundingClientRect();
            joyOriginRef.current = {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
            };
          }}
          onPointerMove={(e) => {
            if (!joyOriginRef.current) return;
            const dx = e.clientX - joyOriginRef.current.x;
            const dy = e.clientY - joyOriginRef.current.y;
            const dist = Math.hypot(dx, dy);
            const clamped = Math.min(dist, maxDist);
            const angle = Math.atan2(dy, dx);
            const kx = Math.cos(angle) * clamped;
            const ky = Math.sin(angle) * clamped;
            setKnob({ x: kx, y: ky });
            setMobileMoveInput(kx / maxDist, -ky / maxDist);
          }}
          onPointerUp={() => {
            joyOriginRef.current = null;
            setKnob({ x: 0, y: 0 });
            setMobileMoveInput(0, 0);
          }}
          onPointerCancel={() => {
            joyOriginRef.current = null;
            setKnob({ x: 0, y: 0 });
            setMobileMoveInput(0, 0);
          }}
        >
          <div
            className="h-9 w-9 rounded-full bg-white/95 shadow-md"
            style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
          />
        </div>

        <div
          aria-label="Walkthrough Look Pad"
          className="pointer-events-auto flex h-24 w-24 touch-none items-center justify-center rounded-full border border-white/40 bg-stone-900/55 text-[10px] font-semibold uppercase tracking-wider text-white/85 shadow-lg backdrop-blur-md"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            lookLastRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            if (!lookLastRef.current) return;
            const dx = e.clientX - lookLastRef.current.x;
            const dy = e.clientY - lookLastRef.current.y;
            lookLastRef.current = { x: e.clientX, y: e.clientY };
            addMobileLookDelta(dx, dy);
          }}
          onPointerUp={() => {
            lookLastRef.current = null;
          }}
          onPointerCancel={() => {
            lookLastRef.current = null;
          }}
        >
          Look
        </div>
      </div>
    </>
  );
};
