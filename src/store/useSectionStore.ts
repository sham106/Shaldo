import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DivisionTheme } from '@/src/data/site';

interface SectionState {
  lastSection: DivisionTheme;
  setLastSection: (section: DivisionTheme) => void;
}

export const useSectionStore = create<SectionState>()(
  persist(
    (set) => ({
      lastSection: 'neutral',
      setLastSection: (section) => set({ lastSection: section }),
    }),
    {
      name: 'shaldo-section-preference',
    }
  )
);
