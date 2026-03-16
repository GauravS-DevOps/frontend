// features/assetTasks/assetTasks.utils.ts

import { AssetTaskStatus, AssetTaskPriority, AssetTaskType } from './assetTasks.types';
import {
  AlertCircle,
  Clock,
  PlayCircle,
  CheckCircle,
  XCircle,
  ClipboardList,
} from 'lucide-react';

export const getStatusIcon = (status: AssetTaskStatus) => {
  const icons = {
    open: AlertCircle,
    pending: Clock,
    in_progress: PlayCircle,
    completed: CheckCircle,
    cancelled: XCircle,
  };
  return icons[status] || ClipboardList;
};

export const getTaskStatusColor = (status: AssetTaskStatus): string => {
  const colors: Record<AssetTaskStatus, string> = {
    open: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    in_progress: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    cancelled: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  };
  return colors[status] || colors.open;
};

export const getTaskPriorityColor = (priority: AssetTaskPriority): string => {
  const colors: Record<AssetTaskPriority, string> = {
    low: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  };
  return colors[priority] || colors.medium;
};

export const getTaskTypeColor = (type: AssetTaskType): string => {
  const colors: Record<AssetTaskType, string> = {
    maintenance: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    inspection: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
    repair: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
    installation: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    other: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  };
  return colors[type] || colors.other;
};

export const formatTaskText = (text: string): string => {
  return text
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const formatDate = (dateString: string | null): string => {
  if (!dateString) return 'Not set';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDuration = (minutes: number | null): string => {
  if (!minutes) return 'Not set';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
};