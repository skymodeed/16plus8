// Notification-related type definitions

import { NotificationRequestInput } from 'expo-notifications';

export type NotificationType =
  | 'fasting_start'
  | 'fasting_end'
  | 'eating_start'
  | 'eating_end'
  | 'daily_reminder'
  | 'streak_reminder';

export interface NotificationPayload {
  type: NotificationType;
  title: string;
  body: string;
  data?: Record<string, unknown>;
}

export interface ScheduledNotification {
  id: string;
  type: NotificationType;
  triggerTime: string; // ISO string
  content: NotificationPayload;
}

export interface NotificationSettings {
  enabled: boolean;
  fastingStart: boolean;
  fastingEnd: boolean;
  eatingStart: boolean;
  eatingEnd: boolean;
  dailyReminder: boolean;
  dailyReminderTime: string; // HH:mm
  reminderOffset: number; // minutes before event
}

export interface NotificationPermissionStatus {
  status: 'granted' | 'denied' | 'undetermined';
  canAskAgain: boolean;
}
