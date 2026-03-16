// ============================================================================
// Types
// ============================================================================

export type {
  Task, TaskStatus, TaskPriority, TaskType, TaskFilterTab,
  TaskStats, HealthReport, TaskFormData, TaskCreateFormData,
  VisualInspection, ElectricalTest, OilAnalysis,
  WorkLogEntry, SparePartEntry, IncidentReport,
  Engineer, TaskAsset, TaskListResponse, TaskDetailResponse,
} from './tasks.skip.types';

// ============================================================================
// Config & Constants
// ============================================================================

export {
  priorityConfig, statusConfig, taskTypeOptions, DEFAUTL_TASKS_STATS,
  STAT_CARD_CONFIGS, FILTER_TABS,
  TASK_TABLE_COLUMN_HEADERS, TASK_TABLE_COLUMN_WIDTHS,
  TASK_TABLE_COLUMN_ORDER, TASK_TABLE_SORTABLE_COLUMNS,
  TASK_TABLE_EXCLUDED_FIELDS,
  TABLE_STATUS_COLORS, TABLE_PRIORITY_COLORS, TABLE_TASK_TYPE_COLORS,
  DEFAULT_BADGE_COLOR,
  TASKS_ERROR_MESSAGES, STATS_ERROR_MESSAGES,
} from './tasks.config';

// ============================================================================
// Enums & Guards
// ============================================================================

export {
  TASK_STATUS, TASK_PRIORITY, TASK_TYPE,
  isValidPriority, isValidStatus, isValidTaskType,
} from './tasks.enums';

// ============================================================================
// Utils
// ============================================================================

export {
  getStatusColor, getPriorityColor, getTaskTypeColor,
  formatTaskType, formatTaskStatus, formatSnakeCase,
  sanitizeTask, sanitizeTasks, sanitizeTaskAsset,
} from './tasks.utils';

// ============================================================================
// Hooks
// ============================================================================

export { useTasks } from './hooks/useTasks';
export { useTaskModals } from './hooks/useTaskModals';

// ============================================================================
// Components
// ============================================================================

export { TaskPageHeader } from './components/TaskPageHeader';
export { TaskStatsCards } from './components/TaskStatsCards';
export { TaskFilters } from './components/TaskFilters';
export { TaskTable } from './components/TaskTable';
export { TaskEmptyState } from './components/TaskEmptyState';
export { UpdateStatusModal } from './components/modals/UpdateStatusModal';
export { DeleteTaskModal } from './components/modals/DeleteTaskModal';
export { HealthReportModal } from './components/modals/HealthReportModal';