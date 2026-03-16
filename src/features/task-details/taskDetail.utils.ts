import type {
  Task,
  TaskDetailApiResponse,
  TaskDetailData,
  TaskDetailEditForm,
  VisualInspection,
  ElectricalTest,
  OilAnalysis,
  InspectionItem,
  ElectricalTestParameter,
  OilDataItem,
  TimelineEvent,
  ConditionStatus,
  ElectricalStatus,
  MessageType,
  MessageConfig,
  AnimationSpeed,
} from './taskDetail.types';

import {
  GOOD_VALUES,
  WARNING_VALUES,
  CONDITION_STATUS_STYLES,
  OIL_LEVEL_CONFIG,
  OIL_COLOR_CONFIG,
  MESSAGE_CONFIGS,
  ANIMATION_SPEEDS,
  ELECTRICAL_THRESHOLDS,
} from './taskDetail.config';

// ============================================================================
// DATA EXTRACTORS — pick specific fields from API response
// ============================================================================

export function extractTaskDetailData(response: TaskDetailApiResponse): TaskDetailData {
  const { task, asset, healthReport, availableEngineers } = response;

  return {
    task,
    asset: asset ?? null,
    visualInspection: healthReport?.visualInspection ?? null,
    electricalTest: healthReport?.electricalTest ?? null,
    oilAnalysis: healthReport?.oilAnalysis ?? null,
    workLogs: healthReport?.workLogs ?? [],
    spareParts: healthReport?.spareParts ?? [],
    incidentReport: healthReport?.incidentReport ?? null,
    availableEngineers: availableEngineers ?? [],
  };
}

export function buildEditFormData(task: Task): TaskDetailEditForm {
  return {
    title: task.title,
    taskType: task.taskType,
    priority: task.priority,
    description: task.description,
    dueDate: task.dueDate,
    dueTime: task.dueTime || '',
    estimatedDuration: task.estimatedDuration || 2,
    adminInstructions: task.adminInstructions || '',
  };
}

// ============================================================================
// DATA TRANSFORMERS — format data for display
// ============================================================================

export function formatTaskType(taskType: string): string {
  return taskType
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

export function formatText(text: string): string {
  return text
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

export function formatActionType(type: string): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export function formatStatus(status: string): string {
  return status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
}

// ============================================================================
// CONDITION RESOLVERS
// ============================================================================

export function getConditionStatus(
  value: string,
  goodValues: string[]
): ConditionStatus {
  if (goodValues.includes(value)) return 'good';
  if (WARNING_VALUES.includes(value)) return 'warning';
  return 'bad';
}

export function getElectricalStatus(
  label: string,
  value: number
): ElectricalStatus {
  if (label.includes('IR Value') && value < ELECTRICAL_THRESHOLDS.irMinimum) return 'warning';
  if (label.includes('Oil BDV') && value < ELECTRICAL_THRESHOLDS.oilBDVMinimum) return 'warning';
  return 'normal';
}

export function getHealthScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  if (score >= 40) return 'text-orange-600';
  return 'text-red-600';
}

// ============================================================================
// VISUAL INSPECTION ITEM BUILDER
// ============================================================================

export function buildInspectionItems(data: VisualInspection): InspectionItem[] {
  const rustingValue = data.rustingDamage ?? data.rusting ?? 'none';

  return [
    {
      label: 'Oil Leakage',
      value: data.oilLeakage ? 'Yes' : 'No',
      status: data.oilLeakage ? 'bad' : 'good',
      testId: 'oil-leakage-badge',
    },
    {
      label: 'Rusting / Damage',
      value: rustingValue,
      status: getConditionStatus(rustingValue, GOOD_VALUES.rusting),
      testId: 'rusting-damage-badge',
    },
    {
      label: 'Bushing Condition',
      value: data.bushingCondition,
      status: getConditionStatus(data.bushingCondition, GOOD_VALUES.bushing),
      testId: 'bushing-condition-badge',
    },
    {
      label: 'Earthing Condition',
      value: data.earthingCondition,
      status: getConditionStatus(data.earthingCondition, GOOD_VALUES.earthing),
      testId: 'earthing-condition-badge',
    },
    {
      label: 'Silica Gel Color',
      value: data.silicaGelColor,
      status: getConditionStatus(data.silicaGelColor, GOOD_VALUES.silica),
      testId: 'silica-gel-color-badge',
    },
    {
      label: 'Body Heat',
      value: data.bodyHeat,
      status: getConditionStatus(data.bodyHeat, GOOD_VALUES.bodyHeat),
      testId: 'body-heat-badge',
    },
  ];
}

// ============================================================================
// ELECTRICAL TEST PARAMETER BUILDER
// ============================================================================

export function buildElectricalTestParams(data: ElectricalTest): ElectricalTestParameter[] {
  return [
    {
      label: 'IR Value (Primary)',
      value: `${data.irValuePrimary} MΩ`,
      status: data.irValuePrimary >= ELECTRICAL_THRESHOLDS.irMinimum ? 'normal' : 'warning',
    },
    {
      label: 'IR Value (Secondary)',
      value: `${data.irValueSecondary} MΩ`,
      status: data.irValueSecondary >= ELECTRICAL_THRESHOLDS.irMinimum ? 'normal' : 'warning',
    },
    {
      label: 'Winding Resistance',
      value: `${data.windingResistance} Ω`,
      status: 'normal',
    },
    {
      label: 'Voltage Ratio',
      value: `${data.voltageRatio}`,
      status: 'normal',
    },
    {
      label: 'Magnetic Balance',
      value: `${data.magneticBalance} A`,
      status: 'normal',
    },
    {
      label: 'Oil BDV',
      value: `${data.oilBDV} kV`,
      status: data.oilBDV >= ELECTRICAL_THRESHOLDS.oilBDVMinimum ? 'normal' : 'warning',
    },
  ];
}

// ============================================================================
// OIL ANALYSIS ITEM BUILDER
// ============================================================================

function boolBadge(val: boolean) {
  return val
    ? { className: 'bg-green-100 text-green-800', text: '✅ Yes' }
    : { className: 'bg-gray-100 text-gray-800', text: '❌ No' };
}

function safeLookup(
  config: Record<string, { className: string; icon: string }>,
  key: string,
  fallbackKey = 'medium'
) {
  return config[key] ?? config[fallbackKey] ?? { className: 'bg-gray-100 text-gray-800', icon: '⚪' };
}

export function buildOilAnalysisItems(data: OilAnalysis): OilDataItem[] {
  const sampleBadge = boolBadge(data.sampleTaken);
  const toppedBadge = boolBadge(data.isToppedUp);
  const level = safeLookup(OIL_LEVEL_CONFIG, data.oilLevel);
  const color = safeLookup(OIL_COLOR_CONFIG, data.oilColor, 'dark');
  const clarity =
    data.oilClarity === 'transparent'
      ? { className: 'bg-green-100 text-green-800', icon: '🟢' }
      : { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' };

  return [
    { label: 'Sample Taken', badgeClass: sampleBadge.className, icon: '', displayValue: sampleBadge.text, testId: 'sample-taken-badge' },
    { label: 'Oil Level', badgeClass: level.className, icon: level.icon, displayValue: data.oilLevel, testId: 'oil-level-badge' },
    { label: 'Oil Color', badgeClass: color.className, icon: color.icon, displayValue: data.oilColor, testId: 'oil-color-badge' },
    { label: 'Oil Clarity', badgeClass: clarity.className, icon: clarity.icon, displayValue: data.oilClarity, testId: 'oil-clarity-badge' },
    { label: 'Topped Up?', badgeClass: toppedBadge.className, icon: '', displayValue: toppedBadge.text, testId: 'topped-up-badge' },
  ];
}

// ============================================================================
// TIMELINE BUILDER
// ============================================================================

export function buildTimeline(task: Task): TimelineEvent[] {
  return [
    { label: 'Created', date: task.createdAt, color: 'bg-green-500' },
    { label: 'Started', date: task.startedAt, color: 'bg-blue-500' },
    { label: 'Completed', date: task.completedAt, color: 'bg-green-500' },
  ].filter((e) => !!e.date);
}

// ============================================================================
// WORK LOG HELPERS
// ============================================================================

export function getWorkLogStatusBadge(status: string) {
  return status === 'completed'
    ? { className: 'bg-green-100 text-green-800', label: 'Completed' }
    : { className: 'bg-yellow-100 text-yellow-800', label: 'Pending Follow-up' };
}

// ============================================================================
// MESSAGE RESOLVERS
// ============================================================================

export function resolveMessageConfig(
  messageType: MessageType,
  customTitle?: string,
  customDescription?: string,
  customIcon?: React.ReactNode
): MessageConfig {
  if (messageType === 'custom') {
    return {
      icon: customIcon || null,
      title: customTitle || 'Message',
      description: customDescription || '',
      color: 'text-gray-600 dark:text-gray-400',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20',
      borderColor: 'border-gray-200 dark:border-gray-700',
    };
  }

  const config = MESSAGE_CONFIGS[messageType];
  return {
    ...config,
    title: customTitle || config.title,
    description: customDescription || config.description,
    icon: customIcon || config.icon,
  };
}

export function resolveAnimationClass(
  enableAnimation: boolean,
  speed: AnimationSpeed
): string {
  if (!enableAnimation) return '';
  return ANIMATION_SPEEDS[speed];
}

// ============================================================================
// ERROR MAPPER
// ============================================================================

export function mapErrorToMessageType(error: { message: string; code?: number } | null): MessageType {
  if (!error) return 'loading';
  if (error.code === 404) return 'not_found';
  if (error.message?.toLowerCase().includes('network') || error.message?.toLowerCase().includes('fetch')) {
    return 'network_error';
  }
  return 'error';
}

// ============================================================================
// SANITIZE TASK (safety defaults)
// ============================================================================

export function sanitizeTask(task: Task): Task {
  return {
    ...task,
    title: task.title || 'Untitled Task',
    description: task.description || '',
    assignedToName: task.assignedToName || 'Unassigned',
    assetCode: task.assetCode || 'N/A',
    assetName: task.assetName || 'Unknown Asset',
    assetCapacity: task.assetCapacity || 'N/A',
  };
}