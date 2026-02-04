// Home screen - Timer display and controls

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTimer } from '@/hooks';
import { Button, Card, ProgressRing } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';
import { formatCountdown } from '@/utils/date';

export default function TimerScreen() {
  const {
    status,
    startTime,
    endTime,
    remainingSeconds,
    progress,
    startEating,
    endEating,
    cancelEating,
  } = useTimer();

  const [displayTime, setDisplayTime] = useState('00:00:00');

  // Update display time when remaining seconds change
  useEffect(() => {
    setDisplayTime(formatCountdown(remainingSeconds));
  }, [remainingSeconds]);

  // Handle start eating
  const handleStartEating = async () => {
    try {
      await startEating();
    } catch (error) {
      Alert.alert('错误', '开始进食窗口失败');
    }
  };

  // Handle end eating
  const handleEndEating = async () => {
    try {
      await endEating();
      Alert.alert('恭喜', '你已完成本次进食窗口！');
    } catch (error) {
      Alert.alert('错误', '结束进食窗口失败');
    }
  };

  // Handle cancel
  const handleCancel = async () => {
    Alert.alert(
      '确认取消',
      '确定要取消当前的进食窗口吗？',
      [
        { text: '继续', style: 'cancel' },
        {
          text: '取消',
          style: 'destructive',
          onPress: async () => {
            try {
              await cancelEating();
            } catch (error) {
              Alert.alert('错误', '取消失败');
            }
          },
        },
      ]
    );
  };

  const getStatusColor = () => {
    switch (status) {
      case 'eating':
        return colors.fasting.eating;
      case 'fasting':
        return colors.fasting.fasting;
      default:
        return colors.gray[400];
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'eating':
        return '进食中';
      case 'fasting':
        return '断食中';
      default:
        return '准备开始';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Status Card */}
        <Card variant="elevated" padding="lg" style={styles.statusCard}>
          <View style={styles.statusContainer}>
            <ProgressRing
              progress={progress}
              size="xl"
              color={getStatusColor()}
              style={styles.progressRing}
            >
              <View style={styles.timerContent}>
                <Text style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20', color: getStatusColor() }]}>
                  {getStatusText()}
                </Text>
                <Text style={styles.timerText}>
                  {status === 'idle' ? '--:--:--' : displayTime}
                </Text>
                <Text style={styles.timerLabel}>
                  {status === 'eating' ? '剩余进食时间' : status === 'fasting' ? '已断食' : '点击开始'}
                </Text>
              </View>
            </ProgressRing>
          </View>
        </Card>

        {/* Controls */}
        <View style={styles.controls}>
          {status === 'idle' && (
            <Button
              title="开始进食"
              variant="primary"
              size="lg"
              onPress={handleStartEating}
              style={styles.mainButton}
            />
          )}

          {status === 'eating' && (
            <>
              <Button
                title="结束进食"
                variant="primary"
                size="lg"
                onPress={handleEndEating}
                style={styles.mainButton}
              />
              <Button
                title="取消"
                variant="outline"
                size="md"
                onPress={handleCancel}
                style={styles.secondaryButton}
              />
            </>
          )}

          {status === 'fasting' && (
            <Button
              title="开始下一轮"
              variant="primary"
              size="lg"
              onPress={handleStartEating}
              style={styles.mainButton}
            />
          )}
        </View>

        {/* Info Cards */}
        <View style={styles.infoContainer}>
          <Card variant="outlined" padding="md" style={styles.infoCard}>
            <Text style={styles.infoLabel}>当前状态</Text>
            <Text style={styles.infoValue}>{getStatusText()}</Text>
          </Card>
          <Card variant="outlined" padding="md" style={styles.infoCard}>
            <Text style={styles.infoLabel}>今日进度</Text>
            <Text style={styles.infoValue}>{Math.round(progress)}%</Text>
          </Card>
        </View>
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
  statusCard: {
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
    paddingVertical: spacing[6],
  },
  progressRing: {
    marginBottom: spacing[4],
  },
  timerContent: {
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: 100,
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.medium,
    marginBottom: spacing[3],
  },
  timerText: {
    fontSize: typography.sizes['5xl'],
    fontFamily: typography.fonts.bold,
    color: colors.text.primary,
    letterSpacing: 2,
  },
  timerLabel: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
    marginTop: spacing[2],
  },
  controls: {
    gap: spacing[3],
  },
  mainButton: {
    width: '100%',
  },
  secondaryButton: {
    width: '100%',
  },
  infoContainer: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  infoCard: {
    flex: 1,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
    marginBottom: spacing[1],
  },
  infoValue: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.fonts.semibold,
    color: colors.text.primary,
  },
});
