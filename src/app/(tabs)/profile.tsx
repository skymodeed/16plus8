// Profile screen - user center

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks';
import { Card, Button } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
  subtitle?: string;
  showArrow?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
  icon,
  title,
  onPress,
  subtitle,
  showArrow = true,
}) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuIcon}>
      <Ionicons name={icon} size={22} color={colors.primary[500]} />
    </View>
    <View style={styles.menuContent}>
      <Text style={styles.menuTitle}>{title}</Text>
      {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
    </View>
    {showArrow && (
      <Ionicons name="chevron-forward" size={20} color={colors.gray[400]} />
    )}
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  const handleSignOut = () => {
    Alert.alert('确认退出', '确定要退出登录吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '退出',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* User Info Card */}
        <Card variant="elevated" padding="lg" style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.nickname?.charAt(0) || user?.email?.charAt(0) || '?'}
              </Text>
            </View>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {user?.nickname || '未设置昵称'}
            </Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
          </View>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push('/settings')}
          >
            <Ionicons name="create-outline" size={20} color={colors.primary[500]} />
          </TouchableOpacity>
        </Card>

        {/* Streak Card */}
        <Card variant="outlined" padding="lg" style={styles.streakCard}>
          <View style={styles.streakHeader}>
            <Ionicons name="flame" size={24} color={colors.warning.DEFAULT} />
            <Text style={styles.streakTitle}>连续打卡</Text>
          </View>
          <Text style={styles.streakValue}>7 天</Text>
          <Text style={styles.streakSubtext}>继续保持！你已经超越了 60% 的用户</Text>
        </Card>

        {/* Menu List */}
        <Card variant="elevated" style={styles.menuCard}>
          <MenuItem
            icon="timer-outline"
            title="断食计划"
            subtitle="16:8 经典方案"
            onPress={() => router.push('/settings/fasting-plan')}
          />
          <View style={styles.divider} />
          <MenuItem
            icon="notifications-outline"
            title="通知设置"
            subtitle="已开启"
            onPress={() => router.push('/settings/notifications')}
          />
          <View style={styles.divider} />
          <MenuItem
            icon="color-palette-outline"
            title="外观主题"
            subtitle="跟随系统"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <MenuItem
            icon="information-circle-outline"
            title="关于"
            onPress={() => router.push('/settings/about')}
          />
        </Card>

        {/* Sign Out Button */}
        <Button
          title="退出登录"
          variant="outline"
          size="lg"
          onPress={handleSignOut}
          style={styles.signOutButton}
        />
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
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: spacing[4],
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: typography.sizes['2xl'],
    fontFamily: typography.fonts.bold,
    color: colors.primary[600],
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.fonts.semibold,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  userEmail: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
  },
  editButton: {
    padding: spacing[2],
  },
  streakCard: {
    alignItems: 'center',
  },
  streakHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    marginBottom: spacing[2],
  },
  streakTitle: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
  },
  streakValue: {
    fontSize: typography.sizes['4xl'],
    fontFamily: typography.fonts.bold,
    color: colors.warning.DEFAULT,
  },
  streakSubtext: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  menuCard: {
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[4],
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing[3],
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: typography.sizes.base,
    color: colors.text.primary,
    fontFamily: typography.fonts.medium,
  },
  menuSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.text.muted,
    marginTop: spacing[0.5],
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing[14],
  },
  signOutButton: {
    marginTop: spacing[2],
  },
});