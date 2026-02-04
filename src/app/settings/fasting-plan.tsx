// Fasting plan settings page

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
import { useSettingsStore } from '@/stores';
import { Card, Button } from '@/components/ui';
import { FASTING_PLANS } from '@/config/app.config';
import { colors, spacing, typography } from '@/theme';
import { FastingType } from '@/types';

interface PlanCardProps {
  plan: typeof FASTING_PLANS[number];
  isSelected: boolean;
  onSelect: () => void;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, isSelected, onSelect }) => (
  <TouchableOpacity
    style={[
      styles.planCard,
      isSelected && styles.planCardSelected,
    ]}
    onPress={onSelect}
  >
    <View style={styles.planHeader}>
      <Text style={[styles.planName, isSelected && styles.planTextSelected]}>
        {plan.name}
      </Text>
      {isSelected && (
        <Ionicons name="checkmark-circle" size={24} color={colors.primary[500]} />
      )}
    </View>
    <Text style={[styles.planDescription, isSelected && styles.planTextSelected]}>
      {plan.description}
    </Text>
    <View style={styles.planStats}>
      <View style={styles.statItem}>
        <Text style={[styles.statValue, isSelected && styles.planTextSelected]}>
          {plan.fastingHours}h
        </Text>
        <Text style={[styles.statLabel, isSelected && styles.planTextSelected]}>
          断食
        </Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={[styles.statValue, isSelected && styles.planTextSelected]}>
          {plan.eatingHours}h
        </Text>
        <Text style={[styles.statLabel, isSelected && styles.planTextSelected]}>
          进食
        </Text>
      </View>
    </View>
  </TouchableOpacity>
);

export default function FastingPlanScreen() {
  const settings = useSettingsStore();

  const handleSelectPlan = (planId: FastingType) => {
    if (planId === settings.fastingType) return;

    Alert.alert(
      '切换断食计划',
      `确定要切换到 ${FASTING_PLANS.find(p => p.id === planId)?.name} 吗？`,
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          onPress: () => {
            settings.setFastingType(planId);
            const plan = FASTING_PLANS.find(p => p.id === planId);
            if (plan) {
              settings.setEatingWindowDuration(plan.eatingHours);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>选择断食计划</Text>
        <Text style={styles.subtitle}>
          根据你的生活习惯选择最适合的断食方案
        </Text>

        <View style={styles.plansContainer}>
          {FASTING_PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isSelected={settings.fastingType === plan.id}
              onSelect={() => handleSelectPlan(plan.id)}
            />
          ))}
        </View>

        <Card variant="outlined" padding="lg" style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={colors.primary[500]} />
          <Text style={styles.infoText}>
            建议初学者从 16:8 方案开始，逐渐适应后再尝试更长的断食时间。
          </Text>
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
  },
  title: {
    fontSize: typography.sizes['2xl'],
    fontFamily: typography.fonts.bold,
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
    marginBottom: spacing[6],
  },
  plansContainer: {
    gap: spacing[3],
  },
  planCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing[5],
    borderWidth: 2,
    borderColor: colors.border,
  },
  planCardSelected: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[2],
  },
  planName: {
    fontSize: typography.sizes.xl,
    fontFamily: typography.fonts.bold,
    color: colors.text.primary,
  },
  planTextSelected: {
    color: colors.primary[700],
  },
  planDescription: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
    marginBottom: spacing[4],
  },
  planStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: typography.sizes['2xl'],
    fontFamily: typography.fonts.bold,
    color: colors.text.primary,
  },
  statLabel: {
    fontSize: typography.sizes.xs,
    color: colors.text.secondary,
    marginTop: spacing[0.5],
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  infoCard: {
    marginTop: spacing[6],
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[3],
  },
  infoText: {
    flex: 1,
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
    lineHeight: 20,
  },
});