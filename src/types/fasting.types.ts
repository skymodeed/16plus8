// Fasting-related type definitions

export type TimerStatus = 'idle' | 'eating' | 'fasting';
export type FastingRecordStatus = 'ongoing' | 'completed' | 'cancelled';

export interface TimerState {
  status: TimerStatus;
  startTime: string | null; // ISO string
  endTime: string | null; // ISO string
  plannedDuration: number; // minutes
  remainingSeconds: number;
  progress: number; // 0-100
}

export interface FastingRecord {
  id: string;
  userId: string;
  startTime: string; // ISO string
  endTime?: string; // ISO string
  plannedDuration: number; // minutes
  actualDuration?: number; // minutes
  status: FastingRecordStatus;
  note?: string;
  mood?: number; // 1-5
  createdAt: string;
  updatedAt: string;
}

export interface FastingStats {
  totalDays: number;
  completedDays: number;
  currentStreak: number;
  longestStreak: number;
  averageFastingHours: number;
  completionRate: number;
  totalFastingHours: number;
}

export interface DailyRecord {
  date: string; // YYYY-MM-DD
  hasRecord: boolean;
  isCompleted: boolean;
  fastingHours?: number;
  mood?: number;
}

export interface WeeklyDataPoint {
  date: string;
  fastingHours: number;
  isCompleted: boolean;
}

export interface MonthlyDataPoint {
  week: string;
  averageFastingHours: number;
  completionRate: number;
}

export interface CheckInRecord {
  id: string;
  userId: string;
  checkInDate: string; // YYYY-MM-DD
  streakCount: number;
  createdAt: string;
}
