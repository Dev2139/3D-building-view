import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useApartmentStore } from '../../store/useApartmentStore';
import { useResponsiveBreakpoints } from '../../hooks/useMediaQuery';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { StudioSettingsContent } from './StudioSettingsContent';

export const StudioSettingsSheet: React.FC = () => {
  const activeDrawer = useApartmentStore((s) => s.activeDrawer);
  const settingsSheetSnap = useApartmentStore((s) => s.settingsSheetSnap);
  const setSettingsSheetSnap = useApartmentStore((s) => s.setSettingsSheetSnap);
  const closeAllDrawers = useApartmentStore((s) => s.closeAllDrawers);
  const { isMobile, isDesktop } = useResponsiveBreakpoints();

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dragStartYRef = useRef<number | null>(null);
  const isOpen = !isDesktop && activeDrawer === 'settings';

  useEscapeKey(isOpen, closeAllDrawers);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => closeBtnRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const snapHeightClass =
    settingsSheetSnap === 'expanded'
      ? 'h-[85dvh]'
      : settingsSheetSnap === 'collapsed'
      ? 'h-[36dvh]'
      : 'h-[62dvh]';

  const cycleSnap = () => {
    setSettingsSheetSnap(
      settingsSheetSnap === 'expanded' ? 'medium' : 'expanded'
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="pointer-events-none fixed inset-0 z-50 flex md:top-[58px] xl:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeAllDrawers}
            aria-hidden="true"
            className="pointer-events-auto fixed inset-0 z-40 bg-stone-950/40 backdrop-blur-[2px] md:top-[58px]"
          />

          {isMobile ? (
            /* Mobile Responsive Bottom Sheet */
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Studio Settings"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto fixed inset-x-0 bottom-0 z-50 flex w-full max-h-[85dvh] ${snapHeightClass} flex-col rounded-t-3xl border-t border-stone-200 bg-white shadow-2xl transition-[height] duration-200`}
            >
              {/* Interactive Drag Handle */}
              <div
                className="flex shrink-0 cursor-grab touch-none flex-col items-center pt-2.5 pb-1 active:cursor-grabbing"
                onPointerDown={(e) => {
                  dragStartYRef.current = e.clientY;
                }}
                onPointerUp={(e) => {
                  if (dragStartYRef.current === null) return;
                  const delta = e.clientY - dragStartYRef.current;
                  dragStartYRef.current = null;
                  if (delta > 65) {
                    closeAllDrawers();
                  } else if (delta < -40) {
                    setSettingsSheetSnap('expanded');
                  } else if (Math.abs(delta) < 10) {
                    cycleSnap();
                  }
                }}
              >
                <div className="h-1.5 w-11 rounded-full bg-stone-300" />
              </div>

              {/* Sticky Header */}
              <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between border-b border-stone-200/80 bg-white px-4 py-2">
                <div>
                  <h2 className="text-sm font-semibold text-stone-900">
                    Studio Settings
                  </h2>
                  <p className="text-xs text-stone-500">
                    Visibility, finishes & lighting
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={cycleSnap}
                    aria-label={
                      settingsSheetSnap === 'expanded'
                        ? 'Reduce settings sheet height'
                        : 'Expand settings sheet'
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
                  >
                    {settingsSheetSnap === 'expanded' ? (
                      <ChevronDown className="h-5 w-5" />
                    ) : (
                      <ChevronUp className="h-5 w-5" />
                    )}
                  </button>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeAllDrawers}
                    aria-label="Close Studio Settings"
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Independently Scrollable Body with Safe-Area Padding */}
              <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <StudioSettingsContent />
              </div>
            </motion.div>
          ) : (
            /* Tablet Slide-in Right Drawer */
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Studio Settings"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto fixed top-[58px] bottom-0 right-0 z-50 flex h-[calc(100dvh-58px)] w-[min(88vw,360px)] flex-col border-l border-stone-200 bg-white shadow-2xl pb-[env(safe-area-inset-bottom)]"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-stone-200/80 px-4 py-3">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Studio Settings
                  </h2>
                  <p className="text-[11px] text-stone-400">
                    Visibility, finishes & light
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeAllDrawers}
                  aria-label="Close Studio Settings"
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
                <StudioSettingsContent />
              </div>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
};
