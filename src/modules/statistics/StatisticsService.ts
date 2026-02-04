// Statistics service module

import { getFastingRecords, getCheckInRecords, supabase } from '@/services/supabase';
import {
  FastingRecord,
  FastingStats,
  WeeklyDataPoint,
  MonthlyDataPoint,
  DailyRecord,
  CheckInRecord,
} from '@/types';
import {
  formatDate,
  getCurrentWeekRange,
  getCurrentMonthRange,
  getDaysInInterval,
  getDifferenceInMinutes,
  areSameDay,
  getStartOfDay,
  parseISO,
} from '@/utils/date';
import { StatisticsSummary, StatisticsOptions, StreakInfo } from './types';

class StatisticsService {
  // Get comprehensive statistics
  async getStatistics(
    userId: string,
    options: StatisticsOptions = { range: 'week' }
  ): Promise<StatisticsSummary> {
    let startDate: Date;
    let endDate: Date;

    switch (options.range) {
      case 'week':
        ({ start: startDate, end: endDate } = getCurrentWeekRange());
        break;
      case 'month':
        ({ start: startDate, end: endDate } = getCurrentMonthRange());
        break;
      case 'year':
        startDate = new Date();
        startDate.setFullYear(startDate.getFullYear() - 1);
        endDate = new Date();
        break;
      default:
        ({ start: startDate, end: endDate } = getCurrentWeekRange());
    }

    const startDateStr = formatDate(startDate, 'yyyy-MM-dd');
    const endDateStr = formatDate(endDate, 'yyyy-MM-dd');

    // Fetch records
    const { data: records } = await getFastingRecords(userId, {
      startDate: startDateStr,
      endDate: endDateStr,
    });

    const fastingRecords = records || [];

    // Calculate statistics
    const stats = this.calculateFastingStats(fastingRecords);
    const weeklyData = this.aggregateWeeklyData(fastingRecords, startDate, endDate);
    const monthlyData = this.aggregateMonthlyData(fastingRecords);
    const dailyRecords = await this.getDailyRecords(userId, startDate, endDate);

    return {
      ...stats,
      weeklyData,
      monthlyData,
      dailyRecords,
    };
  }

  // Calculate basic fasting statistics
  private calculateFastingStats(records: FastingRecord[]): FastingStats {
    const completedRecords = records.filter((r) => r.status === 'completed');
    const totalDays = records.length;
    const completedDays = completedRecords.length;

    // Calculate total fasting hours
    const totalFastingMinutes = completedRecords.reduce((sum, record) => {
      if (record.actualDuration) {
        return sum + record.actualDuration;
      }
      if (record.endTime) {
        return sum + getDifferenceInMinutes(record.endTime, record.startTime);
      }
      return sum;
    }, 0);

    const totalFastingHours = totalFastingMinutes / 60;
    const averageFastingHours = completedDays > 0 ? totalFastingHours / completedDays : 0;

    // Calculate completion rate
    const completionRate = totalDays > 0 ? completedDays / totalDays : 0;

    // Calculate streaks (placeholder - would need check-in records)
    const currentStreak = 0; // To be calculated from check-ins
    const longestStreak = 0; // To be calculated from check-ins

    return {
      totalDays,
      completedDays,
      currentStreak,
      longestStreak,
      averageFastingHours: Math.round(averageFastingHours * 10) / 10,
      completionRate: Math.round(completionRate * 100) / 100,
      totalFastingHours: Math.round(totalFastingHours * 10) / 10,
    };
  }

  // Aggregate data for weekly chart
  private aggregateWeeklyData(
    records: FastingRecord[],
    startDate: Date,
    endDate: Date
  ): WeeklyDataPoint[] {
    const days = getDaysInInterval(startDate, endDate);

    return days.map((day) => {
      const dateStr = formatDate(day, 'yyyy-MM-dd');
      const dayRecords = records.filter((r) => {
        const recordDate = formatDate(r.startTime, 'yyyy-MM-dd');
        return recordDate === dateStr && r.status === 'completed';
      });

      const totalHours = dayRecords.reduce((sum, r) => {
        const duration = r.actualDuration || 0;
        return sum + duration / 60;
      }, 0);

      return {
        date: dateStr,
        fastingHours: Math.round(totalHours * 10) / 10,
        isCompleted: dayRecords.length > 0,
      };
    });
  }

  // Aggregate data for monthly chart
  private aggregateMonthlyData(records: FastingRecord[]): MonthlyDataPoint[] {
    // Group records by week
    const weekMap = new Map<string, FastingRecord[]>();

    records.forEach((record) => {
      const date = parseISO(record.startTime);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay());
      const weekKey = formatDate(weekStart, 'yyyy-MM-dd');

      if (!weekMap.has(weekKey)) {
        weekMap.set(weekKey, []);
      }
      weekMap.get(weekKey)!.push(record);
    });

    // Calculate averages for each week
    return Array.from(weekMap.entries())
      .map(([week, weekRecords]) => {
        const completed = weekRecords.filter((r) => r.status === 'completed');
        const avgHours =
          completed.length > 0
            ? completed.reduce((sum, r) => sum + (r.actualDuration || 0) / 60, 0) /
              completed.length
            : 0;

        return {
          week,
          averageFastingHours: Math.round(avgHours * 10) / 10,
          completionRate:
            weekRecords.length > 0 ? completed.length / weekRecords.length : 0,
        };
      })
      .sort((a, b) => a.week.localeCompare(b.week));
  }

  // Get daily records for calendar view
  private async getDailyRecords(
    userId: string,
    startDate: Date,
    endDate: Date
  ): Promise<DailyRecord[]> {
    const days = getDaysInInterval(startDate, endDate);

    const { data: records } = await getFastingRecords(userId, {
      startDate: formatDate(startDate, 'yyyy-MM-dd'),
      endDate: formatDate(endDate, 'yyyy-MM-dd'),
    });

    const fastingRecords = records || [];

    return days.map((day) => {
      const dateStr = formatDate(day, 'yyyy-MM-dd');
      const dayRecords = fastingRecords.filter((r) => {
        const recordDate = formatDate(r.startTime, 'yyyy-MM-dd');
        return recordDate === dateStr;
      });

      const completedRecord = dayRecords.find((r) => r.status === 'completed');
      const totalHours = completedRecord
        ? (completedRecord.actualDuration || 0) / 60
        : 0;

      return {
        date: dateStr,
        hasRecord: dayRecords.length > 0,
        isCompleted: !!completedRecord,
        fastingHours: totalHours > 0 ? Math.round(totalHours * 10) / 10 : undefined,
        mood: completedRecord?.mood,
      };
    });
  }

  // Calculate streak information
  async getStreakInfo(userId: string): Promise<StreakInfo> {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 365); // Look back 1 year

    const { data: checkIns } = await getCheckInRecords(
      userId,
      formatDate(startDate, 'yyyy-MM-dd'),
      formatDate(endDate, 'yyyy-MM-dd')
    );

    if (!checkIns || checkIns.length === 0) {
      return { currentStreak: 0, longestStreak: 0, streakHistory: [] };
    }

    // Sort by date descending
    const sortedCheckIns = checkIns.sort(
      (a, b) =>
        new Date(b.checkInDate).getTime() - new Date(a.checkInDate).getTime()
    );

    // Calculate current streak
    let currentStreak = 0;
    let checkDate = new Date();
    checkDate.setHours(0, 0, 0, 0);

    for (const checkIn of sortedCheckIns) {
      const checkInDate = getStartOfDay(checkIn.checkInDate);
      if (areSameDay(checkInDate, checkDate)) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Calculate longest streak
    let longestStreak = 0;
    let currentLongest = 0;
    let prevDate: Date | null = null;

    // Sort ascending for longest streak calculation
    const ascendingCheckIns = [...sortedCheckIns].reverse();

    for (const checkIn of ascendingCheckIns) {
      const checkInDate = getStartOfDay(checkIn.checkInDate);

      if (!prevDate) {
        currentLongest = 1;
      } else {
        const diffDays =
          (checkInDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24);
        if (diffDays === 1) {
          currentLongest++;
        } else {
          longestStreak = Math.max(longestStreak, currentLongest);
          currentLongest = 1;
        }
      }

      prevDate = checkInDate;
    }

    longestStreak = Math.max(longestStreak, currentLongest);

    // Generate streak history
    const streakHistory = ascendingCheckIns.map((checkIn) => ({
      date: checkIn.checkInDate,
      inStreak: true,
    }));

    return { currentStreak, longestStreak, streakHistory };
  }

  // Create check-in record
  async checkIn(userId: string, date: string): Promise<void> {
    const { error } = await supabase
      .from('check_in_records')
      .insert([{ user_id: userId, check_in_date: date }]);

    if (error) {
      console.error('Check-in error:', error);
    }
  }
}

export const statisticsService = new StatisticsService();
