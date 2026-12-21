import React, { useRef, useState } from 'react';
import { Footprints, LogOut } from 'lucide-react';
import { useApartmentStore } from '../../store/useApartmentStore';

export const WalkthroughOverlay: React.FC = () => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const setMobileMoveInput = useApartmentStore((s) => s.setMobileMoveInput);
  const addMobileLookDelta = useApartmentStore((s) => s.addMobileLookDelta);

  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const joyOriginRef = useRef<{ x: number; y: number } | null>(null);
  const lookLastRef = useRef<{ x: number; y: number } | null>(null);

  if (viewMode !== 'walkthrough') return null;

  const maxDist = 32;

  return (
    <>
      {/* Top HUD Instructions scoped inside ViewportContainer */}
      <div className="pointer-events-none absolute top-3 left-1/2 z-10 flex -translate-x-1/2 max-w-[94%] items-center gap-2 rounded-full border border-stone-700/70 bg-stone-900/88 px-3.5 py-1.5 text-[11px] font-medium text-stone-100 shadow-lg backdrop-blur-md">
        <Footprints className="h-3.5 w-3.5 shrink-0 text-amber-400" />
        <span className="hidden sm:inline whitespace-nowrap">
          <strong className="text-amber-300">W A S D</strong> / Arrows to walk • Drag to look • Click doors
        </span>
        <span className="sm:hidden whitespace-nowrap">Walk & look pads • Tap doors</span>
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

      {/* Subtle Center Crosshair */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="h-2 w-2 rounded-full border border-white/80 bg-stone-900/40 shadow-sm" />
      </div>

      {/* Mobile / Tablet Touch Virtual Controls */}
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between md:bottom-20 lg:hidden">
        {/* Virtual Movement Joystick */}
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

        {/* Touch Look Pad */}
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
