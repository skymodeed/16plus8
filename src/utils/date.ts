// Date utility functions

import {
  format,
  parse,
  addHours,
  addMinutes,
  subMinutes,
  differenceInMinutes,
  differenceInSeconds,
  isPast,
  isFuture,
  isToday,
  isYesterday,
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  parseISO,
} from 'date-fns';
import { zhCN } from 'date-fns/locale';

// Format date to string
export const formatDate = (date: Date | string, formatStr: string = 'yyyy-MM-dd'): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatStr, { locale: zhCN });
};

// Format time to string
export const formatTime = (date: Date | string, formatStr: string = 'HH:mm'): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatStr);
};

// Format datetime
export const formatDateTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'yyyy-MM-dd HH:mm', { locale: zhCN });
};

// Format relative date (今天, 昨天, etc.)
export const formatRelativeDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (isToday(d)) return '今天';
  if (isYesterday(d)) return '昨天';
  return format(d, 'MM月dd日', { locale: zhCN });
};

// Parse time string (HH:mm) to Date
export const parseTime = (timeStr: string): Date => {
  return parse(timeStr, 'HH:mm', new Date());
};

// Add hours to date
export const addHoursToDate = (date: Date | string, hours: number): Date => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return addHours(d, hours);
};

// Add minutes to date
export const addMinutesToDate = (date: Date | string, minutes: number): Date => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return addMinutes(d, minutes);
};

// Subtract minutes from date
export const subtractMinutesFromDate = (date: Date | string, minutes: number): Date => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return subMinutes(d, minutes);
};

// Get difference in minutes
export const getDifferenceInMinutes = (date1: Date | string, date2: Date | string): number => {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return differenceInMinutes(d1, d2);
};

// Get difference in seconds
export const getDifferenceInSeconds = (date1: Date | string, date2: Date | string): number => {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return differenceInSeconds(d1, d2);
};

// Check if date is in the past
export const isDatePast = (date: Date | string): boolean => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isPast(d);
};

// Check if date is in the future
export const isDateFuture = (date: Date | string): boolean => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isFuture(d);
};

// Get start of day
export const getStartOfDay = (date: Date | string): Date => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return startOfDay(d);
};

// Get end of day
export const getEndOfDay = (date: Date | string): Date => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return endOfDay(d);
};

// Get days in interval
export const getDaysInInterval = (start: Date | string, end: Date | string): Date[] => {
  const s = typeof start === 'string' ? parseISO(start) : start;
  const e = typeof end === 'string' ? parseISO(end) : end;
  return eachDayOfInterval({ start: s, end: e });
};

// Check if two dates are same day
export const areSameDay = (date1: Date | string, date2: Date | string): boolean => {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isSameDay(d1, d2);
};

// Get current week's start and end
export const getCurrentWeekRange = (): { start: Date; end: Date } => {
  const now = new Date();
  return {
    start: startOfWeek(now, { locale: zhCN }),
    end: endOfWeek(now, { locale: zhCN }),
  };
};

// Get current month's start and end
export const getCurrentMonthRange = (): { start: Date; end: Date } => {
  const now = new Date();
  return {
    start: startOfMonth(now),
    end: endOfMonth(now),
  };
};

// Format duration (minutes to "X小时Y分")
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}分钟`;
  if (mins === 0) return `${hours}小时`;
  return `${hours}小时${mins}分钟`;
};

// Format countdown (seconds to "HH:MM:SS")
export const formatCountdown = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// Get eating window end time
export const calculateEatingWindowEnd = (startTime: string, durationHours: number): Date => {
  const start = parseTime(startTime);
  return addHours(start, durationHours);
};

// Get fasting window end time (when they can eat again)
export const calculateFastingWindowEnd = (eatingEndTime: Date | string, fastingHours: number): Date => {
  const end = typeof eatingEndTime === 'string' ? parseISO(eatingEndTime) : eatingEndTime;
  return addHours(end, fastingHours);
};
