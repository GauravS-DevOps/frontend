// ============================================================================
// TASK ENUMS & CONSTANTS
// ============================================================================

export const TASK_STATUS = {
  OPEN: 'open',
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
} as const;

export const TASK_TYPE = {
  ROUTINE_INSPECTION: 'routine_inspection',
  VISUAL_INSPECTION: 'visual_inspection',
  MAINTENANCE: 'maintenance',
  INSTALLATION: 'installation',
  EMERGENCY: 'emergency',
  OIL_TOPUP: 'oil_topup',
  DECOMMISSION: 'decommission',
  PREVENTIVE: 'preventive',
  CORRECTIVE: 'corrective',
} as const;

// ============================================================================
// VISUAL INSPECTION ENUMS
// ============================================================================

export const RUSTING_DAMAGES = {
  none: 'none',
  minor: 'minor',
  severe: 'severe',
} as const;

export const BUSHING_CONDITIONS = {
  intact: 'intact',
  chipped: 'chipped',
  cracked: 'cracked',
} as const;

export const EARTHING_CONDITIONS = {
  connected: 'connected',
  loose: 'loose',
  disconnected: 'disconnected',
} as const;

export const SILICA_GEL_COLORS = {
  blue: 'blue',
  pink: 'pink',
  orange: 'orange',
  white: 'white',
} as const;

export const BODY_HEATS = {
  normal: 'normal',
  overheating: 'overheating',
} as const;

// ============================================================================
// OIL ANALYSIS ENUMS
// ============================================================================

export const OIL_LEVELS = {
  high: 'high',
  medium: 'medium',
  low: 'low',
  critical: 'critical',
} as const;

export const OIL_COLORS = {
  clear: 'clear',
  dark: 'dark',
  cloudy: 'cloudy',
  black: 'black',
} as const;

export const OIL_CLARITIES = {
  transparent: 'transparent',
  hazy: 'hazy',
  opaque: 'opaque',
} as const;

// ============================================================================
// WORK LOG ENUMS
// ============================================================================

export const ACTION_TYPES = {
  repair: 'repair',
  cleaning: 'cleaning',
  tightening: 'tightening',
  replacement: 'replacement',
} as const;

export const WORK_STATUSES = {
  completed: 'completed',
  pending_followup: 'pending_followup',
} as const;

// ============================================================================
// SPARE PARTS ENUMS
// ============================================================================

export const PART_REASONS = {
  wear_tear: 'wear_tear',
  broken: 'broken',
  upgrade: 'upgrade',
} as const;

export const DISPOSAL_METHODS = {
  scrap: 'scrap',
  refurbish: 'refurbish',
  bin: 'bin',
} as const;

// ============================================================================
// INCIDENT REPORT ENUMS
// ============================================================================

export const INCIDENT_TYPES = {
  fire: 'fire',
  theft: 'theft',
  vandalism: 'vandalism',
  animal: 'animal',
  explosion: 'explosion',
} as const;

export const INCIDENT_SEVERITIES = {
  low: 'low',
  medium: 'medium',
  high: 'high',
} as const;

// ============================================================================
// ENGINEER STATUS ENUMS
// ============================================================================

export const ONLINE_STATUSES = {
  online: 'online',
  offline: 'offline',
  on_task: 'on_task',
} as const;

export const USER_STATUSES = {
  active: 'active',
  inactive: 'inactive',
} as const;

// ============================================================================
// SORT OPTIONS
// ============================================================================

export const SORT_DIRECTIONS = {
  asc: 'asc',
  desc: 'desc',
} as const;

export const TASK_SORT_FIELDS = {
  createdAt: 'createdAt',
  dueDate: 'dueDate',
  priority: 'priority',
  status: 'status',
  taskCode: 'taskCode',
} as const;

// ============================================================================
// TYPE GUARDS
// ============================================================================

export const isValidPriority = (value: unknown): value is keyof typeof TASK_PRIORITY => {
  return typeof value === 'string' && value in TASK_PRIORITY;
};

export const isValidStatus = (value: unknown): value is keyof typeof TASK_STATUS => {
  return typeof value === 'string' && value in TASK_STATUS;
};

export const isValidTaskType = (value: unknown): value is keyof typeof TASK_TYPE => {
  return typeof value === 'string' && value in TASK_TYPE;
};

export const isValidRustingDamage = (value: unknown): value is keyof typeof RUSTING_DAMAGES => {
  return typeof value === 'string' && value in RUSTING_DAMAGES;
};

export const isValidBushingCondition = (value: unknown): value is keyof typeof BUSHING_CONDITIONS => {
  return typeof value === 'string' && value in BUSHING_CONDITIONS;
};

export const isValidEarthingCondition = (value: unknown): value is keyof typeof EARTHING_CONDITIONS => {
  return typeof value === 'string' && value in EARTHING_CONDITIONS;
};

export const isValidSilicaGelColor = (value: unknown): value is keyof typeof SILICA_GEL_COLORS => {
  return typeof value === 'string' && value in SILICA_GEL_COLORS;
};

export const isValidBodyHeat = (value: unknown): value is keyof typeof BODY_HEATS => {
  return typeof value === 'string' && value in BODY_HEATS;
};

export const isValidOilLevel = (value: unknown): value is keyof typeof OIL_LEVELS => {
  return typeof value === 'string' && value in OIL_LEVELS;
};

export const isValidOilColor = (value: unknown): value is keyof typeof OIL_COLORS => {
  return typeof value === 'string' && value in OIL_COLORS;
};

export const isValidOilClarity = (value: unknown): value is keyof typeof OIL_CLARITIES => {
  return typeof value === 'string' && value in OIL_CLARITIES;
};

export const isValidActionType = (value: unknown): value is keyof typeof ACTION_TYPES => {
  return typeof value === 'string' && value in ACTION_TYPES;
};

export const isValidWorkStatus = (value: unknown): value is keyof typeof WORK_STATUSES => {
  return typeof value === 'string' && value in WORK_STATUSES;
};

export const isValidPartReason = (value: unknown): value is keyof typeof PART_REASONS => {
  return typeof value === 'string' && value in PART_REASONS;
};

export const isValidDisposalMethod = (value: unknown): value is keyof typeof DISPOSAL_METHODS => {
  return typeof value === 'string' && value in DISPOSAL_METHODS;
};

export const isValidIncidentType = (value: unknown): value is keyof typeof INCIDENT_TYPES => {
  return typeof value === 'string' && value in INCIDENT_TYPES;
};

export const isValidIncidentSeverity = (value: unknown): value is keyof typeof INCIDENT_SEVERITIES => {
  return typeof value === 'string' && value in INCIDENT_SEVERITIES;
};

// ============================================================================
// HELPER: Generic Type Guard Factory
// ============================================================================

export function createTypeGuard<T extends Record<string, string>>(enumObj: T) {
  return (value: unknown): value is keyof T => {
    return typeof value === 'string' && value in enumObj;
  };
}

// ============================================================================
// UI LABELS & OPTIONS (for dropdowns, badges, etc.)
// ============================================================================

export const TASK_PRIORITY_OPTIONS = [
  { value: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' },
  { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
] as const;

export const TASK_STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400', icon: '⏳' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400', icon: '🔄' },
  { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', icon: '✅' },
  { value: 'overdue', label: 'Overdue', color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400', icon: '⚠️' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400', icon: '❌' },
] as const;

export const TASK_TYPE_OPTIONS = [
  { value: 'routine_inspection', label: 'Routine Inspection' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'installation', label: 'Installation' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'oil_topup', label: 'Oil Top-up' },
  { value: 'decommission', label: 'Decommission' },
] as const;

export const RUSTING_DAMAGE_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'minor', label: 'Minor' },
  { value: 'severe', label: 'Severe' },
] as const;

export const BUSHING_CONDITION_OPTIONS = [
  { value: 'intact', label: 'Intact' },
  { value: 'chipped', label: 'Chipped' },
  { value: 'cracked', label: 'Cracked' },
] as const;

export const EARTHING_CONDITION_OPTIONS = [
  { value: 'connected', label: 'Connected' },
  { value: 'loose', label: 'Loose' },
  { value: 'disconnected', label: 'Disconnected' },
] as const;

export const SILICA_GEL_COLOR_OPTIONS = [
  { value: 'blue', label: 'Blue', color: 'bg-blue-100 text-blue-800' },
  { value: 'pink', label: 'Pink', color: 'bg-pink-100 text-pink-800' },
  { value: 'orange', label: 'Orange', color: 'bg-orange-100 text-orange-800' },
  { value: 'white', label: 'White', color: 'bg-gray-100 text-gray-800' },
] as const;

export const BODY_HEAT_OPTIONS = [
  { value: 'normal', label: 'Normal' },
  { value: 'overheating', label: 'Overheating' },
] as const;

export const OIL_LEVEL_OPTIONS = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
  { value: 'critical', label: 'Critical' },
] as const;

export const OIL_COLOR_OPTIONS = [
  { value: 'clear', label: 'Clear' },
  { value: 'dark', label: 'Dark' },
  { value: 'cloudy', label: 'Cloudy' },
  { value: 'black', label: 'Black' },
] as const;

export const OIL_CLARITY_OPTIONS = [
  { value: 'transparent', label: 'Transparent' },
  { value: 'hazy', label: 'Hazy' },
  { value: 'opaque', label: 'Opaque' },
] as const;

export const ACTION_TYPE_OPTIONS = [
  { value: 'repair', label: 'Repair' },
  { value: 'cleaning', label: 'Cleaning' },
  { value: 'tightening', label: 'Tightening' },
  { value: 'replacement', label: 'Replacement' },
] as const;

export const WORK_STATUS_OPTIONS = [
  { value: 'completed', label: 'Completed' },
  { value: 'pending_followup', label: 'Pending Follow-up' },
] as const;

export const PART_REASON_OPTIONS = [
  { value: 'wear_tear', label: 'Wear & Tear' },
  { value: 'broken', label: 'Broken' },
  { value: 'upgrade', label: 'Upgrade' },
] as const;

export const DISPOSAL_METHOD_OPTIONS = [
  { value: 'scrap', label: 'Scrap' },
  { value: 'refurbish', label: 'Refurbish' },
  { value: 'bin', label: 'Bin' },
] as const;

export const INCIDENT_TYPE_OPTIONS = [
  { value: 'fire', label: 'Fire' },
  { value: 'theft', label: 'Theft' },
  { value: 'vandalism', label: 'Vandalism' },
  { value: 'animal', label: 'Animal' },
  { value: 'explosion', label: 'Explosion' },
] as const;

export const INCIDENT_SEVERITY_OPTIONS = [
  { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
] as const;