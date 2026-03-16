// features/dashboard/dashboard.config.ts

import { DashboardPeriod, StaffActivityType } from './dashboard.types';

export const DASHBOARD_ERROR_MESSAGES = {
  FETCH_STATS_FAILED: 'Failed to load dashboard statistics.',
  FETCH_TASK_COMPLETION_FAILED: 'Failed to load task completion data.',
  FETCH_STAFF_ACTIVITY_FAILED: 'Failed to load staff activity data.',
  FETCH_RECENT_ACTIVITIES_FAILED: 'Failed to load recent activities.',
  FETCH_TOP_PERFORMERS_FAILED: 'Failed to load top performers.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
};

export const DASHBOARD_PERIODS: { value: DashboardPeriod; label: string }[] = [
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'quarter', label: 'This Quarter' },
];

export const STAT_ICON_COLORS = {
  primary: {
    color: 'text-blue-600',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  success: {
    color: 'text-green-600',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
  },
  warning: {
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
  },
  danger: {
    color: 'text-red-600',
    bgColor: 'bg-red-100 dark:bg-red-900/30',
  },
  purple: {
    color: 'text-purple-600',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
};

export const STAFF_ACTIVITY_COLORS: Record<StaffActivityType, string> = {
  Active: '#22c55e',
  'On Break': '#eab308',
  Offline: '#ef4444',
};

export const CHART_COLORS = {
  completed: '#22c55e',
  assigned: '#3b82f6',
  pending: '#eab308',
  overdue: '#ef4444',
};

export const ACTIVITY_STATUS_CONFIG = {
  completed: {
    label: 'Done',
    className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    icon: '✅',
  },
  'in-progress': {
    label: 'Active',
    className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    icon: '🔄',
  },
  issue: {
    label: 'Issue',
    className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    icon: '⚠️',
  },
  'check-in': {
    label: 'Check-in',
    className: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    icon: '📍',
  },
};

export const DEFAULT_RECENT_ACTIVITIES_LIMIT = 6;
export const DEFAULT_TOP_PERFORMERS_LIMIT = 5;

export const REFRESH_INTERVAL = 60000; // 1 minute