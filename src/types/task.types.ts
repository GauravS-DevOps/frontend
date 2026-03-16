// import { TASK_PRIORITY, TASK_STATUS, TASK_TYPE } from "@/features/tasks/tasks.enums";

// // Task Types
// export interface TaskAssignee {
//   name: string;
//   email: string;
//   phone: string;
//   avatar: string;
// }

// export interface TaskKeyInfo {
//   serialNumber: string;
//   model: string;
//   installationDate: string;
//   warrantyExpiry: string;
// }

// export interface InspectionCategory {
//   id: string;
//   name: string;
//   icon: string;
//   color: string;
//   description: string;
//   status: 'completed' | 'in-progress' | 'pending';
//   submittedAt: string | null;
//   submittedData: Record<string, any> | null;
// }

// export interface Task {
//   _id: string;
//   code:string,
//   title: string;
//   taskType:string;
//   description: string;
//   assignedTo: TaskAssignee;
//   location: string;
//   coordinates?: string;
//   priority: 'urgent' | 'high' | 'medium' | 'low' | 'critical';
//   status: 'open'  |'completed' | 'in-progress' |  'pending' | 'cancelled';
//   dueDate: string;
//   createdAt: string;
//   completedDate?: string;
//   assetId?: string;
//   assetName?: string;
//   assetSpecs?: string;
//   healthScore?: number;
//   keyInfo?: TaskKeyInfo;
//   inspectionCategories?: InspectionCategory[];
// }

// export type TaskPriority = Task['priority'];
// export type TaskStatus = Task['status'];


// // Helper functions
// export const getTaskStatusColor = (status: TaskStatus): string => {
//   const colors: Record<TaskStatus, string> = {
//     open: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
//     pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
//     in_progress: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
//     completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
//     cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
//   };
//   return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
// };

// export const getTaskPriorityColor = (priority: TaskPriority): string => {
//   const colors: Record<TaskPriority, string> = {
//     low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
//     medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
//     high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
//     critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
//   };
//   return colors[priority] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
// };

// export const getTaskTypeColor = (type: TaskType): string => {
//   const colors: Record<TaskType, string> = {
//     routine_inspection: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
//     visual_inspection: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
//     maintenance: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400',
//     installation: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
//     emergency: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
//     oil_topup: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
//     decommission: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
//     preventive: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
//     corrective: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
//   };
//   return colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
// };

// export const formatTaskText = (text: string): string => {
//   return text
//     .split('_')
//     .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
//     .join(' ');
// };

// export const taskStatusOptions = [
//   { value: TASK_STATUS.OPEN, label: 'Open' },
//   { value: TASK_STATUS.PENDING, label: 'Pending' },
//   { value: TASK_STATUS.IN_PROGRESS, label: 'In Progress' },
//   { value: TASK_STATUS.COMPLETED, label: 'Completed' },
//   { value: TASK_STATUS.CANCELLED, label: 'Cancelled' },
// ];

// export const taskPriorityOptions = [
//   { value: TASK_PRIORITY.LOW, label: 'Low' },
//   { value: TASK_PRIORITY.MEDIUM, label: 'Medium' },
//   { value: TASK_PRIORITY.HIGH, label: 'High' },
//   { value: TASK_PRIORITY.CRITICAL, label: 'Critical' },
// ];

// export const taskTypeOptions = [
//   { value: TASK_TYPE.ROUTINE_INSPECTION, label: 'Routine Inspection' },
//   { value: TASK_TYPE.VISUAL_INSPECTION, label: 'Visual Inspection' },
//   { value: TASK_TYPE.MAINTENANCE, label: 'Maintenance' },
//   { value: TASK_TYPE.INSTALLATION, label: 'Installation' },
//   { value: TASK_TYPE.EMERGENCY, label: 'Emergency' },
//   { value: TASK_TYPE.OIL_TOPUP, label: 'Oil Topup' },
//   { value: TASK_TYPE.DECOMMISSION, label: 'Decommission' },
//   { value: TASK_TYPE.PREVENTIVE, label: 'Preventive' },
//   { value: TASK_TYPE.CORRECTIVE, label: 'Corrective' },
// ];



// ============================================================================
// TASK TYPES
// ============================================================================

import { PaginationData } from '@/types/table.types';
import {
  TASK_PRIORITY,
  TASK_STATUS,
  TASK_TYPE,
  RUSTING_DAMAGES,
  BUSHING_CONDITIONS,
  EARTHING_CONDITIONS,
  SILICA_GEL_COLORS,
  BODY_HEATS,
  OIL_LEVELS,
  OIL_COLORS,
  OIL_CLARITIES,
  ACTION_TYPES,
  WORK_STATUSES,
  PART_REASONS,
  DISPOSAL_METHODS,
  INCIDENT_TYPES,
  INCIDENT_SEVERITIES,
  ONLINE_STATUSES,
  USER_STATUSES,
  SORT_DIRECTIONS,
  TASK_SORT_FIELDS,
} from './tasks.enums';

// ============================================================================
// CORE TASK TYPES (derived from enums)
// ============================================================================

export type TaskPriority = keyof typeof TASK_PRIORITY;
export type TaskStatus = keyof typeof TASK_STATUS;
export type TaskType = keyof typeof TASK_TYPE;

// ============================================================================
// VISUAL INSPECTION TYPES
// ============================================================================

export type RustingDamage = keyof typeof RUSTING_DAMAGES;
export type BushingCondition = keyof typeof BUSHING_CONDITIONS;
export type EarthingCondition = keyof typeof EARTHING_CONDITIONS;
export type SilicaGelColor = keyof typeof SILICA_GEL_COLORS;
export type BodyHeat = keyof typeof BODY_HEATS;

// ============================================================================
// OIL ANALYSIS TYPES
// ============================================================================

export type OilLevel = keyof typeof OIL_LEVELS;
export type OilColor = keyof typeof OIL_COLORS;
export type OilClarity = keyof typeof OIL_CLARITIES;

// ============================================================================
// WORK LOG TYPES
// ============================================================================

export type ActionType = keyof typeof ACTION_TYPES;
export type WorkStatus = keyof typeof WORK_STATUSES;

// ============================================================================
// SPARE PARTS TYPES
// ============================================================================

export type PartReason = keyof typeof PART_REASONS;
export type DisposalMethod = keyof typeof DISPOSAL_METHODS;

// ============================================================================
// INCIDENT REPORT TYPES
// ============================================================================

export type IncidentType = keyof typeof INCIDENT_TYPES;
export type IncidentSeverity = keyof typeof INCIDENT_SEVERITIES;

// ============================================================================
// ENGINEER TYPES
// ============================================================================

export type OnlineStatus = keyof typeof ONLINE_STATUSES;
export type UserStatus = keyof typeof USER_STATUSES;

// ============================================================================
// SORT TYPES
// ============================================================================

export type SortDirection = keyof typeof SORT_DIRECTIONS;
export type TaskSortField = keyof typeof TASK_SORT_FIELDS;

// ============================================================================
// TASK INTERFACE
// ============================================================================

export interface Task {
  _id: string;
  taskCode: string;
  title: string;
  description: string;
  taskType: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  assetId?: string;
  assetCode: string;
  assetName: string;
  assetCapacity: string;
  assetManufacturer?: string;
  assignedTo?: string;
  assignedToName: string;
  assignedToCode?: string;
  assignedBy?: string;
  assignedByName?: string;
  dueDate: string;
  dueTime?: string;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  estimatedDuration?: number;
  actualDuration?: number;
  adminInstructions?: string;
  healthScoreBefore?: number;
  healthScoreAfter?: number;
  hasHealthReport?: boolean;
}

// ============================================================================
// VISUAL INSPECTION INTERFACES
// ============================================================================

export interface VisualInspection {
  oilLeakage: boolean;
  rustingDamage?: RustingDamage;
  rusting?:RustingDamage;
  bushingCondition: BushingCondition;
  earthingCondition: EarthingCondition;
  silicaGelColor: SilicaGelColor;
  bodyHeat: BodyHeat;
  remarks: string;
  photos?: string[];
}

export interface VisualInspectionForm {
  oilLeakage: boolean;
  rustingDamage: RustingDamage | '';
  bushingCondition: BushingCondition | '';
  earthingCondition: EarthingCondition | '';
  silicaGelColor: SilicaGelColor | '';
  bodyHeat: BodyHeat | '';
  remarks: string;
  photos?: string[];
}

// ============================================================================
// ELECTRICAL TEST INTERFACES
// ============================================================================

export interface ElectricalTest {
  irValuePrimary: number;
  irValueSecondary: number;
  windingResistance: number;
  voltageRatio: number;
  magneticBalance: number;
  oilBDV: number;
  notes: string;
}

export interface ElectricalTestForm {
  irValuePrimary: string;
  irValueSecondary: string;
  windingResistance: string;
  voltageRatio: string;
  magneticBalance: string;
  oilBDV: string;
  notes: string;
}

// ============================================================================
// OIL ANALYSIS INTERFACES
// ============================================================================

export interface OilAnalysis {
  sampleTaken: boolean;
  oilLevel: OilLevel;
  oilColor: OilColor;
  oilClarity: OilClarity;
  isToppedUp: boolean;
  labReferenceNumber: string;
}

export interface OilAnalysisForm {
  sampleTaken: boolean;
  oilLevel: OilLevel | '';
  oilColor: OilColor | '';
  oilClarity: OilClarity | '';
  isToppedUp: boolean;
  labReferenceNumber: string;
}

// ============================================================================
// WORK LOG INTERFACES
// ============================================================================

export interface WorkLogEntry {
  _id?: string;
  id: string;
  actionType: ActionType | '';
  description: string;
  manHours: number | string;
  status: WorkStatus | '';
  photoBeforeUrl?: string;
  photoAfterUrl?: string;
  createdAt?: string;
}

// ============================================================================
// SPARE PARTS INTERFACES
// ============================================================================

export interface SparePartEntry {
  _id?: string;
  id: string;
  partName: string;
  partCode: string;
  quantity: number | string;
  unit: string;
  reason: PartReason | '';
  disposalMethod: DisposalMethod | '';
}

// ============================================================================
// INCIDENT REPORT INTERFACES
// ============================================================================

export interface IncidentReport {
  hasIncident: boolean;
  incidentType?: IncidentType;
  severity?: IncidentSeverity;
  description?: string;
  immediateAction?: string;
}

export interface IncidentReportForm {
  hasIncident: boolean;
  incidentType: IncidentType | '';
  severity: IncidentSeverity | '';
  description: string;
  immediateAction: string;
}

// ============================================================================
// HEALTH REPORT INTERFACE
// ============================================================================

export interface HealthReport {
  visualInspection?: VisualInspection;
  electricalTest?: ElectricalTest;
  oilAnalysis?: OilAnalysis;
  workLogs?: WorkLogEntry[];
  spareParts?: SparePartEntry[];
  incidentReport?: IncidentReport;
}

// ============================================================================
// TASK STATS INTERFACE
// ============================================================================

export interface TaskStats {
  all: number;
  today: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
}

export type TaskFilterTab = 'all' | TaskStatus;

// ============================================================================
// FORM INTERFACES
// ============================================================================

export interface TaskFormData {
  title: string;
  taskType: TaskType | '';
  priority: TaskPriority | '';
  description: string;
  assetId: string;
  assignedTo: string;
  dueDate: string;
  dueTime: string;
  estimatedDuration: string;
  adminInstructions: string;
}

export interface TaskCreateFormData extends TaskFormData {
  visualInspection?: VisualInspectionForm;
  electricalTest?: ElectricalTestForm;
  oilAnalysis?: OilAnalysisForm;
  workLogs?: WorkLogEntry[];
  spareParts?: SparePartEntry[];
  incidentReport?: IncidentReportForm;
}

export interface TaskDetailEditForm {
  title: string;
  taskType: TaskType;
  priority: TaskPriority;
  description: string;
  dueDate: string;
  dueTime: string;
  estimatedDuration: number;
  adminInstructions: string;
}

export interface TaskReassignForm {
  assignedTo: string;
  reason: string;
  notifyPreviousAssignee: boolean;
}

export interface TaskStatusUpdateForm {
  status: TaskStatus;
  remark?: string;
}

// ============================================================================
// ENGINEER INTERFACE
// ============================================================================

export interface Engineer {
  _id: string;
  name: string;
  employeeCode: string;
  phone: string;
  email: string;
  role: string;
  zoneName: string;
  circleName: string;
  onlineStatus: OnlineStatus;
  pendingTasks: number;
  rating: number;
  level: number;
  tasksDoneThisMonth: number;
  status: UserStatus;
}

// ============================================================================
// ASSET INTERFACES
// ============================================================================

export interface TaskAsset {
  _id: string;
  assetCode: string;
  name: string;
  capacity: string;
  manufacturerName: string;
  status: string;
  healthScore: number;
  locationAddress: string;
  latitude?: number;
  longitude?: number;
}

export interface AssetSearchResult {
  _id: string;
  assetCode: string;
  name: string;
  capacity: string;
  manufacturerName: string;
  status: string;
  healthScore: number;
  locationAddress: string;
  lastServiceDate: string;
}

// ============================================================================
// API RESPONSE INTERFACES
// ============================================================================

export interface TaskListResponse {
  data: Task[];
  pagination:PaginationData
}

export interface TaskDetailResponse {
  task: Task;
  asset?: TaskAsset;
  healthReport?: HealthReport;
}

export interface CreateTaskRequest {
  title: string;
  taskType: TaskType;
  priority: TaskPriority;
  description?: string;
  assetId: string;
  assignedTo: string;
  dueDate: string;
  dueTime?: string;
  estimatedDuration?: number;
  adminInstructions?: string;
  isDraft?: boolean;
}

export interface UpdateTaskRequest {
  title?: string;
  taskType?: TaskType;
  priority?: TaskPriority;
  description?: string;
  dueDate?: string;
  dueTime?: string;
  estimatedDuration?: number;
  adminInstructions?: string;
}

export interface ReassignTaskRequest {
  assignedTo: string;
  reason?: string;
  notifyPreviousAssignee?: boolean;
}

export interface UpdateTaskStatusRequest {
  status: TaskStatus;
  remarks?: string;
}

export interface SubmitHealthReportRequest {
  taskId: string;
  visualInspection?: VisualInspection;
  electricalTest?: ElectricalTest;
  oilAnalysis?: OilAnalysis;
  workLogs?: WorkLogEntry[];
  spareParts?: SparePartEntry[];
  incidentReport?: IncidentReport;
  isDraft?: boolean;
}

// ============================================================================
// FILTER & QUERY INTERFACES
// ============================================================================

export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  taskType?: TaskType;
  assignedTo?: string;
  assetId?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}

export interface TaskSortOptions {
  field: TaskSortField;
  direction: SortDirection;
}

export interface TaskQueryParams extends TaskFilters {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: SortDirection;
}

// ============================================================================
// UI STATE INTERFACES
// ============================================================================

export interface TaskModalState {
  statusModalOpen: boolean;
  healthReportModalOpen: boolean;
  deleteModalOpen: boolean;
  editModalOpen: boolean;
  reassignModalOpen: boolean;
  selectedTask: Task | null;
  currentHealthReport?: HealthReport;
}

export interface TaskFormSectionState {
  visual: boolean;
  electrical: boolean;
  oil: boolean;
  worklog: boolean;
  spareparts: boolean;
  incident: boolean;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type TaskTypeLabel = {
  value: TaskType;
  label: string;
};

export type PriorityOption = {
  value: TaskPriority;
  label: string;
  color: string;
};

export type StatusOption = {
  value: TaskStatus;
  label: string;
  color: string;
  icon: string;
};



export interface TaskAssetDetail extends TaskAsset {
  serialNumber: string;
  batchNumber?: string;
  lifecycleStatus: string;
  assetType?: string;
  // Transformer extras
  modelNumber?: string;
  warrantyExpiry?: string;
  ratedCapacity?: string;
  primaryVoltage?: string;
  secondaryVoltage?: string;
  frequency?: string;
  coolingType?: string;
  // Site extras
  siteStatus?: string;
  deploymentDate?: string;
  supervisor?: string;
  referenceNumber?: string;
  // Last service info
  lastServiceDate?: string;
  lastServiceTaskCode?: string;
}

// ============================================================================
// EXTENDED ENGINEER DETAIL (for single engineer view) - NEW
// ============================================================================

export interface EngineerDetail extends Engineer {
  inProgressTasks: number;
  totalTasksCompleted: number;
}

// ============================================================================
// EXPORT PARAMS - NEW
// ============================================================================

export interface ExportTasksParams {
  format?: 'csv' | 'excel';
  status?: TaskStatus;
  priority?: TaskPriority;
  taskType?: TaskType;
  assignedTo?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
}



export interface TaskCompletionResult {
  percentage: number;
  completed: string[];
  pending: string[];
  required: string[];
}


