// Notification manager module

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { NotificationType, NotificationPayload, NotificationSettings } from '@/types';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

class NotificationManager {
  // Request notification permissions
  async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  }

  // Check notification permissions
  async checkPermissions(): Promise<{ status: string; granted: boolean }> {
    const { status } = await Notifications.getPermissionsAsync();
    return { status, granted: status === 'granted' };
  }

  // Schedule a local notification
  async scheduleNotification(
    identifier: string,
    payload: NotificationPayload,
    triggerDate: Date
  ): Promise<string | null> {
    try {
      // Cancel existing notification with same identifier
      await this.cancelNotification(identifier);

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: payload.title,
          body: payload.body,
          data: { ...payload.data, type: payload.type },
          sound: 'default',
          badge: 1,
        },
        trigger: {
          date: triggerDate,
        },
      });

      return notificationId;
    } catch (error) {
      console.error('Error scheduling notification:', error);
      return null;
    }
  }

  // Schedule eating window reminders
  async scheduleEatingWindowReminders(
    eatingStartTime: Date,
    eatingEndTime: Date,
    settings: NotificationSettings
  ): Promise<void> {
    const now = new Date();

    // Eating start reminder (before window opens)
    if (settings.eatingStart && settings.reminderOffset > 0) {
      const reminderTime = new Date(eatingStartTime.getTime() - settings.reminderOffset * 60000);
      if (reminderTime > now) {
        await this.scheduleNotification(
          'eating-start-reminder',
          {
            type: 'eating_start',
            title: '进食窗口即将开始',
            body: `您的进食窗口将在${settings.reminderOffset}分钟后开始，准备好享受美食了吗？`,
            data: { action: 'open_app' },
          },
          reminderTime
        );
      }
    }

    // Eating window start notification
    if (eatingStartTime > now) {
      await this.scheduleNotification(
        'eating-start',
        {
          type: 'eating_start',
          title: '进食窗口已开始',
          body: '您的进食窗口已开始，可以开始进食了！',
          data: { action: 'open_app' },
        },
        eatingStartTime
      );
    }

    // Eating end reminder (before window closes)
    if (settings.eatingEnd && settings.reminderOffset > 0) {
      const reminderTime = new Date(eatingEndTime.getTime() - settings.reminderOffset * 60000);
      if (reminderTime > now) {
        await this.scheduleNotification(
          'eating-end-reminder',
          {
            type: 'eating_end',
            title: '进食窗口即将结束',
            body: `您的进食窗口将在${settings.reminderOffset}分钟后关闭，请合理安排饮食。`,
            data: { action: 'open_app' },
          },
          reminderTime
        );
      }
    }

    // Eating window end notification
    if (eatingEndTime > now) {
      await this.scheduleNotification(
        'eating-end',
        {
          type: 'eating_end',
          title: '进食窗口已结束',
          body: '您的进食窗口已结束，断食即将开始。',
          data: { action: 'open_app' },
        },
        eatingEndTime
      );
    }
  }

  // Schedule fasting window end notification (when they can eat again)
  async scheduleFastingEndNotification(fastingEndTime: Date): Promise<void> {
    const now = new Date();
    if (fastingEndTime > now) {
      await this.scheduleNotification(
        'fasting-end',
        {
          type: 'fasting_end',
          title: '断食完成！',
          body: '恭喜完成本次断食，可以开始进食了！',
          data: { action: 'open_app' },
        },
        fastingEndTime
      );
    }
  }

  // Schedule daily reminder
  async scheduleDailyReminder(time: string, days: number[]): Promise<void> {
    const [hour, minute] = time.split(':').map(Number);
    const now = new Date();

    // Cancel existing daily reminder
    await this.cancelNotification('daily-reminder');

    // Create trigger for tomorrow at the specified time
    const triggerDate = new Date();
    triggerDate.setHours(hour, minute, 0, 0);

    if (triggerDate <= now) {
      triggerDate.setDate(triggerDate.getDate() + 1);
    }

    await this.scheduleNotification(
      'daily-reminder',
      {
        type: 'daily_reminder',
        title: '轻断食提醒',
        body: '记得记录今天的断食情况哦！',
        data: { action: 'open_app' },
      },
      triggerDate
    );
  }

  // Cancel a specific notification
  async cancelNotification(identifier: string): Promise<void> {
    try {
      const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
      const notification = scheduledNotifications.find(
        (n) => n.content.data?.identifier === identifier
      );

      if (notification?.identifier) {
        await Notifications.cancelScheduledNotificationAsync(notification.identifier);
      }
    } catch (error) {
      console.error('Error cancelling notification:', error);
    }
  }

  // Cancel all notifications
  async cancelAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error cancelling all notifications:', error);
    }
  }

  // Get all scheduled notifications
  async getScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    return await Notifications.getAllScheduledNotificationsAsync();
  }

  // Set badge count
  async setBadgeCount(count: number): Promise<void> {
    await Notifications.setBadgeCountAsync(count);
  }

  // Clear badge
  async clearBadge(): Promise<void> {
    await Notifications.setBadgeCountAsync(0);
  }

  // Listen to notification received
  addNotificationReceivedListener(callback: (notification: Notifications.Notification) => void) {
    return Notifications.addNotificationReceivedListener(callback);
  }

  // Listen to notification response (user tapped notification)
  addNotificationResponseReceivedListener(
    callback: (response: Notifications.NotificationResponse) => void
  ) {
    return Notifications.addNotificationResponseReceivedListener(callback);
  }
}

export const notificationManager = new NotificationManager();
