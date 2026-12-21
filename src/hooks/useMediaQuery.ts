import { useEffect, useState } from 'react';

export function useMediaQuery(query: string): boolean {
  const getMatches = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  };

  const [matches, setMatches] = useState<boolean>(getMatches);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const listener = (event: MediaQueryListEvent) => setMatches(event.matches);

    setMatches(mediaQueryList.matches);
    mediaQueryList.addEventListener('change', listener);
    return () => mediaQueryList.removeEventListener('change', listener);
  }, [query]);

  return matches;
}

export interface ResponsiveBreakpoints {
  isExtraSmall: boolean; // 320 - 374
  isMobile: boolean; // < 768
  isTablet: boolean; // 768 - 1279
  isDesktop: boolean; // >= 1280
  isLargeDesktop: boolean; // >= 1536
  isLandscape: boolean;
  prefersReducedMotion: boolean;
}

export function useResponsiveBreakpoints(): ResponsiveBreakpoints {
  const isExtraSmall = useMediaQuery('(max-width: 374px)');
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1279px)');
  const isDesktop = useMediaQuery('(min-width: 1280px)');
  const isLargeDesktop = useMediaQuery('(min-width: 1536px)');
  const isLandscape = useMediaQuery('(orientation: landscape)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return {
    isExtraSmall,
    isMobile,
    isTablet,
    isDesktop,
    isLargeDesktop,
    isLandscape,
    prefersReducedMotion,
  };
}
