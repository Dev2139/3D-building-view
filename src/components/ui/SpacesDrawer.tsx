import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useApartmentStore } from '../../store/useApartmentStore';
import { useResponsiveBreakpoints } from '../../hooks/useMediaQuery';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { SpacesContent } from './SpacesContent';

export const SpacesDrawer: React.FC = () => {
  const activeDrawer = useApartmentStore((s) => s.activeDrawer);
  const closeAllDrawers = useApartmentStore((s) => s.closeAllDrawers);
  const { isMobile, isDesktop } = useResponsiveBreakpoints();

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = !isDesktop && activeDrawer === 'spaces';

  useEscapeKey(isOpen, closeAllDrawers);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => closeBtnRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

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
            /* Mobile Bottom Sheet for Spaces */
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Spaces and Room Navigation"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto fixed inset-x-0 bottom-0 z-50 flex max-h-[82dvh] w-full flex-col rounded-t-3xl border-t border-stone-200 bg-white shadow-2xl pb-[env(safe-area-inset-bottom)]"
            >
              <div className="flex shrink-0 justify-center pt-2.5 pb-1">
                <div className="h-1.5 w-11 rounded-full bg-stone-300" />
              </div>
              <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between border-b border-stone-200/80 bg-white px-4 py-2.5">
                <div>
                  <h2 className="text-sm font-semibold text-stone-900">Spaces</h2>
                  <p className="text-xs text-stone-500">Tap a room to focus in 3D</p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeAllDrawers}
                  aria-label="Close Spaces drawer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SpacesContent onSelectRoomDone={closeAllDrawers} />
            </motion.div>
          ) : (
            /* Tablet Slide-in Left Drawer */
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Spaces and Room Navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto fixed top-[58px] bottom-0 left-0 z-50 flex h-[calc(100dvh-58px)] w-[min(86vw,340px)] flex-col border-r border-stone-200 bg-white shadow-2xl pb-[env(safe-area-inset-bottom)]"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-stone-200/80 px-4 py-3">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Spaces
                  </h2>
                  <p className="text-[11px] text-stone-400">Select a room to inspect</p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeAllDrawers}
                  aria-label="Close Spaces drawer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SpacesContent onSelectRoomDone={closeAllDrawers} />
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
};
