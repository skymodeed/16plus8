// Timer module types

import { TimerState, FastingRecord } from '@/types';

export interface TimerActions {
  startEatingWindow: (plannedDurationHours: number) => Promise<void>;
  endEatingWindow: () => Promise<void>;
  cancelCurrentWindow: () => Promise<void>;
  restoreTimer: () => Promise<void>;
  getRemainingTime: () => { hours: number; minutes: number; seconds: number };
  getProgress: () => number;
}

export interface TimerContextValue extends TimerState {
  actions: TimerActions;
  isLoading: boolean;
  error: string | null;
}

export interface StartEatingInput {
  startTime: string; // ISO string
  plannedDuration: number; // minutes
}

export interface EndEatingInput {
  endTime: string; // ISO string
  note?: string;
  mood?: number;
}
