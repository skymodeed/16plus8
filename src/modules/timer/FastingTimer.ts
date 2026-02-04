// Fasting timer core logic

import {
  createFastingRecord,
  updateFastingRecord,
  getCurrentFastingRecord,
  supabase,
} from '@/services/supabase';
import { useTimerStore, useSettingsStore } from '@/stores';
import { FastingRecord, TimerStatus, FastingRecordStatus } from '@/types';
import {
  formatDateTime,
  addHoursToDate,
  getDifferenceInSeconds,
  getDifferenceInMinutes,
  isDatePast,
  formatDate,
} from '@/utils/date';

class FastingTimer {
  private store = useTimerStore;
  private settingsStore = useSettingsStore;
  private countdownInterval: NodeJS.Timeout | null = null;

  // Start eating window
  async startEatingWindow(plannedDurationHours: number): Promise<FastingRecord | null> {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) {
      throw new Error('User not authenticated');
    }

    const startTime = new Date().toISOString();
    const endTime = addHoursToDate(startTime, plannedDurationHours).toISOString();
    const plannedDuration = plannedDurationHours * 60; // Convert to minutes

    try {
      // Create record in database
      const { data: record, error } = await createFastingRecord({
        userId: user.id,
        startTime,
        endTime,
        plannedDuration,
        status: 'ongoing',
      });

      if (error || !record) {
        throw error || new Error('Failed to create fasting record');
      }

      // Update store
      this.store.getState().startEating(startTime, endTime, plannedDuration, record);

      // Start countdown
      this.startCountdown(endTime);

      return record;
    } catch (error) {
      console.error('Error starting eating window:', error);
      throw error;
    }
  }

  // End eating window
  async endEatingWindow(note?: string, mood?: number): Promise<FastingRecord | null> {
    const currentRecord = this.store.getState().currentRecord;
    if (!currentRecord) {
      throw new Error('No active eating window');
    }

    const endTime = new Date().toISOString();
    const actualDuration = getDifferenceInMinutes(endTime, currentRecord.startTime);

    try {
      // Update record in database
      const { data: record, error } = await updateFastingRecord(currentRecord.id, {
        endTime,
        actualDuration,
        status: 'completed',
        note,
        mood,
      });

      if (error) {
        throw error;
      }

      // Stop countdown
      this.stopCountdown();

      // Update store
      this.store.getState().endEating();

      return record;
    } catch (error) {
      console.error('Error ending eating window:', error);
      throw error;
    }
  }

  // Cancel current window
  async cancelCurrentWindow(): Promise<void> {
    const currentRecord = this.store.getState().currentRecord;
    if (!currentRecord) {
      return;
    }

    try {
      await updateFastingRecord(currentRecord.id, {
        status: 'cancelled',
      });

      this.stopCountdown();
      this.store.getState().reset();
    } catch (error) {
      console.error('Error cancelling window:', error);
      throw error;
    }
  }

  // Restore timer state on app start
  async restoreTimer(): Promise<void> {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    try {
      const { data: record } = await getCurrentFastingRecord(user.id);

      if (!record || record.status !== 'ongoing') {
        this.store.getState().reset();
        return;
      }

      // Check if the eating window has expired
      if (record.endTime && isDatePast(record.endTime)) {
        // Auto-complete the record
        await this.endEatingWindow();
        return;
      }

      // Restore state
      this.store.getState().startEating(
        record.startTime,
        record.endTime || '',
        record.plannedDuration,
        record
      );

      // Restart countdown if still within window
      if (record.endTime && !isDatePast(record.endTime)) {
        this.startCountdown(record.endTime);
      }
    } catch (error) {
      console.error('Error restoring timer:', error);
    }
  }

  // Start countdown timer
  private startCountdown(endTime: string): void {
    this.stopCountdown();

    const updateCountdown = () => {
      const now = new Date().toISOString();
      const remainingSeconds = Math.max(0, getDifferenceInSeconds(endTime, now));
      const totalSeconds = this.store.getState().plannedDuration * 60;
      const progress = Math.min(100, ((totalSeconds - remainingSeconds) / totalSeconds) * 100);

      this.store.getState().updateCountdown(remainingSeconds, progress);

      if (remainingSeconds <= 0) {
        this.stopCountdown();
        this.store.getState().setStatus('fasting');
      }
    };

    // Initial update
    updateCountdown();

    // Set interval for updates
    this.countdownInterval = setInterval(updateCountdown, 1000);
  }

  // Stop countdown timer
  private stopCountdown(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
  }

  // Get remaining time formatted
  getRemainingTime(): { hours: number; minutes: number; seconds: number } {
    const remainingSeconds = this.store.getState().remainingSeconds;
    const hours = Math.floor(remainingSeconds / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;
    return { hours, minutes, seconds };
  }

  // Get progress percentage
  getProgress(): number {
    return this.store.getState().progress;
  }

  // Get timer status
  getStatus(): TimerStatus {
    return this.store.getState().status;
  }

  // Cleanup
  cleanup(): void {
    this.stopCountdown();
  }
}

export const fastingTimer = new FastingTimer();
