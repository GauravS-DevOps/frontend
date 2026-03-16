

import { ErrorMessageConfig } from '@/components/ui/custom/ComponentErrorBoundary';
import { TaskStatus, TaskPriority, TaskType, Task, TaskAsset, VisualInspection, ElectricalTest, OilAnalysis, WorkLogEntry, SparePartEntry, IncidentReport } from './tasks.skip.types';
import { taskTypeOptions } from './tasks.config';
import {
  isValidPriority, isValidStatus, isValidTaskType,


  isValidRustingDamage,
  isValidBushingCondition,
  isValidEarthingCondition,
  isValidSilicaGelColor,
  isValidBodyHeat,
  isValidOilLevel,
  isValidOilColor,
  isValidOilClarity,
  isValidActionType,
  isValidWorkStatus,
  isValidPartReason,
  isValidDisposalMethod,
  isValidIncidentType,
  isValidIncidentSeverity,

} from './tasks.enums';



/**
 * Safely parse a number, returning default if invalid
 */
const safeNumber = (value: unknown, defaultValue: number = 0): number => {
  if (typeof value === 'number' && !isNaN(value)) {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    if (!isNaN(parsed)) {
      return parsed;
    }
  }
  return defaultValue;
};

/**
 * Safely parse a boolean, returning default if invalid
 */
const safeBoolean = (value: unknown, defaultValue: boolean = false): boolean => {
  if (typeof value === 'boolean') {
    return value;
  }
  if (value === 'true' || value === 1) return true;
  if (value === 'false' || value === 0) return false;
  return defaultValue;
};

/**
 * Safely get string value, returning default if invalid
 */
const safeString = (value: unknown, defaultValue: string = ''): string => {
  if (typeof value === 'string') {
    return value;
  }
  if (value !== null && value !== undefined) {
    return String(value);
  }
  return defaultValue;
};

/**
 * Safely get array value, returning default if invalid
 */
const safeArray = <T>(value: unknown, defaultValue: T[] = []): T[] => {
  if (Array.isArray(value)) {
    return value;
  }
  return defaultValue;
};

/**
 * Generate a unique ID if not provided
 */
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};


export const getStatusColor = (status: TaskStatus): string => {
  const colors: Record<TaskStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    in_progress: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    overdue: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    cancelled: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  };
  return colors[status];
};

export const getPriorityColor = (priority: TaskPriority): string => {
  const colors: Record<TaskPriority, string> = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  };
  return colors[priority];
};

export const getTaskTypeColor = (type: TaskType): string => {
  const colors: Record<TaskType, string> = {
    routine_inspection: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    maintenance: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    installation: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    emergency: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    oil_topup: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    decommission: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  };
  return colors[type];
};

export const formatTaskType = (type: TaskType): string => {
  return type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export const formatTaskStatus = (status: TaskStatus): string => {
  return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
};


// Custom error messages for stats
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

// Custom error messages for tasks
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


// Define valid enum values


// Sanitize a single task - fills in defaults for null/undefined values
export const sanitizeTask = (task: Partial<Task> | null | undefined): Task | null => {
  if (!task || typeof task !== 'object') {
    console.warn('Invalid task data:', task);
    return null;
  }

  // Required fields check
  if (!task._id || !task.taskCode || !task.title) {
    console.warn('Task missing required fields:', task);
    return null;
  }

  // Validate and provide defaults for enum fields
  if (!isValidTaskType(task.taskType)) {
    console.warn(`Invalid taskType: ${task.taskType}, defaulting to 'inspection'`);
  }

  if (!isValidPriority(task.priority)) {
    console.warn(`Invalid priority: ${task.priority}, defaulting to 'medium'`);
  }

  if (!isValidStatus(task.status)) {
    console.warn(`Invalid status: ${task.status}, defaulting to 'pending'`);
  }

  // Return sanitized task with defaults for null/undefined values
  return {
    _id: task._id,
    taskCode: task.taskCode,
    title: task.title,
    description: task.description ?? '',
    taskType: isValidTaskType(task.taskType) ? task.taskType : 'routine_inspection',
    priority: isValidPriority(task.priority) ? task.priority : 'medium',
    status: isValidStatus(task.status) ? task.status : 'pending',
    assetId: task.assetId,
    assetCode: task.assetCode ?? '',
    assetName: task.assetName ?? 'Unknown Asset',
    assetCapacity: task.assetCapacity ?? '',
    assetManufacturer: task.assetManufacturer,
    assignedTo: task.assignedTo,
    assignedToName: task.assignedToName ?? 'Unassigned',
    assignedToCode: task.assignedToCode,
    assignedBy: task.assignedBy,
    assignedByName: task.assignedByName,
    dueDate: task.dueDate ?? new Date().toISOString(),
    dueTime: task.dueTime,
    createdAt: task.createdAt ?? new Date().toISOString(),
    startedAt: task.startedAt,
    completedAt: task.completedAt,
    estimatedDuration: task.estimatedDuration,
    actualDuration: task.actualDuration,
    adminInstructions: task.adminInstructions,
    healthScoreBefore: task.healthScoreBefore,
    healthScoreAfter: task.healthScoreAfter,
    hasHealthReport: task.hasHealthReport ?? false,
  };
};

// Sanitize array of tasks
export const sanitizeTasks = (tasks: unknown): Task[] => {
  if (!Array.isArray(tasks)) {
    console.warn('Tasks data is not an array:', tasks);
    return [];
  }

  return tasks
    .map(sanitizeTask)
    .filter((task): task is Task => task !== null);
};


/**
 * Sanitize TaskAsset - fills in defaults for null/undefined values
 */
export const sanitizeTaskAsset = (
  asset: Partial<TaskAsset> | null | undefined
): TaskAsset | null => {
  if (!asset || typeof asset !== 'object') {
    console.warn('Invalid asset data:', asset);
    return null;
  }

  // Required fields check
  if (!asset._id) {
    console.warn('Asset missing required _id field:', asset);
    return null;
  }

  return {
    _id: asset._id,
    assetCode: safeString(asset.assetCode, 'UNKNOWN'),
    name: safeString(asset.name, 'Unknown Asset'),
    capacity: safeString(asset.capacity, 'N/A'),
    manufacturerName: safeString(asset.manufacturerName, 'Unknown'),
    status: safeString(asset.status, 'unknown'),
    healthScore: safeNumber(asset.healthScore, 0),
    locationAddress: safeString(asset.locationAddress, 'Unknown Location'),
    latitude: asset.latitude !== undefined ? safeNumber(asset.latitude) : undefined,
    longitude: asset.longitude !== undefined ? safeNumber(asset.longitude) : undefined,
  };
};

/**
 * Sanitize VisualInspection - fills in defaults for null/undefined values
 */
export const sanitizeVisualInspection = (
  inspection: Partial<VisualInspection> | null | undefined
): VisualInspection | null => {
  if (!inspection || typeof inspection !== 'object') {
    console.warn('Invalid visual inspection data:', inspection);
    return null;
  }

  // Validate enums and log warnings
  if (inspection.rustingDamage !== undefined && !isValidRustingDamage(inspection.rustingDamage)) {
    console.warn(`Invalid rustingDamage: ${inspection.rustingDamage}, defaulting to 'none'`);
  }

  if (inspection.bushingCondition !== undefined && !isValidBushingCondition(inspection.bushingCondition)) {
    console.warn(`Invalid bushingCondition: ${inspection.bushingCondition}, defaulting to 'intact'`);
  }

  if (inspection.earthingCondition !== undefined && !isValidEarthingCondition(inspection.earthingCondition)) {
    console.warn(`Invalid earthingCondition: ${inspection.earthingCondition}, defaulting to 'connected'`);
  }

  if (inspection.silicaGelColor !== undefined && !isValidSilicaGelColor(inspection.silicaGelColor)) {
    console.warn(`Invalid silicaGelColor: ${inspection.silicaGelColor}, defaulting to 'blue'`);
  }

  if (inspection.bodyHeat !== undefined && !isValidBodyHeat(inspection.bodyHeat)) {
    console.warn(`Invalid bodyHeat: ${inspection.bodyHeat}, defaulting to 'normal'`);
  }

  return {
    oilLeakage: safeBoolean(inspection.oilLeakage, false),
    rustingDamage: isValidRustingDamage(inspection.rustingDamage)
      ? inspection.rustingDamage
      : 'none',
    bushingCondition: isValidBushingCondition(inspection.bushingCondition)
      ? inspection.bushingCondition
      : 'intact',
    earthingCondition: isValidEarthingCondition(inspection.earthingCondition)
      ? inspection.earthingCondition
      : 'connected',
    silicaGelColor: isValidSilicaGelColor(inspection.silicaGelColor)
      ? inspection.silicaGelColor
      : 'blue',
    bodyHeat: isValidBodyHeat(inspection.bodyHeat)
      ? inspection.bodyHeat
      : 'normal',
    remarks: safeString(inspection.remarks, ''),
    photoUrls: safeArray<string>(inspection.photoUrls, []),
  };
};

/**
 * Sanitize ElectricalTest - fills in defaults for null/undefined values
 */
export const sanitizeElectricalTest = (
  test: Partial<ElectricalTest> | null | undefined
): ElectricalTest | null => {
  if (!test || typeof test !== 'object') {
    console.warn('Invalid electrical test data:', test);
    return null;
  }

  return {
    irValuePrimary: safeNumber(test.irValuePrimary, 0),
    irValueSecondary: safeNumber(test.irValueSecondary, 0),
    windingResistance: safeNumber(test.windingResistance, 0),
    voltageRatio: safeNumber(test.voltageRatio, 0),
    magneticBalance: safeNumber(test.magneticBalance, 0),
    oilBDV: safeNumber(test.oilBDV, 0),
    notes: safeString(test.notes, ''),
  };
};

/**
 * Sanitize OilAnalysis - fills in defaults for null/undefined values
 */
export const sanitizeOilAnalysis = (
  analysis: Partial<OilAnalysis> | null | undefined
): OilAnalysis | null => {
  if (!analysis || typeof analysis !== 'object') {
    console.warn('Invalid oil analysis data:', analysis);
    return null;
  }

  // Validate enums and log warnings
  if (analysis.oilLevel !== undefined && !isValidOilLevel(analysis.oilLevel)) {
    console.warn(`Invalid oilLevel: ${analysis.oilLevel}, defaulting to 'medium'`);
  }

  if (analysis.oilColor !== undefined && !isValidOilColor(analysis.oilColor)) {
    console.warn(`Invalid oilColor: ${analysis.oilColor}, defaulting to 'clear'`);
  }

  if (analysis.oilClarity !== undefined && !isValidOilClarity(analysis.oilClarity)) {
    console.warn(`Invalid oilClarity: ${analysis.oilClarity}, defaulting to 'transparent'`);
  }

  return {
    sampleTaken: safeBoolean(analysis.sampleTaken, false),
    oilLevel: isValidOilLevel(analysis.oilLevel)
      ? analysis.oilLevel
      : 'medium',
    oilColor: isValidOilColor(analysis.oilColor)
      ? analysis.oilColor
      : 'clear',
    oilClarity: isValidOilClarity(analysis.oilClarity)
      ? analysis.oilClarity
      : 'transparent',
    isToppedUp: safeBoolean(analysis.isToppedUp, false),
    labReferenceNumber: safeString(analysis.labReferenceNumber, ''),
  };
};

/**
 * Sanitize WorkLogEntry - fills in defaults for null/undefined values
 */
export const sanitizeWorkLogEntry = (
  entry: Partial<WorkLogEntry> | null | undefined
): WorkLogEntry | null => {
  if (!entry || typeof entry !== 'object') {
    console.warn('Invalid work log entry data:', entry);
    return null;
  }

  // Generate ID if not present
  const id = safeString(entry.id) || safeString(entry._id) || generateId();

  // Validate enums - allow empty string as valid for form state
  const actionType = entry.actionType;
  const isValidAction = actionType === '' || isValidActionType(actionType);
  if (actionType !== undefined && actionType !== '' && !isValidActionType(actionType)) {
    console.warn(`Invalid actionType: ${actionType}, defaulting to ''`);
  }

  const status = entry.status;
  const isValidStatusValue = status === '' || isValidWorkStatus(status);
  if (status !== undefined && status !== '' && !isValidWorkStatus(status)) {
    console.warn(`Invalid work status: ${status}, defaulting to ''`);
  }

  return {
    _id: entry._id,
    id,
    actionType: isValidAction ? (actionType ?? '') : '',
    description: safeString(entry.description, ''),
    manHours: entry.manHours ?? 0,
    status: isValidStatusValue ? (status ?? '') : '',
    photoBeforeUrl: entry.photoBeforeUrl,
    photoAfterUrl: entry.photoAfterUrl,
    createdAt: entry.createdAt,
  };
};

/**
 * Sanitize an array of WorkLogEntry
 */
export const sanitizeWorkLogs = (
  entries: (Partial<WorkLogEntry> | null | undefined)[] | null | undefined
): WorkLogEntry[] => {
  if (!Array.isArray(entries)) {
    console.warn('Invalid work logs data, expected array:', entries);
    return [];
  }

  return entries
    .map(entry => sanitizeWorkLogEntry(entry))
    .filter((entry): entry is WorkLogEntry => entry !== null);
};

/**
 * Sanitize SparePartEntry - fills in defaults for null/undefined values
 */
export const sanitizeSparePartEntry = (
  entry: Partial<SparePartEntry> | null | undefined
): SparePartEntry | null => {
  if (!entry || typeof entry !== 'object') {
    console.warn('Invalid spare part entry data:', entry);
    return null;
  }

  // Generate ID if not present
  const id = safeString(entry.id) || safeString(entry._id) || generateId();

  // Validate enums - allow empty string as valid for form state
  const reason = entry.reason;
  const isValidReasonValue = reason === '' || isValidPartReason(reason);
  if (reason !== undefined && reason !== '' && !isValidPartReason(reason)) {
    console.warn(`Invalid reason: ${reason}, defaulting to ''`);
  }

  const disposalMethod = entry.disposalMethod;
  const isValidDisposal = disposalMethod === '' || isValidDisposalMethod(disposalMethod);
  if (disposalMethod !== undefined && disposalMethod !== '' && !isValidDisposalMethod(disposalMethod)) {
    console.warn(`Invalid disposalMethod: ${disposalMethod}, defaulting to ''`);
  }

  return {
    _id: entry._id,
    id,
    partName: safeString(entry.partName, ''),
    partCode: safeString(entry.partCode, ''),
    quantity: entry.quantity ?? 0,
    unit: safeString(entry.unit, 'pcs'),
    reason: isValidReasonValue ? (reason ?? '') : '',
    disposalMethod: isValidDisposal ? (disposalMethod ?? '') : '',
  };
};

/**
 * Sanitize an array of SparePartEntry
 */
export const sanitizeSpareParts = (
  entries: (Partial<SparePartEntry> | null | undefined)[] | null | undefined
): SparePartEntry[] => {
  if (!Array.isArray(entries)) {
    console.warn('Invalid spare parts data, expected array:', entries);
    return [];
  }

  return entries
    .map(entry => sanitizeSparePartEntry(entry))
    .filter((entry): entry is SparePartEntry => entry !== null);
};

/**
 * Sanitize IncidentReport - fills in defaults for null/undefined values
 */
export const sanitizeIncidentReport = (
  report: Partial<IncidentReport> | null | undefined
): IncidentReport | null => {
  if (!report || typeof report !== 'object') {
    console.warn('Invalid incident report data:', report);
    return null;
  }

  const hasIncident = safeBoolean(report.hasIncident, false);

  // If no incident, return minimal report
  if (!hasIncident) {
    return {
      hasIncident: false,
    };
  }

  // Validate enums for incident details
  if (report.incidentType !== undefined && !isValidIncidentType(report.incidentType)) {
    console.warn(`Invalid incidentType: ${report.incidentType}, defaulting to 'fire'`);
  }

  if (report.severity !== undefined && !isValidIncidentSeverity(report.severity)) {
    console.warn(`Invalid severity: ${report.severity}, defaulting to 'low'`);
  }

  return {
    hasIncident: true,
    incidentType: isValidIncidentType(report.incidentType)
      ? report.incidentType
      : 'fire',
    severity: isValidIncidentSeverity(report.severity)
      ? report.severity
      : 'low',
    description: safeString(report.description, ''),
    immediateAction: safeString(report.immediateAction, ''),
  };
};

// ============================================================================
// Health Report Sections Sanitizer
// ============================================================================

interface HealthReportSections {
  visualInspection: VisualInspection | null;
  electricalTest: ElectricalTest | null;
  oilAnalysis: OilAnalysis | null;
  workLogs: WorkLogEntry[];
  spareParts: SparePartEntry[];
  incidentReport: IncidentReport | null;
}

/**
 * Sanitize all health report sections
 */
export const sanitizeHealthReportSections = (
  sections: Partial<HealthReportSections> | null | undefined
): HealthReportSections => {
  if (!sections || typeof sections !== 'object') {
    console.warn('Invalid health report sections data:', sections);
    return createDefaultHealthReportSections();
  }

  return {
    visualInspection: sanitizeVisualInspection(sections.visualInspection),
    electricalTest: sanitizeElectricalTest(sections.electricalTest),
    oilAnalysis: sanitizeOilAnalysis(sections.oilAnalysis),
    workLogs: sanitizeWorkLogs(sections.workLogs),
    spareParts: sanitizeSpareParts(sections.spareParts),
    incidentReport: sanitizeIncidentReport(sections.incidentReport),
  };
};

// ============================================================================
// Default Values Factory
// ============================================================================

/**
 * Create default VisualInspection
 */
export const createDefaultVisualInspection = (): VisualInspection => ({
  oilLeakage: false,
  rustingDamage: 'none',
  bushingCondition: 'intact',
  earthingCondition: 'connected',
  silicaGelColor: 'blue',
  bodyHeat: 'normal',
  remarks: '',
  photoUrls: [],
});

/**
 * Create default ElectricalTest
 */
export const createDefaultElectricalTest = (): ElectricalTest => ({
  irValuePrimary: 0,
  irValueSecondary: 0,
  windingResistance: 0,
  voltageRatio: 0,
  magneticBalance: 0,
  oilBDV: 0,
  notes: '',
});

/**
 * Create default OilAnalysis
 */
export const createDefaultOilAnalysis = (): OilAnalysis => ({
  sampleTaken: false,
  oilLevel: 'medium',
  oilColor: 'clear',
  oilClarity: 'transparent',
  isToppedUp: false,
  labReferenceNumber: '',
});

/**
 * Create default WorkLogEntry
 */
export const createDefaultWorkLogEntry = (): WorkLogEntry => ({
  id: generateId(),
  actionType: '',
  description: '',
  manHours: 0,
  status: '',
});

/**
 * Create default SparePartEntry
 */
export const createDefaultSparePartEntry = (): SparePartEntry => ({
  id: generateId(),
  partName: '',
  partCode: '',
  quantity: 0,
  unit: 'pcs',
  reason: '',
  disposalMethod: '',
});

/**
 * Create default IncidentReport (no incident)
 */
export const createDefaultIncidentReport = (): IncidentReport => ({
  hasIncident: false,
});

/**
 * Create default HealthReportSections
 */
export const createDefaultHealthReportSections = (): HealthReportSections => ({
  visualInspection: null,
  electricalTest: null,
  oilAnalysis: null,
  workLogs: [],
  spareParts: [],
  incidentReport: null,
});

// ============================================================================
// Export generateId for external use
// ============================================================================



/**
 * Format snake_case or underscore-separated text to Title Case.
 * e.g. "in_progress" → "In Progress"
 */
export const formatSnakeCase = (text: string): string => {
  return text
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

// ============================================================================
// REMOVE from this file (moved to tasks.config.ts):
//   - STATS_ERROR_MESSAGES
//   - TASKS_ERROR_MESSAGES
// ============================================================================