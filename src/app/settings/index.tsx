// Settings index page

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSettingsStore } from '@/stores';
import { Card } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

interface SettingItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value?: string;
  onPress: () => void;
}

const SettingItem: React.FC<SettingItemProps> = ({ icon, title, value, onPress }) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress}>
    <View style={styles.settingIcon}>
      <Ionicons name={icon} size={22} color={colors.primary[500]} />
    </View>
    <View style={styles.settingContent}>
      <Text style={styles.settingTitle}>{title}</Text>
      {value && <Text style={styles.settingValue}>{value}</Text>}
    </View>
    <Ionicons name="chevron-forward" size={20} color={colors.gray[400]} />
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const router = useRouter();
  const settings = useSettingsStore();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Fasting Settings */}
        <Card variant="elevated" style={styles.card}>
          <Text style={styles.sectionTitle}>断食设置</Text>
          <SettingItem
            icon="timer-outline"
            title="断食计划"
            value={settings.fastingType}
            onPress={() => router.push('/settings/fasting-plan')}
          />
          <View style={styles.divider} />
          <SettingItem
            icon="time-outline"
            title="进食窗口"
            value={`${settings.eatingWindowStart} (${settings.eatingWindowDuration}小时)`}
            onPress={() => router.push('/settings/fasting-plan')}
          />
        </Card>

        {/* Notification Settings */}
        <Card variant="elevated" style={styles.card}>
          <Text style={styles.sectionTitle}>通知</Text>
          <SettingItem
            icon="notifications-outline"
            title="提醒设置"
            value={settings.reminderEnabled ? '已开启' : '已关闭'}
            onPress={() => router.push('/settings/notifications')}
          />
        </Card>

        {/* App Info */}
        <Card variant="elevated" style={styles.card}>
          <Text style={styles.sectionTitle}>关于</Text>
          <SettingItem
            icon="information-circle-outline"
            title="关于应用"
            onPress={() => router.push('/settings/about')}
          />
          <View style={styles.divider} />
          <SettingItem
            icon="document-text-outline"
            title="隐私政策"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingItem
            icon="shield-checkmark-outline"
            title="服务条款"
            onPress={() => {}}
          />
        </Card>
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
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[4],
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing[3],
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: typography.sizes.base,
    color: colors.text.primary,
  },
  settingValue: {
    fontSize: typography.sizes.sm,
    color: colors.text.muted,
    marginTop: spacing[0.5],
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing[14],
  },
});
