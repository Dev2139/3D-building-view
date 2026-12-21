import React, { useEffect, useRef } from 'react';
import { useElementSize } from '../../hooks/useViewportSize';
import { useApartmentStore } from '../../store/useApartmentStore';

interface ViewportContainerProps {
  children: React.ReactNode;
}

export const ViewportContainer: React.FC<ViewportContainerProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const size = useElementSize(containerRef);
  const setViewportSize = useApartmentStore((s) => s.setViewportSize);

  useEffect(() => {
    if (size.width > 0 && size.height > 0) {
      setViewportSize(size.width, size.height);
    }
  }, [size.width, size.height, setViewportSize]);

  return (
    <main
      ref={containerRef}
      id="main-viewport"
      aria-label="Apartment 3D and Floor Plan Viewport"
      className="relative z-0 flex-1 min-w-0 min-h-0 overflow-hidden bg-stone-100"
    >
      {children}
    </main>
  );
};
