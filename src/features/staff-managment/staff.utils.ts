// features/staff/staff.utils.ts

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { OnlineStatus, Staff } from './staff.types';
import { ONLINE_STATUS_CONFIG } from './staff.config';

dayjs.extend(relativeTime);

/**
 * Get online status configuration
 */
export const getOnlineStatusConfig = (status: OnlineStatus) => {
  return ONLINE_STATUS_CONFIG[status] || ONLINE_STATUS_CONFIG.offline;
};

/**
 * Calculate staff level based on points
 */
export const calculateLevel = (points: number): number => {
  return Math.floor(points / 400) + 1;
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
 * Format last seen time using dayjs
 */
export const formatLastSeen = (lastSeen: string | undefined): string => {
  if (!lastSeen) return 'Never';
  return dayjs(lastSeen).fromNow();
};

/**
 * Format date using dayjs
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
 * Get completion rate color class
 */
export const getCompletionRateColor = (rate: number): string => {
  if (rate >= 90) return 'bg-green-500';
  if (rate >= 70) return 'bg-yellow-500';
  return 'bg-red-500';
};

/**
 * Get overdue rate color class
 */
export const getOverdueRateColor = (rate: number): string => {
  if (rate <= 5) return 'text-green-600';
  if (rate <= 10) return 'text-yellow-600';
  return 'text-red-600';
};

/**
 * Calculate completion rate percentage
 */
export const calculateCompletionRate = (overdueRate: number): number => {
  return 100 - overdueRate;
};

/**
 * Format hours
 */
export const formatHours = (hours: number): string => {
  return `${hours.toFixed(1)} hrs`;
};

/**
 * Sort staff by criteria
 */
export const sortStaff = (
  staff: Staff[],
  sortBy: string,
  order: 'asc' | 'desc'
): Staff[] => {
  return [...staff].sort((a, b) => {
    let aValue: any = (a as any)[sortBy];
    let bValue: any = (b as any)[sortBy];

    // Handle string comparison
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (aValue < bValue) return order === 'asc' ? -1 : 1;
    if (aValue > bValue) return order === 'asc' ? 1 : -1;
    return 0;
  });
};

/**
 * Filter staff by search query
 */
export const filterStaffBySearch = (staff: Staff[], query: string): Staff[] => {
  if (!query) return staff;
  
  const lowerQuery = query.toLowerCase();
  return staff.filter(
    (s) =>
      s.name.toLowerCase().includes(lowerQuery) ||
      s.employeeCode.toLowerCase().includes(lowerQuery) ||
      s.phone.includes(query) ||
      s.email?.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Filter staff by zone
 */
export const filterStaffByZone = (staff: Staff[], zoneId: string): Staff[] => {
  if (!zoneId || zoneId === 'all') return staff;
  return staff.filter((s) => s.zoneId === zoneId);
};

/**
 * Filter staff by status
 */
export const filterStaffByStatus = (
  staff: Staff[],
  status: OnlineStatus | 'all'
): Staff[] => {
  if (!status || status === 'all') return staff;
  return staff.filter((s) => s.onlineStatus === status);
};

/**
 * Get performance insights
 */
export const getPerformanceInsights = (performance: {
  avgTime: number;
  overdueRate: number;
  rating: number;
}): {
  speed: 'fast' | 'average' | 'slow';
  reliability: 'high' | 'medium' | 'low';
  quality: 'excellent' | 'good' | 'needs_improvement';
} => {
  return {
    speed: performance.avgTime <= 2 ? 'fast' : performance.avgTime <= 4 ? 'average' : 'slow',
    reliability:
      performance.overdueRate <= 5
        ? 'high'
        : performance.overdueRate <= 10
        ? 'medium'
        : 'low',
    quality:
      performance.rating >= 4.5
        ? 'excellent'
        : performance.rating >= 4
        ? 'good'
        : 'needs_improvement',
  };
};

/**
 * Calculate total working hours
 */
export const calculateTotalHours = (taskHours: number, idleHours: number): number => {
  return taskHours + idleHours;
};

/**
 * Calculate utilization percentage
 */
export const calculateUtilization = (taskHours: number, totalHours: number): number => {
  if (totalHours === 0) return 0;
  return Math.round((taskHours / totalHours) * 100);
};

/**
 * Get rank suffix (1st, 2nd, 3rd, etc.)
 */
export const getRankSuffix = (rank: number): string => {
  const lastDigit = rank % 10;
  const lastTwoDigits = rank % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
    return `${rank}th`;
  }

  switch (lastDigit) {
    case 1:
      return `${rank}st`;
    case 2:
      return `${rank}nd`;
    case 3:
      return `${rank}rd`;
    default:
      return `${rank}th`;
  }
};