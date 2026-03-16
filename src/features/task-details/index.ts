// ============================================================================
// TASK DETAIL — BARREL EXPORTS
// ============================================================================

// ── Types ───────────────────────────────────────────────────────────────────
export type {
  Task,
  TaskAsset,
  VisualInspection,
  ElectricalTest,
  OilAnalysis,
  WorkLogEntry,
  SparePartEntry,
  IncidentReport,
  HealthReport,
  Engineer,
  TaskDetailEditForm,
  TaskReassignForm,
  TaskStatusUpdateForm,
  TaskDetailApiResponse,
  TaskDetailData,
  TaskDetailTabValue,
  TabConfig,
  MessageType,
  MessageConfig,
  AnimationSpeed,
  SkeletonProps,
  MessageModalProps,
  TaskDetailModalsState,
  UseTaskDetailReturn,
  UseTaskDetailTabsReturn,
  UseTaskDetailModalsReturn,
  UseTaskDetailMessagesReturn,
} from './taskDetail.types';

// ── Config ──────────────────────────────────────────────────────────────────
export {
  DETAIL_TABS,
  DEFAULT_TAB,
  PRIORITY_CONFIG,
  PRIORITY_LIST,
  STATUS_CONFIG,
  STATUS_LIST,
  STATUS_ICONS,
  TASK_TYPE_OPTIONS,
  CONDITION_STATUS_STYLES,
  SPARE_PARTS_COLUMNS,
  MESSAGE_CONFIGS,
  ANIMATION_SPEEDS,
  ELECTRICAL_THRESHOLDS,
} from './taskDetail.config';

// ── Utils ───────────────────────────────────────────────────────────────────
export {
  extractTaskDetailData,
  buildEditFormData,
  formatTaskType,
  formatText,
  formatActionType,
  formatStatus,
  getConditionStatus,
  getHealthScoreColor,
  buildInspectionItems,
  buildElectricalTestParams,
  buildOilAnalysisItems,
  buildTimeline,
  getWorkLogStatusBadge,
  resolveMessageConfig,
  resolveAnimationClass,
  mapErrorToMessageType,
  sanitizeTask,
} from './taskDetail.utils';

// ── Hooks ───────────────────────────────────────────────────────────────────
export { useTaskDetail } from './hooks/useTaskDetail';
export { useTaskDetailTabs } from './hooks/useTaskDetailTabs';
export { useTaskDetailModals } from './hooks/useTaskDetailModals';
export { useTaskDetailMessages } from './hooks/useTaskDetailMessages';

// ── Components ──────────────────────────────────────────────────────────────
export { TaskDetailHeader } from './components/TaskDetailHeader';
export { TaskDetailActions } from './components/TaskDetailActions';
export { TaskHeaderCard } from './components/TaskHeaderCard';
export { TaskDetailTabRouter } from './components/TaskDetailTabRouter';

// ── Tab Components ──────────────────────────────────────────────────────────
export { TaskInfoTab } from './components/tabs/TaskInfoTab';
export { VisualInspectionTab } from './components/tabs/VisualInspectionTab';
export { ElectricalTestTab } from './components/tabs/ElectricalTestTab';
export { OilAnalysisTab } from './components/tabs/OilAnalysisTab';
export { WorkLogTab } from './components/tabs/WorkLogTab';
export { SparePartsTab } from './components/tabs/SparePartsTab';
export { IncidentReportTab } from './components/tabs/IncidentReportTab';
export { AssetInfoTab } from './components/tabs/AssetInfoTab';

// ── Modal Components ────────────────────────────────────────────────────────
export { EditTaskModal } from './components/modals/EditTaskModal';
export { ReassignTaskModal } from './components/modals/ReassignTaskModal';
export { UpdateTaskStatusModal } from './components/modals/UpdateTaskStatusModal';

// ── Skeleton Components ─────────────────────────────────────────────────────
export { TaskDetailSkeleton } from './components/skeleton/TaskDetailSkeleton';
export { MessageModal } from './components/skeleton/MessageModal';