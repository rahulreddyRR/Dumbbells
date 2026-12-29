import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WorkoutPlan } from '../data/workoutPlans';
import { CardioTimer } from '../utils/cardio';
import { repairCustomPlans } from '../utils/customPlans';

export interface CompletedWorkout {
  id: string;
  date: string; // ISO string
  planId: string;
  planName: string;
  durationMinutes: number;
  caloriesBurned: number;
  weightLifted: number;
}

export interface ActiveSession {
  planId: string;
  day: number;
  currentStepIndex: number;
  completedWeight: number;
  accumulatedCalories: number;
  startTime: string; // ISO string
  restEndTime: string | null; // ISO string for when rest ends
  cardio?: CardioTimer | null; // countdown of the current timed step
}

interface StoreState {
  completedWorkouts: CompletedWorkout[];
  activeSession: ActiveSession | null;
  activePlanId: string | null;
  customPlans: WorkoutPlan[];
  addCompletedWorkout: (workout: CompletedWorkout) => void;
  startSession: (session: ActiveSession) => void;
  updateSession: (updates: Partial<ActiveSession>) => void;
  clearSession: () => void;
  setActivePlan: (planId: string | null) => void;
  addCustomPlan: (plan: WorkoutPlan) => void;
  getCustomPlans: () => WorkoutPlan[];
  clearWorkoutHistory: () => void;
  deleteCustomPlans: () => void;
  deleteCustomPlan: (planId: string) => void;
  resetAll: () => void;
}

export const useWorkoutStore = create<StoreState>()(
  persist(
    (set, get) => ({
      completedWorkouts: [],
      activeSession: null,
      activePlanId: null,
      customPlans: [],
      addCompletedWorkout: (workout) => set((state) => ({ 
        completedWorkouts: [...state.completedWorkouts, workout] 
      })),
      startSession: (session) => set({ activeSession: session }),
      updateSession: (updates) => set((state) => ({
        activeSession: state.activeSession ? { ...state.activeSession, ...updates } : null
      })),
      clearSession: () => set({ activeSession: null }),
      setActivePlan: (planId) => set({ activePlanId: planId }),
      addCustomPlan: (plan) => set((state) => ({
        customPlans: [...state.customPlans, ...repairCustomPlans([plan])]
      })),
      getCustomPlans: () => get().customPlans,
      clearWorkoutHistory: () => set({ completedWorkouts: [] }),
      resetAll: () => set({
        completedWorkouts: [],
        activeSession: null,
        activePlanId: null,
        customPlans: [],
      }),
      deleteCustomPlans: () => set({ customPlans: [] }),
      deleteCustomPlan: (planId) => set((state) => ({
        customPlans: state.customPlans.filter(plan => plan.id !== planId)
      })),
    }),
    {
      name: 'workout-storage',
      storage: createJSONStorage(() => AsyncStorage),
      merge: (persisted, current) => {
        const state = { ...current, ...(persisted as Partial<StoreState>) };
        return { ...state, customPlans: repairCustomPlans(state.customPlans) };
      },
    }
  )
);

