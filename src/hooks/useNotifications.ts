// Notifications hook

import { useEffect, useState, useCallback } from 'react';
import { notificationManager } from '@/modules/notifications';
import { NotificationSettings } from '@/types';

export const useNotifications = () => {
  const [hasPermission, setHasPermission] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check permissions on mount
  useEffect(() => {
    checkPermissions();
  }, []);

  // Check notification permissions
  const checkPermissions = useCallback(async () => {
    const { granted } = await notificationManager.checkPermissions();
    setHasPermission(granted);
    return granted;
  }, []);

  // Request permissions
  const requestPermissions = useCallback(async () => {
    setIsLoading(true);
    try {
      const granted = await notificationManager.requestPermissions();
      setHasPermission(granted);
      return granted;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Schedule daily reminder
  const scheduleDailyReminder = useCallback(async (time: string, days: number[]) => {
    if (!hasPermission) return;
    await notificationManager.scheduleDailyReminder(time, days);
  }, [hasPermission]);

  // Cancel all notifications
  const cancelAllNotifications = useCallback(async () => {
    await notificationManager.cancelAllNotifications();
  }, []);

  return {
    hasPermission,
    isLoading,
    requestPermissions,
    checkPermissions,
    scheduleDailyReminder,
    cancelAllNotifications,
  };
};
