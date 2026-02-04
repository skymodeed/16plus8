// Timer state management with Zustand

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TimerState, TimerStatus, FastingRecord } from '@/types';

interface TimerStoreState extends TimerState {
  // Extended state
  currentRecord: FastingRecord | null;
  isSyncing: boolean;

  // Actions
  setStatus: (status: TimerStatus) => void;
  setStartTime: (startTime: string | null) => void;
  setEndTime: (endTime: string | null) => void;
  setPlannedDuration: (duration: number) => void;
  setRemainingSeconds: (seconds: number) => void;
  setProgress: (progress: number) => void;
  setCurrentRecord: (record: FastingRecord | null) => void;
  setIsSyncing: (isSyncing: boolean) => void;
  startEating: (startTime: string, endTime: string, duration: number, record: FastingRecord) => void;
  endEating: () => void;
  reset: () => void;
  updateCountdown: (remainingSeconds: number, progress: number) => void;
}

const initialState: TimerState = {
  status: 'idle',
  startTime: null,
  endTime: null,
  plannedDuration: 0,
  remainingSeconds: 0,
  progress: 0,
};

export const useTimerStore = create<TimerStoreState>()(
  persist(
    (set) => ({
      // Initial state
      ...initialState,
      currentRecord: null,
      isSyncing: false,

      // Actions
      setStatus: (status) => set({ status }),
      setStartTime: (startTime) => set({ startTime }),
      setEndTime: (endTime) => set({ endTime }),
      setPlannedDuration: (plannedDuration) => set({ plannedDuration }),
      setRemainingSeconds: (remainingSeconds) => set({ remainingSeconds }),
      setProgress: (progress) => set({ progress }),
      setCurrentRecord: (currentRecord) => set({ currentRecord }),
      setIsSyncing: (isSyncing) => set({ isSyncing }),

      startEating: (startTime, endTime, duration, record) =>
        set({
          status: 'eating',
          startTime,
          endTime,
          plannedDuration: duration,
          remainingSeconds: 0, // Will be calculated
          progress: 0,
          currentRecord: record,
        }),

      endEating: () =>
        set({
          status: 'fasting',
          currentRecord: null,
        }),

      reset: () =>
        set({
          ...initialState,
          currentRecord: null,
          isSyncing: false,
        }),

      updateCountdown: (remainingSeconds, progress) =>
        set({
          remainingSeconds,
          progress,
        }),
    }),
    {
      name: 'timer-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        status: state.status,
        startTime: state.startTime,
        endTime: state.endTime,
        plannedDuration: state.plannedDuration,
        currentRecord: state.currentRecord,
      }),
    }
  )
);

// Selector hooks
export const useTimerStatus = () => useTimerStore((state) => state.status);
export const useTimerProgress = () => useTimerStore((state) => state.progress);
export const useTimerRemaining = () => useTimerStore((state) => state.remainingSeconds);
export const useCurrentRecord = () => useTimerStore((state) => state.currentRecord);
