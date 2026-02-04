// Timer hook

import { useEffect, useCallback, useRef } from 'react';
import { fastingTimer, useTimerStore } from '@/modules/timer';
import { notificationManager } from '@/modules/notifications';
import { useSettingsStore } from '@/stores';

export const useTimer = () => {
  const store = useTimerStore();
  const settings = useSettingsStore();
  const initialized = useRef(false);

  // Restore timer state on mount
  useEffect(() => {
    if (!initialized.current) {
      fastingTimer.restoreTimer();
      initialized.current = true;
    }

    return () => {
      fastingTimer.cleanup();
    };
  }, []);

  // Start eating window
  const startEating = useCallback(async () => {
    try {
      const record = await fastingTimer.startEatingWindow(settings.eatingWindowDuration);

      // Schedule notifications if enabled
      if (settings.notificationSettings.enabled && record) {
        const startTime = new Date(record.startTime);
        const endTime = new Date(record.endTime || Date.now());

        await notificationManager.scheduleEatingWindowReminders(
          startTime,
          endTime,
          settings.notificationSettings
        );
      }

      return record;
    } catch (error) {
      console.error('Error starting eating window:', error);
      throw error;
    }
  }, [settings.eatingWindowDuration, settings.notificationSettings]);

  // End eating window
  const endEating = useCallback(async (note?: string, mood?: number) => {
    try {
      const record = await fastingTimer.endEatingWindow(note, mood);

      // Schedule fasting end notification
      if (settings.notificationSettings.enabled) {
        const fastingHours = parseInt(settings.fastingType.split(':')[0]);
        const fastingEndTime = new Date();
        fastingEndTime.setHours(fastingEndTime.getHours() + fastingHours);

        await notificationManager.scheduleFastingEndNotification(fastingEndTime);
      }

      return record;
    } catch (error) {
      console.error('Error ending eating window:', error);
      throw error;
    }
  }, [settings.fastingType, settings.notificationSettings.enabled]);

  // Cancel current window
  const cancelEating = useCallback(async () => {
    try {
      await fastingTimer.cancelCurrentWindow();
      await notificationManager.cancelAllNotifications();
    } catch (error) {
      console.error('Error cancelling eating window:', error);
      throw error;
    }
  }, []);

  return {
    status: store.status,
    startTime: store.startTime,
    endTime: store.endTime,
    remainingSeconds: store.remainingSeconds,
    progress: store.progress,
    currentRecord: store.currentRecord,
    isSyncing: store.isSyncing,
    startEating,
    endEating,
    cancelEating,
  };
};
