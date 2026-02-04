// Statistics module types

import { FastingStats, WeeklyDataPoint, MonthlyDataPoint, DailyRecord } from '@/types';

export interface StatisticsSummary extends FastingStats {
  weeklyData: WeeklyDataPoint[];
  monthlyData: MonthlyDataPoint[];
  dailyRecords: DailyRecord[];
}

export interface StatisticsOptions {
  range: 'week' | 'month' | 'year';
  startDate?: string;
  endDate?: string;
}

export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  streakHistory: { date: string; inStreak: boolean }[];
}
