// MMKV storage service for encrypted and high-performance storage

import { MMKV } from 'react-native-mmkv';

// Initialize MMKV instance
export const storage = new MMKV({
  id: '16plus8-storage',
  encryptionKey: '16plus8-encryption-key',
});

// Generic get function
export const getItem = <T>(key: string): T | null => {
  try {
    const value = storage.getString(key);
    if (!value) return null;
    return JSON.parse(value) as T;
  } catch (error) {
    console.error(`Error getting item ${key}:`, error);
    return null;
  }
};

// Generic set function
export const setItem = <T>(key: string, value: T): void => {
  try {
    storage.set(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting item ${key}:`, error);
  }
};

// Remove item
export const removeItem = (key: string): void => {
  try {
    storage.delete(key);
  } catch (error) {
    console.error(`Error removing item ${key}:`, error);
  }
};

// Clear all storage
export const clearStorage = (): void => {
  try {
    storage.clearAll();
  } catch (error) {
    console.error('Error clearing storage:', error);
  }
};

// Check if key exists
export const hasKey = (key: string): boolean => {
  return storage.contains(key);
};

// Get all keys
export const getAllKeys = (): string[] => {
  return storage.getAllKeys();
};
