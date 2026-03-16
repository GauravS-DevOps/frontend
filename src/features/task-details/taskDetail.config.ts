import {
  Info,
  Camera,
  Zap,
  Droplet,
  Wrench,
  Package,
  AlertOctagon,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Loader2,
  FileQuestion,
  ServerCrash,
  WifiOff,
  AlertCircle,
} from 'lucide-react';
import React from 'react';

import type {
  TabConfig,
  MessageType,
  MessageConfig,
  AnimationSpeed,
  StatusStyle,
  ConditionStatus,
  TaskPriority,
  TaskStatus,
} from './taskDetail.types';

// ============================================================================
// TAB CONFIGURATION
// ============================================================================

export const DETAIL_TABS: TabConfig[] = [
  { value: 'info', label: 'Info', icon: Info },
  { value: 'visual', label: 'Visual', icon: Camera },
  { value: 'electrical', label: 'Electrical', icon: Zap },
  { value: 'oil', label: 'Oil', icon: Droplet },
  { value: 'worklog', label: 'Work Log', icon: Wrench },
  { value: 'spares', label: 'Spares', icon: Package },
  { value: 'incident', label: 'Incident', icon: AlertOctagon },
  { value: 'asset', label: 'Asset', icon: MapPin },
] as const;

export const DEFAULT_TAB = 'info' as const;

// ============================================================================
// PRIORITY CONFIGURATION
// ============================================================================

export const PRIORITY_CONFIG: Record<TaskPriority, { label: string; color: string }> = {
  low: { label: 'Low', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
  medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' },
  high: { label: 'High', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300' },
  critical: { label: 'Critical', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300' },
};

export const PRIORITY_LIST: TaskPriority[] = ['low', 'medium', 'high', 'critical'];

// ============================================================================
// STATUS CONFIGURATION
// ============================================================================

export const STATUS_CONFIG: Record<TaskStatus, { label: string; color: string; icon: string }> = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: 'Clock' },
  in_progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-800', icon: 'Clock' },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-800', icon: 'CheckCircle' },
  overdue: { label: 'Overdue', color: 'bg-red-100 text-red-800', icon: 'AlertTriangle' },
  cancelled: { label: 'Cancelled', color: 'bg-gray-100 text-gray-800', icon: 'XCircle' },
};

export const STATUS_LIST: TaskStatus[] = ['pending', 'in_progress', 'completed', 'overdue', 'cancelled'];

export const STATUS_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
};

// ============================================================================
// TASK TYPE OPTIONS
// ============================================================================

export const TASK_TYPE_OPTIONS = [
  { value: 'preventive', label: 'Preventive Maintenance' },
  { value: 'corrective', label: 'Corrective Maintenance' },
  { value: 'emergency', label: 'Emergency Repair' },
  { value: 'inspection', label: 'Inspection' },
  { value: 'installation', label: 'Installation' },
  { value: 'decommission', label: 'Decommission' },
] as const;

// ============================================================================
// VISUAL INSPECTION CONFIG
// ============================================================================

export const CONDITION_STATUS_STYLES: Record<ConditionStatus, StatusStyle> = {
  good: { className: 'bg-green-100 text-green-800', icon: '🟢' },
  warning: { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
  bad: { className: 'bg-red-100 text-red-800', icon: '🔴' },
};

export const GOOD_VALUES: Record<string, string[]> = {
  rusting: ['none'],
  bushing: ['intact'],
  earthing: ['connected'],
  silica: ['blue'],
  bodyHeat: ['normal'],
};

export const WARNING_VALUES = ['minor', 'moderate'];

// ============================================================================
// OIL ANALYSIS CONFIG
// ============================================================================

export const OIL_LEVEL_CONFIG: Record<string, { className: string; icon: string }> = {
  high: { className: 'bg-green-100 text-green-800', icon: '🟢' },
  medium: { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
  low: { className: 'bg-orange-100 text-orange-800', icon: '🟠' },
  critical: { className: 'bg-red-100 text-red-800', icon: '🔴' },
};

export const OIL_COLOR_CONFIG: Record<string, { className: string; icon: string }> = {
  clear: { className: 'bg-green-100 text-green-800', icon: '🟢' },
  dark: { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
  cloudy: { className: 'bg-orange-100 text-orange-800', icon: '🟠' },
  black: { className: 'bg-red-100 text-red-800', icon: '🔴' },
};

// ============================================================================
// INCIDENT REPORT CONFIG
// ============================================================================

export const SEVERITY_STYLES: Record<string, string> = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

export const INCIDENT_TYPE_LABELS: Record<string, string> = {
  fire: '🔥 Fire',
  theft: '🔓 Theft',
  vandalism: '💥 Vandalism',
  animal: '🐒 Animal',
  explosion: '💣 Explosion',
};

// ============================================================================
// ASSET INFO CONFIG
// ============================================================================

export const ASSET_STATUS_STYLES: Record<string, string> = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
  under_maintenance: 'bg-yellow-100 text-yellow-800',
  decommissioned: 'bg-red-100 text-red-800',
};

// ============================================================================
// SPARE PARTS TABLE COLUMNS
// ============================================================================

export const SPARE_PARTS_COLUMNS = [
  { key: 'index', label: '#', width: '50px' },
  { key: 'partName', label: 'Part Name' },
  { key: 'partCode', label: 'Code' },
  { key: 'quantity', label: 'Qty' },
  { key: 'reason', label: 'Reason' },
  { key: 'disposalMethod', label: 'Disposal' },
] as const;

// ============================================================================
// MESSAGE MODAL CONFIG
// ============================================================================

export const MESSAGE_CONFIGS: Record<Exclude<MessageType, 'custom'>, MessageConfig> = {
  loading: {
    icon: React.createElement(Loader2, { className: 'h-16 w-16 animate-spin' }),
    title: 'Loading Task Details',
    description: 'Please wait while we fetch the task information...',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  not_found: {
    icon: React.createElement(FileQuestion, { className: 'h-16 w-16' }),
    title: 'Task Not Found',
    description: "The task you're looking for doesn't exist or has been removed.",
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
  },
  error: {
    icon: React.createElement(ServerCrash, { className: 'h-16 w-16' }),
    title: 'Something Went Wrong',
    description: 'An unexpected error occurred. Please try again later.',
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-50 dark:bg-red-900/20',
    borderColor: 'border-red-200 dark:border-red-800',
  },
  network_error: {
    icon: React.createElement(WifiOff, { className: 'h-16 w-16' }),
    title: 'Connection Lost',
    description: 'Unable to connect to the server. Please check your internet connection.',
    color: 'text-gray-600 dark:text-gray-400',
    bgColor: 'bg-gray-50 dark:bg-gray-900/20',
    borderColor: 'border-gray-200 dark:border-gray-700',
  },
  success: {
    icon: React.createElement(CheckCircle, { className: 'h-16 w-16' }),
    title: 'Success',
    description: 'Operation completed successfully.',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    borderColor: 'border-green-200 dark:border-green-800',
  },
  info: {
    icon: React.createElement(Info, { className: 'h-16 w-16' }),
    title: 'Information',
    description: 'Here is some important information for you.',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  warning: {
    icon: React.createElement(AlertCircle, { className: 'h-16 w-16' }),
    title: 'Warning',
    description: 'Please review this information carefully before proceeding.',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    borderColor: 'border-orange-200 dark:border-orange-800',
  },
};

// ============================================================================
// ANIMATION CONFIG
// ============================================================================

export const ANIMATION_SPEEDS: Record<AnimationSpeed, string> = {
  slow: 'animate-pulse [animation-duration:2s]',
  normal: 'animate-pulse',
  fast: 'animate-pulse [animation-duration:0.75s]',
};

// ============================================================================
// ELECTRICAL TEST THRESHOLDS
// ============================================================================

export const ELECTRICAL_THRESHOLDS = {
  irMinimum: 500,
  oilBDVMinimum: 50,
} as const;