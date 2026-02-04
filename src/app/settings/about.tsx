// About page

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { APP_CONFIG } from '@/config/app.config';
import { Card } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* App Info */}
        <View style={styles.appInfo}>
          <View style={styles.appIcon}>
            <Text style={styles.appIconText}>16+8</Text>
          </View>
          <Text style={styles.appName}>{APP_CONFIG.name}</Text>
          <Text style={styles.appVersion}>版本 {APP_CONFIG.version}</Text>
        </View>

        {/* Description */}
        <Card variant="elevated" padding="lg" style={styles.card}>
          <Text style={styles.sectionTitle}>关于 16+8 轻断食</Text>
          <Text style={styles.description}>
            16+8 轻断食是一种间歇性断食方法，每天有 16 小时的断食期和 8 小时的进食窗口。
            这种方法可以帮助控制体重、改善代谢健康，并可能带来其他健康益处。
          </Text>
          <Text style={styles.description}>
            本应用帮助你轻松记录和追踪断食时间，设置个性化提醒，并通过数据可视化了解你的断食习惯。
          </Text>
        </Card>

        {/* Features */}
        <Card variant="elevated" padding="lg" style={styles.card}>
          <Text style={styles.sectionTitle}>主要功能</Text>
          <View style={styles.featureList}>
            <FeatureItem text="智能断食计时器" />
            <FeatureItem text="灵活的断食计划（16:8、18:6、20:4）" />
            <FeatureItem text="个性化推送提醒" />
            <FeatureItem text="详细的断食记录" />
            <FeatureItem text="数据可视化统计" />
            <FeatureItem text="连续打卡追踪" />
          </View>
        </Card>

        {/* Contact */}
        <Card variant="elevated" padding="lg" style={styles.card}>
          <Text style={styles.sectionTitle}>联系我们</Text>
          <Text style={styles.contactText}>
            如有问题或建议，欢迎通过以下方式联系我们：
          </Text>
          <Text style={styles.email}>support@16plus8.app</Text>
        </Card>

        {/* Copyright */}
        <Text style={styles.copyright}>
          © 2024 16+8 轻断食. All rights reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const FeatureItem: React.FC<{ text: string }> = ({ text }) => (
  <View style={styles.featureItem}>
    <View style={styles.bullet} />
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  content: {
    padding: spacing[4],
  },
  appInfo: {
    alignItems: 'center',
    marginBottom: spacing[8],
  },
  appIcon: {
    width: 100,
    height: 100,
    borderRadius: 24,
    backgroundColor: colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  appIconText: {
    fontSize: 28,
    fontFamily: typography.fonts.bold,
    color: colors.white,
  },
  appName: {
    fontSize: typography.sizes['2xl'],
    fontFamily: typography.fonts.bold,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  appVersion: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
  },
  card: {
    marginBottom: spacing[4],
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.fonts.semibold,
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  description: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
    lineHeight: 24,
    marginBottom: spacing[3],
  },
  featureList: {
    gap: spacing[2],
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary[500],
    marginRight: spacing[3],
  },
  featureText: {
    fontSize: typography.sizes.base,
    color: colors.text.primary,
  },
  contactText: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
    marginBottom: spacing[3],
  },
  email: {
    fontSize: typography.sizes.base,
    color: colors.primary[500],
    fontFamily: typography.fonts.medium,
  },
  copyright: {
    textAlign: 'center',
    fontSize: typography.sizes.sm,
    color: colors.text.muted,
    marginTop: spacing[4],
    marginBottom: spacing[6],
  },
});