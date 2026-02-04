// Notification settings page

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettingsStore } from '@/stores';
import { useNotifications } from '@/hooks';
import { Card } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

interface ToggleItemProps {
  title: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

const ToggleItem: React.FC<ToggleItemProps> = ({
  title,
  description,
  value,
  onValueChange,
}) => (
  <View style={styles.toggleItem}>
    <View style={styles.toggleContent}>
      <Text style={styles.toggleTitle}>{title}</Text>
      {description && <Text style={styles.toggleDescription}>{description}</Text>}
    </View>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: colors.gray[300], true: colors.primary[500] }}
      thumbColor={colors.white}
    />
  </View>
);

export default function NotificationsScreen() {
  const settings = useSettingsStore();
  const { hasPermission, requestPermissions } = useNotifications();

  const handleToggle = async (key: keyof typeof settings.notificationSettings, value: boolean) => {
    if (!hasPermission && value) {
      const granted = await requestPermissions();
      if (!granted) {
        Alert.alert(
          '需要通知权限',
          '请在设置中开启通知权限以接收提醒',
          [{ text: '确定' }]
        );
        return;
      }
    }
    settings.setNotificationSettings({ [key]: value });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Main Toggle */}
        <Card variant="elevated" padding="lg" style={styles.card}>
          <ToggleItem
            title="启用通知"
            description="接收断食提醒和打卡通知"
            value={settings.notificationSettings.enabled}
            onValueChange={(value) => handleToggle('enabled', value)}
          />
        </Card>

        {/* Reminder Settings */}
        {settings.notificationSettings.enabled && (
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.sectionTitle}>断食提醒</Text>

            <ToggleItem
              title="进食开始前提醒"
              description={`进食窗口开始前 ${settings.reminderBeforeStart} 分钟提醒`}
              value={settings.notificationSettings.eatingStart}
              onValueChange={(value) => handleToggle('eatingStart', value)}
            />
            <View style={styles.divider} />

            <ToggleItem
              title="进食结束前提醒"
              description={`进食窗口结束前 ${settings.reminderBeforeEnd} 分钟提醒`}
              value={settings.notificationSettings.eatingEnd}
              onValueChange={(value) => handleToggle('eatingEnd', value)}
            />
            <View style={styles.divider} />

            <ToggleItem
              title="断食完成提醒"
              description="断食结束时通知你可以开始进食"
              value={settings.notificationSettings.fastingEnd}
              onValueChange={(value) => handleToggle('fastingEnd', value)}
            />
          </Card>
        )}

        {/* Daily Reminder */}
        {settings.notificationSettings.enabled && (
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.sectionTitle}>每日提醒</Text>
            <ToggleItem
              title="每日打卡提醒"
              description="提醒你记录当天的断食情况"
              value={settings.notificationSettings.dailyReminder}
              onValueChange={(value) => handleToggle('dailyReminder', value)}
            />
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  content: {
    padding: spacing[4],
    gap: spacing[4],
  },
  card: {
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.medium,
    color: colors.text.secondary,
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    paddingBottom: spacing[2],
  },
  toggleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing[4],
  },
  toggleContent: {
    flex: 1,
    marginRight: spacing[4],
  },
  toggleTitle: {
    fontSize: typography.sizes.base,
    color: colors.text.primary,
    fontFamily: typography.fonts.medium,
  },
  toggleDescription: {
    fontSize: typography.sizes.sm,
    color: colors.text.muted,
    marginTop: spacing[1],
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing[4],
  },
});