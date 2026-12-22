import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useApartmentStore } from '../../store/useApartmentStore';
import { useFullscreen } from '../../hooks/useFullscreen';
import { getPropertyById } from '../../data/properties';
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
import { CinematicOverlay } from '../ui/CinematicOverlay';
import { MeasurementOverlay } from '../ui/MeasurementOverlay';
import { ObjectInspectorCard } from '../studio/ObjectInspectorCard';
import { PropertySelectorModal } from '../properties/PropertySelectorModal';
import { PropertyComparisonModal } from '../properties/PropertyComparisonModal';
import { ResponsiveModal } from '../ui/ResponsiveModal';

export const ResponsiveAppShell: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const leftSidebarOpen = useApartmentStore((s) => s.leftSidebarOpen);
  const rightPanelOpen = useApartmentStore((s) => s.rightPanelOpen);
  const setLeftSidebarOpen = useApartmentStore((s) => s.setLeftSidebarOpen);
  const setRightPanelOpen = useApartmentStore((s) => s.setRightPanelOpen);

  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const [helpOpen, setHelpOpen] = useState(false);

  const property = getPropertyById(activePropertyId);
  const showDesktopSidebars = viewMode !== 'walkthrough' && viewMode !== 'cinematic';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-stone-100 font-sans text-stone-900">
        <LoadingOverlay />

        <MobileHeader />
        <TopNavbar
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOpenHelp={() => setHelpOpen(true)}
        />

        <div className="relative flex min-h-0 flex-1 flex-row overflow-hidden">
          {showDesktopSidebars && (
            <DesktopSidebar
              side="left"
              isOpen={leftSidebarOpen}
              title="Spaces"
              subtitle={`${property.blockLabel} • ${property.bedrooms}BHK`}
              onClose={() => setLeftSidebarOpen(false)}
            >
              <SpacesContent />
            </DesktopSidebar>
          )}

          <ViewportContainer>
            {viewMode === 'plan2d' ? <FloorPlan2DView /> : <ApartmentScene />}

            <RoomInfoCard />
            <ObjectInspectorCard />
            <WalkthroughOverlay />
            <CinematicOverlay />
            <MeasurementOverlay />

            {viewMode !== 'cinematic' && (
              <ResponsiveToolbar
                isFullscreen={isFullscreen}
                onToggleFullscreen={toggleFullscreen}
              />
            )}
          </ViewportContainer>

          {showDesktopSidebars && (
            <DesktopSidebar
              side="right"
              isOpen={rightPanelOpen}
              title="Studio Settings"
              subtitle="Design, themes, lighting & export"
              onClose={() => setRightPanelOpen(false)}
            >
              <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-3.5">
                <StudioSettingsContent />
              </div>
            </DesktopSidebar>
          )}
        </div>

        <MobileBottomNavigation />

        <SpacesDrawer />
        <StudioSettingsSheet />
        <MobileOverflowMenu
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOpenHelp={() => setHelpOpen(true)}
        />

        <PropertySelectorModal />
        <PropertyComparisonModal />

        <ResponsiveModal
          isOpen={helpOpen}
          title="Studio Navigation & Controls"
          subtitle={property.name}
          onClose={() => setHelpOpen(false)}
        >
          <div className="space-y-4 text-xs leading-relaxed text-stone-600">
            <div>
              <h3 className="font-semibold text-stone-900">Multi-Property & Comparison</h3>
              <p className="mt-1">
                Switch between <strong>Block E & G (2BHK)</strong> and <strong>Block C & D (3BHK)</strong> from the header switcher or compare both residences side by side.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">Interactive Doors & Furniture</h3>
              <p className="mt-1">
                Click any door to swing it <strong>inward</strong> into its room. Click any piece of furniture to highlight it, customize its color/material, or move, rotate, resize, duplicate, or reset it with TransformControls.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">Smooth Walkthrough & Cinematic Tour</h3>
              <p className="mt-1">
                Use <strong>W A S D</strong> / Arrows and drag to look smoothly in Virtual Tour, or launch <strong>Cinematic</strong> for an automated guided tour.
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
              <h3 className="font-semibold text-stone-900">Devdhara Technologies</h3>
              <p className="mt-1">
                Website:{' '}
                <a
                  href="https://devdhar.in"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-amber-700 underline"
                >
                  https://devdhar.in
                </a>{' '}
                • Contact: <strong className="text-stone-900">+91 6354236105</strong>
              </p>
            </div>
          </div>
        </ResponsiveModal>
      </div>
    </MotionConfig>
  );
};
