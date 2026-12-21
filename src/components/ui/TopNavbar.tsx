import React from 'react';
import {
  ArrowLeftRight,
  Building2,
  ChevronDown,
  Compass,
  Footprints,
  HelpCircle,
  LayoutGrid,
  Maximize2,
  Minimize2,
  PanelLeft,
  SlidersHorizontal,
  Video,
} from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';
import { ViewMode } from '../../types/property';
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
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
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
  const setPropertyPickerOpen = useApartmentStore((s) => s.setPropertyPickerOpen);
  const setCompareOpen = useApartmentStore((s) => s.setCompareOpen);

  const { isDesktop } = useResponsiveBreakpoints();
  const property = getPropertyById(activePropertyId);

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
    {
      id: 'cinematic',
      label: 'Cinematic',
      icon: <Video className="h-3.5 w-3.5" />,
      active: viewMode === 'cinematic',
      onClick: () => setViewMode('cinematic'),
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
      <div className="flex h-[58px] items-center justify-between gap-2 px-3 lg:px-4 xl:px-5">
        {/* Left: Spaces + Brand + Property Switcher */}
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={handleSpacesToggle}
            aria-label="Toggle Spaces panel"
            aria-expanded={isSpacesActive}
            title="Spaces & Rooms"
            className={`flex h-10 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition ${
              isSpacesActive
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <PanelLeft className="h-4 w-4" />
            <span className="hidden xl:inline">Spaces</span>
          </button>

          <button
            type="button"
            onClick={() => setPropertyPickerOpen(true)}
            aria-label="Select apartment property"
            className="flex min-w-0 items-center gap-2 rounded-xl border border-stone-200/80 bg-stone-50/70 px-2.5 py-1.5 text-left transition hover:border-stone-300 hover:bg-stone-100"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-stone-900 text-amber-300">
              <Building2 className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 hidden lg:block">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-sm font-semibold tracking-wide text-stone-900 whitespace-nowrap">
                  {property.blockLabel}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-500" />
              </div>
              <p className="text-[10px] text-stone-500 whitespace-nowrap">
                {property.bedrooms}BHK • {property.bathrooms} Bath
              </p>
            </div>
          </button>
        </div>

        {/* Center: Viewing Mode Tabs */}
        <nav
          aria-label="Viewing Modes"
          className="flex shrink-0 items-center gap-0.5 rounded-2xl border border-stone-200/90 bg-stone-100/80 p-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-pressed={item.active}
              className={`flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-xs font-medium transition-all lg:px-3 ${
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

        {/* Right: Compare + Studio Settings + Help + Fullscreen */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            aria-label="Compare Properties"
            title="Compare Block E & G vs Block C & D"
            className="hidden lg:flex h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-amber-600" />
            <span className="hidden 2xl:inline">Compare</span>
          </button>

          <button
            type="button"
            onClick={handleSettingsToggle}
            aria-label="Toggle Studio Settings panel"
            aria-expanded={isSettingsActive}
            className={`flex h-10 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition ${
              isSettingsActive
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden xl:inline">Studio Settings</span>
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
