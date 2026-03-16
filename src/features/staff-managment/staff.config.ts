// features/staff/staff.config.ts

import { StaffStats } from './staff.types';

export const DEFAULT_STAFF_STATS: StaffStats = {
  total: 0,
  online: 0,
  onTask: 0,
  offline: 0,
};

export const STAFF_ERROR_MESSAGES = {
  FETCH_STAFF_FAILED: 'Failed to load staff. Please try again.',
  FETCH_STATS_FAILED: 'Failed to load statistics.',
  FETCH_DETAIL_FAILED: 'Failed to load staff details.',
  FETCH_PERFORMANCE_FAILED: 'Failed to load performance data.',
  ASSIGN_TASK_FAILED: 'Failed to assign task.',
  CONTACT_FAILED: 'Failed to send message.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
};

export const STAFF_TABLE_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
};

export const PERFORMANCE_PERIODS = [
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'quarter', label: 'Last 3 Months' },
];

export const ONLINE_STATUS_CONFIG = {
  online: {
    label: 'Online',
    className: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400',
    icon: '🟢',
  },
  offline: {
    label: 'Offline',
    className: 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-700 dark:text-gray-300',
    icon: '⚫',
  },
  on_task: {
    label: 'On Task',
    className: 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: '🟡',
  },
};

export const TASK_STATUS_CONFIG = {
  completed: {
    label: 'Done',
    className: 'bg-green-100 text-green-700',
    icon: '✅',
  },
  in_progress: {
    label: 'WIP',
    className: 'bg-blue-100 text-blue-700',
    icon: '🔄',
  },
  failed: {
    label: 'Failed',
    className: 'bg-red-100 text-red-700',
    icon: '❌',
  },
};