// Validation utility functions

import { z } from 'zod';

// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (Chinese mobile)
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
};

// Password validation (at least 6 characters)
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6;
};

// Time format validation (HH:mm)
export const isValidTimeFormat = (time: string): boolean => {
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(time);
};

// Zod schemas
export const emailSchema = z.string().email('请输入有效的邮箱地址');

export const passwordSchema = z.string().min(6, '密码至少需要6个字符');

export const phoneSchema = z.string().regex(/^1[3-9]\d{9}$/, '请输入有效的手机号码');

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: '两次输入的密码不一致',
  path: ['confirmPassword'],
});

export const fastingSettingsSchema = z.object({
  fastingType: z.enum(['16:8', '18:6', '20:4', 'custom']),
  eatingWindowStart: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, '时间格式不正确'),
  eatingWindowDuration: z.number().min(1).max(12),
  reminderEnabled: z.boolean(),
  reminderBeforeStart: z.number().min(0).max(60),
  reminderBeforeEnd: z.number().min(0).max(60),
});

// Type inference
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type FastingSettingsInput = z.infer<typeof fastingSettingsSchema>;
