import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { resolveDivisionFromPath } from './useWhatsAppLink';
import { useSectionStore } from '@/src/store/useSectionStore';
import type { DivisionTheme } from '@/src/data/site';

export function useSectionTheme(): DivisionTheme {
  const { pathname } = useLocation();
  const lastSection = useSectionStore((state) => state.lastSection);
  const setLastSection = useSectionStore((state) => state.setLastSection);

  useEffect(() => {
    const division = resolveDivisionFromPath(pathname);
    if (division !== 'neutral') {
      setLastSection(division);
    }
  }, [pathname, setLastSection]);

  const routeDivision = resolveDivisionFromPath(pathname);
  return routeDivision !== 'neutral' ? routeDivision : lastSection;
}
