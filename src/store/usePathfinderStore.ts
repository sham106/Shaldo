import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  DependentScope,
  OperationalArrangement,
  PermitProfile,
  ReadinessLevel,
  StayHorizon,
} from '@/src/lib/permitLogic';

interface PathfinderState {
  step: number;
  completed: boolean;
  profile: PermitProfile;
  arrangement: OperationalArrangement;
  horizon: StayHorizon;
  dependents: DependentScope;
  readiness: ReadinessLevel;
  setStep: (step: number) => void;
  setCompleted: (completed: boolean) => void;
  setProfile: (profile: PermitProfile) => void;
  setArrangement: (arrangement: OperationalArrangement) => void;
  setHorizon: (horizon: StayHorizon) => void;
  setDependents: (dependents: DependentScope) => void;
  setReadiness: (readiness: ReadinessLevel) => void;
  reset: () => void;
}

const DEFAULT_STATE = {
  step: 0,
  completed: false,
  profile: 'investor' as PermitProfile,
  arrangement: 'new-entity' as OperationalArrangement,
  horizon: 'medium-term' as StayHorizon,
  dependents: 'applicant-only' as DependentScope,
  readiness: 'exploratory' as ReadinessLevel,
};

export const usePathfinderStore = create<PathfinderState>()(
  persist(
    (set) => ({
      ...DEFAULT_STATE,
      setStep: (step) => set({ step }),
      setCompleted: (completed) => set({ completed }),
      setProfile: (profile) => set({ profile }),
      setArrangement: (arrangement) => set({ arrangement }),
      setHorizon: (horizon) => set({ horizon }),
      setDependents: (dependents) => set({ dependents }),
      setReadiness: (readiness) => set({ readiness }),
      reset: () => set({ ...DEFAULT_STATE }),
    }),
    {
      name: 'shaldo-permit-pathfinder',
    }
  )
);
