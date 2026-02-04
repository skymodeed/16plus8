// History screen - fasting records list

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatDate, formatDateTime, formatDuration } from '@/utils/date';
import { Card } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';
import { FastingRecord } from '@/types';

// Mock data for demonstration
const mockRecords: FastingRecord[] = [
  {
    id: '1',
    userId: 'user1',
    startTime: new Date(Date.now() - 86400000).toISOString(),
    endTime: new Date(Date.now() - 82800000).toISOString(),
    plannedDuration: 480,
    actualDuration: 240,
    status: 'completed',
    mood: 4,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 82800000).toISOString(),
  },
  {
    id: '2',
    userId: 'user1',
    startTime: new Date(Date.now() - 172800000).toISOString(),
    endTime: new Date(Date.now() - 169200000).toISOString(),
    plannedDuration: 480,
    actualDuration: 300,
    status: 'completed',
    mood: 5,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 169200000).toISOString(),
  },
];

const RecordItem: React.FC<{ record: FastingRecord }> = ({ record }) => {
  const getStatusColor = () => {
    switch (record.status) {
      case 'completed':
        return colors.success.DEFAULT;
      case 'cancelled':
        return colors.error.DEFAULT;
      default:
        return colors.warning.DEFAULT;
    }
  };

  const getStatusText = () => {
    switch (record.status) {
      case 'completed':
        return '已完成';
      case 'cancelled':
        return '已取消';
      default:
        return '进行中';
    }
  };

  return (
    <Card variant="outlined" padding="md" style={styles.recordItem}>
      <View style={styles.recordHeader}>
        <Text style={styles.recordDate}>
          {formatDate(record.startTime, 'MM月dd日')}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {getStatusText()}
          </Text>
        </View>
      </View>

      <View style={styles.recordDetails}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>开始时间</Text>
          <Text style={styles.detailValue}>
            {formatDateTime(record.startTime)}
          </Text>
        </View>

        {record.endTime && (
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>结束时间</Text>
            <Text style={styles.detailValue}>
              {formatDateTime(record.endTime)}
            </Text>
          </View>
        )}

        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>断食时长</Text>
          <Text style={styles.detailValue}>
            {record.actualDuration
              ? formatDuration(record.actualDuration)
              : '--'}
          </Text>
        </View>

        {record.mood && (
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>心情</Text>
            <Text style={styles.detailValue}>
              {'⭐'.repeat(record.mood)}
            </Text>
          </View>
        )}
      </View>

      {record.note && (
        <View style={styles.noteContainer}>
          <Text style={styles.noteText}>{record.note}</Text>
        </View>
      )}
    </Card>
  );
};

export default function HistoryScreen() {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // TODO: Fetch real data
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={mockRecords}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RecordItem record={item} />}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>暂无记录</Text>
            <Text style={styles.emptySubtext}>开始你的第一次轻断食吧！</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  listContent: {
    padding: spacing[4],
  },
  separator: {
    height: spacing[3],
  },
  recordItem: {
    marginHorizontal: spacing[1],
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  recordDate: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.fonts.semibold,
    color: colors.text.primary,
  },
  statusBadge: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: 100,
  },
  statusText: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.medium,
  },
  recordDetails: {
    gap: spacing[2],
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
  },
  detailValue: {
    fontSize: typography.sizes.base,
    color: colors.text.primary,
    fontFamily: typography.fonts.medium,
  },
  noteContainer: {
    marginTop: spacing[3],
    paddingTop: spacing[3],
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  noteText: {
    fontSize: typography.sizes.sm,
    color: colors.text.secondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing[16],
  },
  emptyText: {
    fontSize: typography.sizes.xl,
    fontFamily: typography.fonts.medium,
    color: colors.text.secondary,
    marginBottom: spacing[2],
  },
  emptySubtext: {
    fontSize: typography.sizes.base,
    color: colors.text.muted,
  },
});