// Constants

// App version
export const APP_VERSION = '1.0.0';

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_PROFILE: 'user_profile',
  TIMER_STATE: 'timer_state',
  SETTINGS: 'settings',
  NOTIFICATION_SETTINGS: 'notification_settings',
} as const;

// Default settings
export const DEFAULT_SETTINGS = {
  fastingType: '16:8' as const,
  eatingWindowStart: '08:00',
  eatingWindowDuration: 8,
  reminderEnabled: true,
  reminderBeforeStart: 15,
  reminderBeforeEnd: 15,
  language: 'zh-CN',
  timezone: 'Asia/Shanghai',
};

// Fasting plans
export const FASTING_PLANS = [
  {
    id: '16:8' as const,
    name: '16:8 经典',
    fastingHours: 16,
    eatingHours: 8,
    description: '最经典的轻断食方式，适合初学者',
  },
  {
    id: '18:6' as const,
    name: '18:6 进阶',
    fastingHours: 18,
    eatingHours: 6,
    description: '进阶挑战，效果更显著',
  },
  {
    id: '20:4' as const,
    name: '20:4 勇士',
    fastingHours: 20,
    eatingHours: 4,
    description: '勇士方案，适合有经验者',
  },
  {
    id: 'custom' as const,
    name: '自定义',
    fastingHours: 16,
    eatingHours: 8,
    description: '自定义你的断食计划',
  },
];

// Mood options
export const MOOD_OPTIONS = [
  { value: 1, label: '很差', emoji: '😫' },
  { value: 2, label: '较差', emoji: '😔' },
  { value: 3, label: '一般', emoji: '😐' },
  { value: 4, label: '不错', emoji: '🙂' },
  { value: 5, label: '很好', emoji: '😄' },
];

// Animation durations
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Debounce delay
export const DEBOUNCE_DELAY = 300;

// Pagination
export const PAGE_SIZE = 20;
