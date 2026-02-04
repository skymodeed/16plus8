// App configuration

export const APP_CONFIG = {
  name: process.env.EXPO_PUBLIC_APP_NAME || '16+8轻断食',
  version: process.env.EXPO_PUBLIC_APP_VERSION || '1.0.0',
  scheme: process.env.EXPO_PUBLIC_DEEP_LINK_SCHEME || '16plus8',
};

// Default fasting settings
export const DEFAULT_FASTING_SETTINGS = {
  type: '16:8' as const,
  eatingWindowStart: '08:00',
  eatingWindowDuration: 8, // hours
  reminderEnabled: true,
  reminderBeforeStart: 15, // minutes
  reminderBeforeEnd: 15, // minutes
};

// Fasting plan options
export const FASTING_PLANS = [
  { id: '16:8', name: '16:8 经典', fastingHours: 16, eatingHours: 8, description: '最经典的轻断食方式' },
  { id: '18:6', name: '18:6 进阶', fastingHours: 18, eatingHours: 6, description: '进阶挑战，效果更显著' },
  { id: '20:4', name: '20:4 勇士', fastingHours: 20, eatingHours: 4, description: '勇士方案，适合有经验者' },
  { id: 'custom', name: '自定义', fastingHours: 16, eatingHours: 8, description: '自定义你的断食计划' },
] as const;

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_PROFILE: 'user_profile',
  TIMER_STATE: 'timer_state',
  SETTINGS: 'settings',
} as const;