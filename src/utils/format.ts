// Format utility functions

import { FASTING_PLANS } from '@/config/app.config';
import { FastingType } from '@/types';

// Format fasting type to readable string
export const formatFastingType = (type: FastingType): string => {
  const plan = FASTING_PLANS.find((p) => p.id === type);
  return plan?.name || type;
};

// Format number with commas
export const formatNumber = (num: number): string => {
  return num.toLocaleString('zh-CN');
};

// Format percentage
export const formatPercentage = (value: number, decimals: number = 0): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

// Format progress (0-1 to 0-100%)
export const formatProgress = (progress: number): string => {
  return `${Math.round(progress * 100)}%`;
};

// Truncate text
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

// Format phone number (hide middle digits)
export const maskPhoneNumber = (phone: string): string => {
  if (phone.length !== 11) return phone;
  return `${phone.slice(0, 3)}****${phone.slice(7)}`;
};

// Format email (hide part before @)
export const maskEmail = (email: string): string => {
  const [local, domain] = email.split('@');
  if (!domain) return email;
  const maskedLocal = local.length > 2 ? `${local[0]}***${local[local.length - 1]}` : '***';
  return `${maskedLocal}@${domain}`;
};
