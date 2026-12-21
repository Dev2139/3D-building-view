import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowUpFromLine,
  Building2,
  Camera,
  HelpCircle,
  LampCeiling,
  Maximize2,
  Minimize2,
  RotateCw,
  Ruler,
  Tag,
  Video,
  X,
} from 'lucide-react';
import { useApartmentStore } from '../../store/useApartmentStore';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface MobileOverflowMenuProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenHelp: () => void;
}

export const MobileOverflowMenu: React.FC<MobileOverflowMenuProps> = ({
  isFullscreen,
  onToggleFullscreen,
  onOpenHelp,
}) => {
  const activeDrawer = useApartmentStore((s) => s.activeDrawer);
  const closeAllDrawers = useApartmentStore((s) => s.closeAllDrawers);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const autoRotate = useApartmentStore((s) => s.autoRotate);
  const setAutoRotate = useApartmentStore((s) => s.setAutoRotate);
  const showCeiling = useApartmentStore((s) => s.showCeiling);
  const setShowCeiling = useApartmentStore((s) => s.setShowCeiling);
  const showLabels = useApartmentStore((s) => s.showLabels);
  const setShowLabels = useApartmentStore((s) => s.setShowLabels);
  const triggerExport = useApartmentStore((s) => s.triggerExport);
  const setPropertyPickerOpen = useApartmentStore((s) => s.setPropertyPickerOpen);
  const setCompareOpen = useApartmentStore((s) => s.setCompareOpen);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeDrawer === 'more';

  useEscapeKey(isOpen, closeAllDrawers);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => closeBtnRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const actions = [
    {
      label: 'Switch Property (Block E&G / C&D)',
      icon: <Building2 className="h-4 w-4" />,
      onClick: () => {
        closeAllDrawers();
        setPropertyPickerOpen(true);
      },
    },
    {
      label: 'Compare Properties',
      icon: <ArrowLeftRight className="h-4 w-4" />,
      onClick: () => {
        closeAllDrawers();
        setCompareOpen(true);
      },
    },
    {
      label: 'Cinematic Guided Tour',
      icon: <Video className="h-4 w-4" />,
      active: viewMode === 'cinematic',
      onClick: () => {
        setViewMode(viewMode === 'cinematic' ? 'isometric' : 'cinematic');
        closeAllDrawers();
      },
    },
    {
      label: 'Measure Distances',
      icon: <Ruler className="h-4 w-4" />,
      active: viewMode === 'measurement',
      onClick: () => {
        setViewMode(viewMode === 'measurement' ? 'isometric' : 'measurement');
        closeAllDrawers();
      },
    },
    {
      label: viewMode === 'top' ? 'Switch to 3D Isometric' : 'Top Orthographic View',
      icon: <ArrowUpFromLine className="h-4 w-4" />,
      active: viewMode === 'top',
      onClick: () => {
        setViewMode(viewMode === 'top' ? 'isometric' : 'top');
        closeAllDrawers();
      },
    },
    {
      label: autoRotate ? 'Stop Auto-Rotate' : 'Auto-Rotate 3D Model',
      icon: <RotateCw className="h-4 w-4" />,
      active: autoRotate && viewMode === 'isometric',
      onClick: () => {
        if (viewMode !== 'isometric') setViewMode('isometric');
        setAutoRotate(!autoRotate);
        closeAllDrawers();
      },
    },
    {
      label: showCeiling ? 'Hide Ceiling' : 'Show Ceiling',
      icon: <LampCeiling className="h-4 w-4" />,
      active: showCeiling,
      onClick: () => {
        setShowCeiling(!showCeiling);
        closeAllDrawers();
      },
    },
    {
      label: showLabels ? 'Hide Room Labels' : 'Show Room Labels',
      icon: <Tag className="h-4 w-4" />,
      active: showLabels,
      onClick: () => {
        setShowLabels(!showLabels);
        closeAllDrawers();
      },
    },
    {
      label: 'Download HD Screenshot',
      icon: <Camera className="h-4 w-4" />,
      disabled: viewMode === 'plan2d',
      onClick: () => {
        triggerExport({ kind: 'png', width: 1920, height: 1080 });
        closeAllDrawers();
      },
    },
    {
      label: isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen',
      icon: isFullscreen ? (
        <Minimize2 className="h-4 w-4" />
      ) : (
        <Maximize2 className="h-4 w-4" />
      ),
      onClick: () => {
        onToggleFullscreen();
        closeAllDrawers();
      },
    },
    {
      label: 'Controls & Floor Guide',
      icon: <HelpCircle className="h-4 w-4" />,
      onClick: () => {
        closeAllDrawers();
        onOpenHelp();
      },
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeAllDrawers}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-stone-950/40 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="More Options"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 flex max-h-[82dvh] w-full flex-col rounded-t-3xl border-t border-stone-200 bg-white shadow-2xl pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex shrink-0 justify-center pt-2.5 pb-1">
              <div className="h-1.5 w-11 rounded-full bg-stone-300" />
            </div>
            <div className="flex shrink-0 items-center justify-between border-b border-stone-200/80 px-4 py-2">
              <h2 className="text-sm font-semibold text-stone-900">
                More Controls
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeAllDrawers}
                aria-label="Close more controls menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="custom-scrollbar min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain p-3">
              {actions.map((act) => (
                <button
                  key={act.label}
                  type="button"
                  disabled={act.disabled}
                  onClick={act.onClick}
                  className={`flex min-h-[46px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition disabled:opacity-40 ${
                    act.active
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span className={act.active ? 'text-amber-300' : 'text-stone-500'}>
                    {act.icon}
                  </span>
                  <span>{act.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
