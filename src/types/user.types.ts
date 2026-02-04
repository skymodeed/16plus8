// User-related type definitions

export interface User {
  id: string;
  email: string;
  phone?: string;
  nickname?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  nickname?: string;
  avatarUrl?: string;
  fastingType: FastingType;
  eatingWindowStart: string; // HH:mm format
  eatingWindowDuration: number; // hours
  reminderEnabled: boolean;
  reminderBeforeStart: number; // minutes
  reminderBeforeEnd: number; // minutes
  timezone: string;
  language: string;
}

export type FastingType = '16:8' | '18:6' | '20:4' | 'custom';

export interface FastingPlan {
  id: FastingType;
  name: string;
  fastingHours: number;
  eatingHours: number;
  description: string;
}

export interface ReminderSettings {
  enabled: boolean;
  beforeStart: number; // minutes before eating window starts
  beforeEnd: number; // minutes before eating window ends
  dailyReminder: boolean;
  dailyReminderTime: string; // HH:mm format
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: User;
}

export type AuthChangeEvent =
  | 'SIGNED_IN'
  | 'SIGNED_OUT'
  | 'TOKEN_REFRESHED'
  | 'USER_UPDATED'
  | 'PASSWORD_RECOVERY';
