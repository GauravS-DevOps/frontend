// features/assetTasks/assetTasks.config.ts

import { AssetTaskStats, AssetTaskFilterTab } from './assetTasks.types';

export const DEFAULT_ASSET_TASK_STATS: AssetTaskStats = {
  total: 0,
  open: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
  cancelled: 0,
  critical: 0,
  withHealthReport: 0,
};

export const ASSET_TASKS_ERROR_MESSAGES = {
  default: 'Something went wrong while loading tasks',
  network: 'Network error. Please check your connection.',
  notFound: 'No tasks found for this asset',
  unauthorized: 'You are not authorized to view these tasks',
};

export const ASSET_TASK_FILTER_OPTIONS: { value: AssetTaskFilterTab; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export const ASSET_TASK_STATUS_CONFIG = {
  open: {
    label: 'Open',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    textColor: 'text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  pending: {
    label: 'Pending',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    textColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-200 dark:border-amber-800',
  },
  in_progress: {
    label: 'In Progress',
    bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
    textColor: 'text-indigo-600 dark:text-indigo-400',
    borderColor: 'border-indigo-200 dark:border-indigo-800',
  },
  completed: {
    label: 'Completed',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-600 dark:text-green-400',
    borderColor: 'border-green-200 dark:border-green-800',
  },
  cancelled: {
    label: 'Cancelled',
    bgColor: 'bg-gray-50 dark:bg-gray-900/20',
    textColor: 'text-gray-600 dark:text-gray-400',
    borderColor: 'border-gray-200 dark:border-gray-800',
  },
} as const;