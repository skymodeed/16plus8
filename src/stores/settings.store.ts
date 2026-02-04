// Settings state management with Zustand

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FastingType, NotificationSettings } from '@/types';
import { DEFAULT_SETTINGS } from '@/config/app.config';

interface SettingsState {
  // Fasting settings
  fastingType: FastingType;
  eatingWindowStart: string;
  eatingWindowDuration: number;
  reminderEnabled: boolean;
  reminderBeforeStart: number;
  reminderBeforeEnd: number;

  // Notification settings
  notificationSettings: NotificationSettings;

  // App settings
  language: string;
  timezone: string;

  // Actions
  setFastingType: (type: FastingType) => void;
  setEatingWindowStart: (start: string) => void;
  setEatingWindowDuration: (duration: number) => void;
  setReminderEnabled: (enabled: boolean) => void;
  setReminderBeforeStart: (minutes: number) => void;
  setReminderBeforeEnd: (minutes: number) => void;
  setNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  setLanguage: (language: string) => void;
  setTimezone: (timezone: string) => void;
  updateSettings: (settings: Partial<Omit<SettingsState, keyof SettingsState & ('set' | 'notificationSettings')>>) => void;
  resetSettings: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      // Initial state
      fastingType: DEFAULT_SETTINGS.fastingType,
      eatingWindowStart: DEFAULT_SETTINGS.eatingWindowStart,
      eatingWindowDuration: DEFAULT_SETTINGS.eatingWindowDuration,
      reminderEnabled: DEFAULT_SETTINGS.reminderEnabled,
      reminderBeforeStart: DEFAULT_SETTINGS.reminderBeforeStart,
      reminderBeforeEnd: DEFAULT_SETTINGS.reminderBeforeEnd,
      notificationSettings: {
        enabled: true,
        fastingStart: true,
        fastingEnd: true,
        eatingStart: true,
        eatingEnd: true,
        dailyReminder: true,
        dailyReminderTime: '20:00',
        reminderOffset: 15,
      },
      language: DEFAULT_SETTINGS.language,
      timezone: DEFAULT_SETTINGS.timezone,

      // Actions
      setFastingType: (fastingType) => set({ fastingType }),
      setEatingWindowStart: (eatingWindowStart) => set({ eatingWindowStart }),
      setEatingWindowDuration: (eatingWindowDuration) => set({ eatingWindowDuration }),
      setReminderEnabled: (reminderEnabled) => set({ reminderEnabled }),
      setReminderBeforeStart: (reminderBeforeStart) => set({ reminderBeforeStart }),
      setReminderBeforeEnd: (reminderBeforeEnd) => set({ reminderBeforeEnd }),
      setNotificationSettings: (settings) =>
        set((state) => ({
          notificationSettings: { ...state.notificationSettings, ...settings },
        })),
      setLanguage: (language) => set({ language }),
      setTimezone: (timezone) => set({ timezone }),

      updateSettings: (settings) => set((state) => ({ ...state, ...settings })),

      resetSettings: () =>
        set({
          fastingType: DEFAULT_SETTINGS.fastingType,
          eatingWindowStart: DEFAULT_SETTINGS.eatingWindowStart,
          eatingWindowDuration: DEFAULT_SETTINGS.eatingWindowDuration,
          reminderEnabled: DEFAULT_SETTINGS.reminderEnabled,
          reminderBeforeStart: DEFAULT_SETTINGS.reminderBeforeStart,
          reminderBeforeEnd: DEFAULT_SETTINGS.reminderBeforeEnd,
          language: DEFAULT_SETTINGS.language,
          timezone: DEFAULT_SETTINGS.timezone,
        }),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Selector hooks
export const useFastingType = () => useSettingsStore((state) => state.fastingType);
export const useEatingWindow = () =>
  useSettingsStore((state) => ({
    start: state.eatingWindowStart,
    duration: state.eatingWindowDuration,
  }));
export const useNotificationSettings = () => useSettingsStore((state) => state.notificationSettings);
