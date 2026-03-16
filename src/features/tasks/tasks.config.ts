import type { TaskFilterTab } from './tasks.skip.types';
import type { ErrorMessageConfig } from '@/components/ui/custom/ComponentErrorBoundary';

// ============================================================================
// PRIORITY CONFIG
// ============================================================================

export const priorityConfig = {
  low: {
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    label: 'Low',
  },
  medium: {
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    label: 'Medium',
  },
  high: {
    color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
    label: 'High',
  },
  critical: {
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    label: 'Critical',
  },
} as const;

// ============================================================================
// STATUS CONFIG
// ============================================================================

export const statusConfig = {
  pending: {
    color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
    label: 'Pending',
    icon: 'Clock',
  },
  in_progress: {
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    label: 'In Progress',
    icon: 'Clock',
  },
  completed: {
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    label: 'Completed',
    icon: 'CheckCircle',
  },
  overdue: {
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    label: 'Overdue',
    icon: 'AlertTriangle',
  },
  cancelled: {
    color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
    label: 'Cancelled',
    icon: 'XCircle',
  },
} as const;

// ============================================================================
// TASK TYPE OPTIONS
// ============================================================================

export const taskTypeOptions = [
  { value: 'routine_inspection', label: 'Routine Inspection' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'installation', label: 'Installation' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'oil_topup', label: 'Oil Top-up' },
  { value: 'decommission', label: 'Decommission' },
] as const;

// ============================================================================
// DEFAULT STATS
// ============================================================================

export const DEFAUTL_TASKS_STATS = {
  all: 0,
  today: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
  overdue: 0,
};

// ============================================================================
// STAT CARD CONFIGURATION (for TaskStatsCards)
// ============================================================================

export interface StatCardConfig {
  key: 'all' | 'today' | 'pending' | 'inProgress' | 'completed' | 'overdue';
  label: string;
  iconName: string;
  color: string;
}

export const STAT_CARD_CONFIGS: StatCardConfig[] = [
  { key: 'all', label: 'All Tasks', iconName: 'ClipboardList', color: 'blue' },
  { key: 'today', label: 'Today', iconName: 'Calendar', color: 'purple' },
  { key: 'pending', label: 'Pending', iconName: 'Clock', color: 'slate' },
  { key: 'inProgress', label: 'In Progress', iconName: 'Clock', color: 'blue' },
  { key: 'completed', label: 'Completed', iconName: 'CheckSquare', color: 'emerald' },
  { key: 'overdue', label: 'Overdue', iconName: 'AlertTriangle', color: 'red' },
];

// ============================================================================
// FILTER TAB CONFIGURATION (for TaskFilters)
// ============================================================================

export const FILTER_TABS: { value: TaskFilterTab; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'overdue', label: 'Overdue' },
];

// ============================================================================
// TABLE COLUMN CONFIGURATION (for TaskTable)
// ============================================================================

export const TASK_TABLE_COLUMN_HEADERS: Record<string, string> = {
  taskCode: 'Task',
  assetCode: 'Asset',
  taskType: 'Type',
  priority: 'Priority',
  status: 'Status',
  assignedToName: 'Assigned',
  hasHealthReport: 'Health Report',
};

export const TASK_TABLE_COLUMN_WIDTHS: Record<string, string> = {
  taskCode: '220px',
  assetCode: '150px',
  taskType: '140px',
  priority: '100px',
  status: '120px',
  assignedToName: '130px',
  hasHealthReport: '130px',
};

export const TASK_TABLE_COLUMN_ORDER = [
  'taskCode', 'assetCode', 'taskType', 'priority',
  'status', 'assignedToName', 'hasHealthReport',
];

export const TASK_TABLE_SORTABLE_COLUMNS: Record<string, boolean> = {
  taskCode: true,
  assetCode: true,
  taskType: true,
  priority: true,
  status: true,
  assignedToName: true,
};

export const TASK_TABLE_EXCLUDED_FIELDS = [
  '_id', 'title', 'description', 'assetId', 'assetName', 'assetCapacity',
  'assetManufacturer', 'assignedTo', 'assignedToCode', 'assignedBy',
  'assignedByName', 'dueDate', 'createdAt', 'completedAt', 'estimatedDuration',
  'adminInstructions', 'healthScoreBefore',
];

// ============================================================================
// TABLE BADGE COLOR MAPS (for TaskTable cells)
// ============================================================================

export const DEFAULT_BADGE_COLOR =
  'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';

export const TABLE_STATUS_COLORS: Record<string, string> = {
  open: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  in_progress: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

export const TABLE_PRIORITY_COLORS: Record<string, string> = {
  critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
};

export const TABLE_TASK_TYPE_COLORS: Record<string, string> = {
  visual_inspection: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  routine_inspection: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  preventive: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  corrective: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  emergency: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  maintenance: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  installation: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  oil_topup: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  decommission: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
};

// ============================================================================
// ERROR MESSAGES (for ComponentErrorBoundary)
// ============================================================================

export const STATS_ERROR_MESSAGES: ErrorMessageConfig = {
  404: {
    title: 'Statistics Unavailable',
    message: 'Task statistics could not be loaded.',
    icon: 'fileX',
  },
  500: {
    title: 'Statistics Error',
    message: 'Failed to calculate task statistics. Please refresh.',
    icon: 'serverOff',
  },
};

export const TASKS_ERROR_MESSAGES: ErrorMessageConfig = {
  404: {
    title: 'Tasks Not Found',
    message: 'No tasks found in the system. Create your first task to get started.',
    icon: 'fileX',
  },
  403: {
    title: 'Access Denied',
    message: 'You do not have permission to view tasks. Contact your administrator.',
    icon: 'lock',
  },
  500: {
    title: 'Failed to Load Tasks',
    message: 'An error occurred while loading tasks. Our team has been notified.',
    icon: 'serverOff',
  },
  503: {
    title: 'Service Temporarily Unavailable',
    message: 'The task service is under maintenance. Please try again in a few minutes.',
    icon: 'serverOff',
  },
};