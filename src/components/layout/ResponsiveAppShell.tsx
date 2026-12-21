import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useApartmentStore } from '../../store/useApartmentStore';
import { useFullscreen } from '../../hooks/useFullscreen';
import { ApartmentScene } from '../../scenes/ApartmentScene';
import { FloorPlan2DView } from '../ui/FloorPlan2DView';
import { LoadingOverlay } from '../ui/LoadingOverlay';
import { MobileHeader } from '../ui/MobileHeader';
import { TopNavbar } from '../ui/TopNavbar';
import { DesktopSidebar } from './DesktopSidebar';
import { ViewportContainer } from './ViewportContainer';
import { SpacesContent } from '../ui/SpacesContent';
import { StudioSettingsContent } from '../ui/StudioSettingsContent';
import { SpacesDrawer } from '../ui/SpacesDrawer';
import { StudioSettingsSheet } from '../ui/StudioSettingsSheet';
import { ResponsiveToolbar } from '../ui/ResponsiveToolbar';
import { MobileBottomNavigation } from '../ui/MobileBottomNavigation';
import { MobileOverflowMenu } from '../ui/MobileOverflowMenu';
import { RoomInfoCard } from '../ui/RoomInfoCard';
import { WalkthroughOverlay } from '../ui/WalkthroughOverlay';
import { ResponsiveModal } from '../ui/ResponsiveModal';

export const ResponsiveAppShell: React.FC = () => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const leftSidebarOpen = useApartmentStore((s) => s.leftSidebarOpen);
  const rightPanelOpen = useApartmentStore((s) => s.rightPanelOpen);
  const setLeftSidebarOpen = useApartmentStore((s) => s.setLeftSidebarOpen);
  const setRightPanelOpen = useApartmentStore((s) => s.setRightPanelOpen);

  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const [helpOpen, setHelpOpen] = useState(false);

  const showDesktopSidebars = viewMode !== 'walkthrough';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-stone-100 font-sans text-stone-900">
        <LoadingOverlay />

        {/* Responsive Headers: MobileHeader (<768px) & TopNavbar (>=768px) */}
        <MobileHeader />
        <TopNavbar
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOpenHelp={() => setHelpOpen(true)}
        />

        {/* Primary Workspace Row: Left Sidebar | Flexible Viewport | Right Sidebar */}
        <div className="relative flex min-h-0 flex-1 flex-row overflow-hidden">
          {showDesktopSidebars && (
            <DesktopSidebar
              side="left"
              isOpen={leftSidebarOpen}
              title="Spaces"
              subtitle="Select a room to inspect"
              onClose={() => setLeftSidebarOpen(false)}
            >
              <SpacesContent />
            </DesktopSidebar>
          )}

          {/* Central Flexible Viewport (never unmounts 3D scene during sidebar/drawer transitions) */}
          <ViewportContainer>
            {viewMode === 'plan2d' ? <FloorPlan2DView /> : <ApartmentScene />}

            {/* Viewport-Scoped Overlays */}
            <RoomInfoCard />
            <WalkthroughOverlay />
            <ResponsiveToolbar
              isFullscreen={isFullscreen}
              onToggleFullscreen={toggleFullscreen}
            />
          </ViewportContainer>

          {showDesktopSidebars && (
            <DesktopSidebar
              side="right"
              isOpen={rightPanelOpen}
              title="Studio Settings"
              subtitle="Visibility, finishes & light"
              onClose={() => setRightPanelOpen(false)}
            >
              <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
                <StudioSettingsContent />
              </div>
            </DesktopSidebar>
          )}
        </div>

        {/* Mobile Docked Bottom Navigation (<768px) */}
        <MobileBottomNavigation />

        {/* Tablet & Mobile Overlay Drawers / Sheets (<1280px, mutually exclusive) */}
        <SpacesDrawer />
        <StudioSettingsSheet />
        <MobileOverflowMenu
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOpenHelp={() => setHelpOpen(true)}
        />

        {/* Controls & Architecture Help Modal */}
        <ResponsiveModal
          isOpen={helpOpen}
          title="Navigation & Controls Guide"
          subtitle="Block E & G — 2BHK Corner Suite"
          onClose={() => setHelpOpen(false)}
        >
          <div className="space-y-4 text-xs leading-relaxed text-stone-600">
            <div>
              <h3 className="font-semibold text-stone-900">3D Orbit & Top View</h3>
              <p className="mt-1">
                Drag with one finger or left mouse button to rotate. Pinch or scroll to zoom, and use two-finger drag or right-click drag to pan. Tap any room floor or label to smoothly focus the camera on that space.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">Interactive Doors</h3>
              <p className="mt-1">
                Click or tap any interior door, main entrance door, or balcony sliding glass door in 3D to animate it open or closed.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">Virtual Tour (Walkthrough)</h3>
              <p className="mt-1">
                On desktop, walk with <strong>W A S D</strong> or <strong>Arrow keys</strong> and drag to look around. On mobile, use the on-screen movement joystick and look pad. Open doors to walk seamlessly between rooms.
              </p>
            </div>
          </div>
        </ResponsiveModal>
      </div>
    </MotionConfig>
  );
};
