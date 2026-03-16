// features/dashboard/dashboard.utils.ts

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import isToday from 'dayjs/plugin/isToday';
import isYesterday from 'dayjs/plugin/isYesterday';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import {
  TrendDirection,
  ActivityStatus,
  DashboardPeriod,
  TaskCompletionDataPoint,
} from './dashboard.types';
import { ACTIVITY_STATUS_CONFIG, STAFF_ACTIVITY_COLORS } from './dashboard.config';

dayjs.extend(relativeTime);
dayjs.extend(isToday);
dayjs.extend(isYesterday);
dayjs.extend(weekOfYear);

/**
 * Format timestamp to relative time
 */
export const formatRelativeTime = (timestamp: string): string => {
  return dayjs(timestamp).fromNow();
};

/**
 * Format date for display
 */
export const formatDate = (date: string, format: string = 'MMM DD, YYYY'): string => {
  return dayjs(date).format(format);
};

/**
 * Format date and time
 */
export const formatDateTime = (date: string): string => {
  return dayjs(date).format('MMM DD, YYYY hh:mm A');
};

/**
 * Get short day name (Mon, Tue, etc.)
 */
export const getShortDayName = (date: string): string => {
  return dayjs(date).format('ddd');
};

/**
 * Check if date is today
 */
export const isDateToday = (date: string): boolean => {
  return dayjs(date).isToday();
};

/**
 * Check if date is yesterday
 */
export const isDateYesterday = (date: string): boolean => {
  return dayjs(date).isYesterday();
};

/**
 * Get dates for the last N days
 */
export const getLastNDays = (days: number): string[] => {
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    dates.push(dayjs().subtract(i, 'day').format('YYYY-MM-DD'));
  }
  return dates;
};

/**
 * Get activity status configuration
 */
export const getActivityStatusConfig = (status: ActivityStatus) => {
  return ACTIVITY_STATUS_CONFIG[status] || ACTIVITY_STATUS_CONFIG['check-in'];
};

/**
 * Get staff activity color
 */
export const getStaffActivityColor = (name: string): string => {
  return STAFF_ACTIVITY_COLORS[name as keyof typeof STAFF_ACTIVITY_COLORS] || '#94a3b8';
};

/**
 * Calculate trend direction based on change value
 */
export const getTrendDirection = (change: number): TrendDirection => {
  return change >= 0 ? 'up' : 'down';
};

/**
 * Format change percentage
 */
export const formatChangePercentage = (value: number): string => {
  const prefix = value >= 0 ? '+' : '';
  return `${prefix}${value.toFixed(1)}%`;
};

/**
 * Format large numbers (e.g., 1234 -> 1.2K)
 */
export const formatLargeNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

/**
 * Calculate completion rate
 */
export const calculateCompletionRate = (completed: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

/**
 * Get period date range
 */
export const getPeriodDateRange = (period: DashboardPeriod): { start: string; end: string } => {
  const end = dayjs().format('YYYY-MM-DD');
  let start: string;

  switch (period) {
    case 'week':
      start = dayjs().subtract(7, 'day').format('YYYY-MM-DD');
      break;
    case 'month':
      start = dayjs().subtract(30, 'day').format('YYYY-MM-DD');
      break;
    case 'quarter':
      start = dayjs().subtract(90, 'day').format('YYYY-MM-DD');
      break;
    default:
      start = dayjs().subtract(7, 'day').format('YYYY-MM-DD');
  }

  return { start, end };
};

/**
 * Get initials from name
 */
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Calculate average completion time from data
 */
export const calculateAverageCompletion = (data: TaskCompletionDataPoint[]): number => {
  if (data.length === 0) return 0;
  
  const totalCompleted = data.reduce((sum, item) => sum + item.completed, 0);
  const totalAssigned = data.reduce((sum, item) => sum + item.assigned, 0);
  
  return calculateCompletionRate(totalCompleted, totalAssigned);
};

/**
 * Get greeting based on time of day
 */
export const getGreeting = (): string => {
  const hour = dayjs().hour();
  
  if (hour < 12) {
    return 'Good morning';
  } else if (hour < 17) {
    return 'Good afternoon';
  } else {
    return 'Good evening';
  }
};

/**
 * Format duration in hours
 */
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

/**
 * Get week number of the year
 */
export const getCurrentWeekNumber = (): number => {
  return dayjs().week();
};

/**
 * Compare two dates
 */
export const compareDates = (date1: string, date2: string): number => {
  return dayjs(date1).diff(dayjs(date2));
};

/**
 * Sort activities by timestamp (newest first)
 */
export const sortActivitiesByTime = <T extends { timestamp: string }>(activities: T[]): T[] => {
  return [...activities].sort((a, b) => compareDates(b.timestamp, a.timestamp));
};