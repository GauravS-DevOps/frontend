// ============================================================================
// TASK DETAIL — ALL TYPES
// ============================================================================

// ============================================================================
// ENUM VALUE TYPES (re-exported from tasks feature for local use)
// ============================================================================

export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'overdue' | 'cancelled';
export type TaskType =
  | 'preventive'
  | 'corrective'
  | 'emergency'
  | 'inspection'
  | 'installation'
  | 'decommission';

export type RustingDamage = 'none' | 'minor' | 'moderate' | 'severe';
export type BushingCondition = 'intact' | 'cracked' | 'broken' | 'missing';
export type EarthingCondition = 'connected' | 'disconnected' | 'damaged';
export type SilicaGelColor = 'blue' | 'pink' | 'white' | 'mixed';
export type BodyHeat = 'normal' | 'warm' | 'hot' | 'overheating';

export type OilLevel = 'high' | 'medium' | 'low' | 'critical';
export type OilColor = 'clear' | 'dark' | 'cloudy' | 'black';
export type OilClarity = 'transparent' | 'translucent' | 'opaque';

export type ActionType = 'repair' | 'replace' | 'clean' | 'inspect' | 'adjust' | 'lubricate';
export type WorkStatus = 'completed' | 'pending';

export type PartReason = 'worn_out' | 'damaged' | 'preventive' | 'upgrade';
export type DisposalMethod = 'return_to_store' | 'scrap' | 'recycle' | 'dispose';

export type IncidentType = 'fire' | 'theft' | 'vandalism' | 'animal' | 'explosion';
export type IncidentSeverity = 'low' | 'medium' | 'high';

export type OnlineStatus = 'online' | 'offline' | 'on_task';
export type UserStatus = 'active' | 'inactive' | 'suspended';

// ============================================================================
// CORE TASK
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
// VISUAL INSPECTION
// ============================================================================

export interface VisualInspection {
  oilLeakage: boolean;
  rustingDamage?: RustingDamage;
  rusting?: RustingDamage;
  bushingCondition: BushingCondition;
  earthingCondition: EarthingCondition;
  silicaGelColor: SilicaGelColor;
  bodyHeat: BodyHeat;
  remarks: string;
  photos?: string[];
}

// ============================================================================
// ELECTRICAL TEST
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

// ============================================================================
// OIL ANALYSIS
// ============================================================================

export interface OilAnalysis {
  sampleTaken: boolean;
  oilLevel: OilLevel;
  oilColor: OilColor;
  oilClarity: OilClarity;
  isToppedUp: boolean;
  labReferenceNumber: string;
}

// ============================================================================
// WORK LOG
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
// SPARE PARTS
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
// INCIDENT REPORT
// ============================================================================

export interface IncidentReport {
  hasIncident: boolean;
  incidentType?: IncidentType;
  severity?: IncidentSeverity;
  description?: string;
  immediateAction?: string;
}

// ============================================================================
// HEALTH REPORT (aggregate)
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
// ASSET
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

// ============================================================================
// ENGINEER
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
// FORM TYPES
// ============================================================================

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
  newStatus: TaskStatus;
  remarks: string;
}

// ============================================================================
// API RESPONSE (Single Endpoint)
// ============================================================================

export interface TaskDetailApiResponse {
  task: Task;
  asset: TaskAsset | null;
  healthReport: HealthReport | null;
  availableEngineers: Engineer[];
}

// ============================================================================
// DISTRIBUTED DATA (useMemo outputs)
// ============================================================================

export interface TaskDetailData {
  task: Task;
  asset: TaskAsset | null;
  visualInspection: VisualInspection | null;
  electricalTest: ElectricalTest | null;
  oilAnalysis: OilAnalysis | null;
  workLogs: WorkLogEntry[];
  spareParts: SparePartEntry[];
  incidentReport: IncidentReport | null;
  availableEngineers: Engineer[];
}

// ============================================================================
// TAB TYPES
// ============================================================================

export type TaskDetailTabValue =
  | 'info'
  | 'visual'
  | 'electrical'
  | 'oil'
  | 'worklog'
  | 'spares'
  | 'incident'
  | 'asset';

export interface TabConfig {
  value: TaskDetailTabValue;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

// ============================================================================
// MESSAGE / SKELETON TYPES
// ============================================================================

export type MessageType =
  | 'loading'
  | 'not_found'
  | 'error'
  | 'network_error'
  | 'success'
  | 'info'
  | 'warning'
  | 'custom';

export interface MessageConfig {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export type AnimationSpeed = 'slow' | 'normal' | 'fast';

export interface SkeletonProps {
  enableAnimation: boolean;
  animationSpeed: AnimationSpeed;
}

export interface MessageModalProps {
  showMessage: boolean;
  messageType: MessageType;
  messageConfig: MessageConfig;
  onBack?: () => void;
  onRetry?: () => void;
  onHome?: () => void;
}

// ============================================================================
// MODAL STATE
// ============================================================================

export interface TaskDetailModalsState {
  edit: boolean;
  reassign: boolean;
  status: boolean;
}

// ============================================================================
// HOOK RETURN TYPES
// ============================================================================

export interface UseTaskDetailReturn {
  data: TaskDetailData | null;
  isLoading: boolean;
  isError: boolean;
  error: { message: string; code?: number } | null;
  updateTask: (data: TaskDetailEditForm) => Promise<void>;
  reassignTask: (data: TaskReassignForm) => Promise<void>;
  updateStatus: (data: TaskStatusUpdateForm) => Promise<void>;
  refetch: () => void;
}

export interface UseTaskDetailTabsReturn {
  activeTab: TaskDetailTabValue;
  setActiveTab: (tab: TaskDetailTabValue) => void;
  tabs: TabConfig[];
}

export interface UseTaskDetailModalsReturn {
  modals: TaskDetailModalsState;
  showEditModal: boolean;
  openEditModal: () => void;
  closeEditModal: () => void;
  showReassignModal: boolean;
  openReassignModal: () => void;
  closeReassignModal: () => void;
  showStatusModal: boolean;
  openStatusModal: () => void;
  closeStatusModal: () => void;
  closeAllModals: () => void;
}

export interface UseTaskDetailMessagesReturn {
  showMessage: boolean;
  messageType: MessageType;
  messageConfig: MessageConfig;
  enableAnimation: boolean;
  animationSpeed: AnimationSpeed;
  showSkeletonBehind: boolean;
  onBack: () => void;
  onRetry?: () => void;
  onHome: () => void;
}

// ============================================================================
// VISUAL INSPECTION HELPERS
// ============================================================================

export type ConditionStatus = 'good' | 'warning' | 'bad';
export type ElectricalStatus = 'normal' | 'warning';

export interface InspectionItem {
  label: string;
  value: string;
  status: ConditionStatus;
  testId: string;
}

export interface StatusStyle {
  className: string;
  icon: string;
}

export interface ElectricalTestParameter {
  label: string;
  value: string;
  status: ElectricalStatus;
}

export interface OilDataItem {
  label: string;
  badgeClass: string;
  icon: string;
  displayValue: string;
  testId: string;
}

// ============================================================================
// TIMELINE
// ============================================================================

export interface TimelineEvent {
  label: string;
  date: string | undefined;
  color: string;
}