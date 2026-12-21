import React from 'react';
import {
  Building2,
  Compass,
  Footprints,
  HelpCircle,
  LayoutGrid,
  Maximize2,
  Minimize2,
  PanelLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { useApartmentStore, ViewMode } from '../../store/useApartmentStore';
import { FLOOR_PLAN } from '../../data/floorPlan';
import { useResponsiveBreakpoints } from '../../hooks/useMediaQuery';

interface TopNavbarProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenHelp: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  isFullscreen,
  onToggleFullscreen,
  onOpenHelp,
}) => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const setViewMode = useApartmentStore((s) => s.setViewMode);
  const triggerCameraReset = useApartmentStore((s) => s.triggerCameraReset);

  const leftSidebarOpen = useApartmentStore((s) => s.leftSidebarOpen);
  const rightPanelOpen = useApartmentStore((s) => s.rightPanelOpen);
  const setLeftSidebarOpen = useApartmentStore((s) => s.setLeftSidebarOpen);
  const setRightPanelOpen = useApartmentStore((s) => s.setRightPanelOpen);

  const activeDrawer = useApartmentStore((s) => s.activeDrawer);
  const toggleDrawer = useApartmentStore((s) => s.toggleDrawer);

  const { isDesktop } = useResponsiveBreakpoints();

  const handleOverview = () => {
    setViewMode('isometric');
    triggerCameraReset();
  };

  const navItems: {
    id: string;
    label: string;
    icon: React.ReactNode;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <LayoutGrid className="h-3.5 w-3.5" />,
      active: viewMode === 'isometric' && !selectedRoomId,
      onClick: handleOverview,
    },
    {
      id: 'plan2d',
      label: '2D Plan',
      icon: <Compass className="h-3.5 w-3.5" />,
      active: viewMode === 'plan2d',
      onClick: () => setViewMode('plan2d'),
    },
    {
      id: 'isometric',
      label: '3D View',
      icon: <Building2 className="h-3.5 w-3.5" />,
      active: (viewMode === 'isometric' && Boolean(selectedRoomId)) || viewMode === 'top',
      onClick: () => setViewMode('isometric' as ViewMode),
    },
    {
      id: 'walkthrough',
      label: 'Virtual Tour',
      icon: <Footprints className="h-3.5 w-3.5" />,
      active: viewMode === 'walkthrough',
      onClick: () => setViewMode('walkthrough'),
    },
  ];

  const isSpacesActive = isDesktop ? leftSidebarOpen : activeDrawer === 'spaces';
  const isSettingsActive = isDesktop ? rightPanelOpen : activeDrawer === 'settings';

  const handleSpacesToggle = () => {
    if (isDesktop) {
      setLeftSidebarOpen(!leftSidebarOpen);
    } else {
      toggleDrawer('spaces');
    }
  };

  const handleSettingsToggle = () => {
    if (isDesktop) {
      setRightPanelOpen(!rightPanelOpen);
    } else {
      toggleDrawer('settings');
    }
  };

  return (
    <header className="relative z-30 hidden shrink-0 border-b border-stone-200/80 bg-white/95 backdrop-blur-md pt-[env(safe-area-inset-top)] md:block">
      <div className="flex h-[58px] items-center justify-between gap-3 px-4 xl:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={handleSpacesToggle}
            aria-label="Toggle Spaces panel"
            aria-expanded={isSpacesActive}
            title="Spaces & Rooms"
            className={`flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
              isSpacesActive
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <PanelLeft className="h-4 w-4" />
            <span className="hidden lg:inline">Spaces</span>
          </button>

          <button
            type="button"
            onClick={handleOverview}
            className="flex min-w-0 items-center gap-2.5 rounded-xl px-1.5 py-1 text-left transition hover:bg-stone-100/70"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-amber-300 shadow-inner">
              <Building2 className="h-4 w-4" />
            </div>
            <div className="min-w-0 hidden lg:block">
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-semibold tracking-wide text-stone-900 whitespace-nowrap">
                  ATELIER LIVING
                </span>
                <span className="hidden xl:inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-800 whitespace-nowrap">
                  {FLOOR_PLAN.blockLabel}
                </span>
              </div>
              <p className="text-[11px] text-stone-500 whitespace-nowrap">
                2BHK Architectural Residence • 3D Interactive
              </p>
            </div>
          </button>
        </div>

        <nav
          aria-label="Viewing Modes"
          className="flex shrink-0 items-center gap-1 rounded-2xl border border-stone-200/90 bg-stone-100/80 p-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-pressed={item.active}
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all lg:px-3.5 ${
                item.active
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-white/80 hover:text-stone-900'
              }`}
            >
              {item.icon}
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleSettingsToggle}
            aria-label="Toggle Studio Settings panel"
            aria-expanded={isSettingsActive}
            className={`flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
              isSettingsActive
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden lg:inline">Studio Settings</span>
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="Navigation & Keyboard Guide"
            title="Controls Guide"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-700 transition hover:bg-stone-100"
          >
            <HelpCircle className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-700 transition hover:bg-stone-100"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
