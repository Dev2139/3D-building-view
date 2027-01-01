import { useEffect } from 'react';
import { ResponsiveAppShell } from './components/layout/ResponsiveAppShell';
import { getPropertyIdFromPath } from './data/properties';
import { useApartmentStore } from './store/useApartmentStore';

export function App() {
  const switchProperty = useApartmentStore((s) => s.switchProperty);

  useEffect(() => {
    const onPopState = () => {
      const routePropId = getPropertyIdFromPath(window.location.pathname) ?? 'block-eg';
      switchProperty(routePropId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [switchProperty]);

  return <ResponsiveAppShell />;
}

export default App;
