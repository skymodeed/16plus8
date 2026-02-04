// Statistics screen - data visualization

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

const { width } = Dimensions.get('window');

// Mock statistics data
const mockStats = {
  totalDays: 30,
  completedDays: 28,
  currentStreak: 7,
  longestStreak: 14,
  averageFastingHours: 16.5,
  completionRate: 0.93,
};

const StatCard: React.FC<{ title: string; value: string; subtext?: string }> = ({
  title,
  value,
  subtext,
}) => (
  <Card variant="outlined" padding="md" style={styles.statCard}>
    <Text style={styles.statTitle}>{title}</Text>
    <Text style={styles.statValue}>{value}</Text>
    {subtext && <Text style={styles.statSubtext}>{subtext}</Text>}
  </Card>
);

const WeeklyChart: React.FC = () => {
  // Mock data for the last 7 days
  const data = [16, 18, 16.5, 17, 16, 18.5, 17.5];
  const maxValue = Math.max(...data);
  const days = ['一', '二', '三', '四', '五', '六', '日'];

  return (
    <Card variant="elevated" padding="lg" style={styles.chartCard}>
      <Text style={styles.chartTitle}>本周断食时长</Text>
      <View style={styles.chartContainer}>
        {data.map((value, index) => (
          <View key={index} style={styles.barContainer}>
            <View
              style={[
                styles.bar,
                {
                  height: `${(value / maxValue) * 100}%`,
                  backgroundColor: value >= 16 ? colors.success.DEFAULT : colors.warning.DEFAULT,
                },
              ]}
            />
            <Text style={styles.barLabel}>{days[index]}</Text>
          </View>
        ))}
      </View>
      <View style={styles.chartLegend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.success.DEFAULT }]} />
          <Text style={styles.legendText}>达标 (≥16h)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.warning.DEFAULT }]} />
          <Text style={styles.legendText}>未达标</Text>
        </View>
      </View>
    </Card>
  );
};

export default function StatisticsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Summary Stats */}
        <View style={styles.statsGrid}>
          <StatCard
            title="连续打卡"
            value={`${mockStats.currentStreak}天`}
            subtext={`最长 ${mockStats.longestStreak} 天`}
          />
          <StatCard
            title="完成率"
            value={`${Math.round(mockStats.completionRate * 100)}%`}
            subtext={`${mockStats.completedDays}/${mockStats.totalDays} 天`}
          />
          <StatCard
            title="平均断食"
            value={`${mockStats.averageFastingHours}h`}
            subtext="每日平均时长"
          />
          <StatCard
            title="总断食"
            value={`${Math.round(mockStats.totalDays * mockStats.averageFastingHours)}h`}
            subtext="累计时长"
          />
        </View>

        {/* Weekly Chart */}
        <WeeklyChart />

        {/* Streak Calendar Placeholder */}
        <Card variant="elevated" padding="lg" style={styles.streakCard}>
          <Text style={styles.chartTitle}>本月打卡</Text>
          <View style={styles.calendarPlaceholder}>
            <Text style={styles.placeholderText}>📅 日历视图开发中...</Text>
          </View>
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
    gap: spacing[6],
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[3],
  },
  statCard: {
    width: (width - spacing[4] * 2 - spacing[3]) / 2,
  },
  statTitle: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
    marginBottom: spacing[1],
  },
  statValue: {
    fontSize: typography.sizes['2xl'],
    fontFamily: typography.fonts.bold,
    color: colors.text.primary,
  },
  statSubtext: {
    fontSize: typography.sizes.xs,
    color: colors.text.muted,
    marginTop: spacing[1],
  },
  chartCard: {
    marginTop: spacing[2],
  },
  chartTitle: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.fonts.semibold,
    color: colors.text.primary,
    marginBottom: spacing[4],
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
    paddingHorizontal: spacing[2],
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 24,
    borderRadius: 4,
    minHeight: 10,
  },
  barLabel: {
    fontSize: typography.sizes.xs,
    color: colors.text.secondary,
    marginTop: spacing[2],
  },
  chartLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[6],
    marginTop: spacing[4],
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
  },
  streakCard: {
    marginTop: spacing[2],
  },
  calendarPlaceholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.gray[100],
    borderRadius: 12,
  },
  placeholderText: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
  },
});