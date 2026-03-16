// ============================================================================
// MOCK SERVICE — Task Detail
// ============================================================================
// Replace this import in your hook with the actual service when ready:
//   import { taskService } from '@/services/tasks.service';
// ============================================================================

import type {
  Task,
  TaskAsset,
  HealthReport,
  VisualInspection,
  ElectricalTest,
  OilAnalysis,
  WorkLogEntry,
  SparePartEntry,
  IncidentReport,
  Engineer,
  TaskDetailEditForm,
  TaskReassignForm,
  TaskStatusUpdateForm,
} from '../../tasks.skip.types';

// ============================================================================
// HELPERS
// ============================================================================

const delay = (ms = 600): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const mockResponse = <T>(data: T) => ({ data });

// ============================================================================
// MOCK DATA
// ============================================================================

const MOCK_TASK: Task = {
  _id: 'task-001',
  taskCode: 'TSK-2024-0012',
  title: 'Routine Inspection — Distribution Transformer T-2045',
  description:
    'Perform a complete visual, electrical, and oil analysis inspection of distribution transformer TRF-2045 located at Sector 12 substation. Check all bushing connections, earthing, oil levels, and silica gel condition.',
  taskType: 'routine_inspection',
  priority: 'high',
  status: 'in_progress',
  assetId: 'asset-001',
  assetCode: 'TRF-2045',
  assetName: 'Distribution Transformer — Sector 12',
  assetCapacity: '500 KVA',
  assetManufacturer: 'ABB',
  assignedTo: 'eng-001',
  assignedToName: 'Rajesh Kumar',
  assignedToCode: 'ENG-101',
  assignedBy: 'admin-001',
  assignedByName: 'Admin User',
  dueDate: '2024-12-20',
  dueTime: '10:00',
  createdAt: '2024-12-15T08:30:00Z',
  startedAt: '2024-12-16T09:00:00Z',
  estimatedDuration: 4,
  adminInstructions:
    'Please check oil levels and bushing conditions carefully. Report any abnormalities immediately.',
  healthScoreBefore: 72,
  healthScoreAfter: 88,
  hasHealthReport: true,
};

const MOCK_ASSET: TaskAsset = {
  _id: 'asset-001',
  assetCode: 'TRF-2045',
  name: 'Distribution Transformer — Sector 12',
  capacity: '500 KVA',
  manufacturerName: 'ABB India Ltd.',
  status: 'active',
  healthScore: 88,
  locationAddress: 'Sector 12, Industrial Area, Phase II, Chandigarh - 160002',
  latitude: 30.7333,
  longitude: 76.7794,
};

const MOCK_VISUAL_INSPECTION: VisualInspection = {
  oilLeakage: false,
  rustingDamage: 'minor',
  bushingCondition: 'intact',
  earthingCondition: 'connected',
  silicaGelColor: 'blue',
  bodyHeat: 'normal',
  remarks:
    'Minor surface rusting observed on the base plate. No active oil leakage detected. All bushings and earthing connections are in good condition.',
  photos: [],
};

const MOCK_ELECTRICAL_TEST: ElectricalTest = {
  irValuePrimary: 850,
  irValueSecondary: 720,
  windingResistance: 0.45,
  voltageRatio: 11,
  magneticBalance: 1.2,
  oilBDV: 62,
  notes:
    'All electrical parameters within acceptable limits. IR values are healthy. Oil BDV above minimum threshold of 50 kV.',
};

const MOCK_OIL_ANALYSIS: OilAnalysis = {
  sampleTaken: true,
  oilLevel: 'high',
  oilColor: 'clear',
  oilClarity: 'transparent',
  isToppedUp: false,
  labReferenceNumber: 'LAB-2024-1234',
};

const MOCK_WORK_LOGS: WorkLogEntry[] = [
  {
    id: 'wl-001',
    _id: 'wl-001',
    actionType: 'inspection',
    description:
      'Performed complete visual inspection of transformer body, bushings, and earthing connections.',
    manHours: 1.5,
    status: 'completed',
    createdAt: '2024-12-16T09:30:00Z',
    photoBeforeUrl: '',
    photoAfterUrl: '',
  },
  {
    id: 'wl-002',
    _id: 'wl-002',
    actionType: 'testing',
    description:
      'Completed IR value testing for primary and secondary windings. Measured winding resistance and voltage ratio.',
    manHours: 2,
    status: 'completed',
    createdAt: '2024-12-16T11:00:00Z',
  },
  {
    id: 'wl-003',
    _id: 'wl-003',
    actionType: 'repair',
    description:
      'Applied anti-rust treatment to base plate. Tightened loose earthing clamp.',
    manHours: 1,
    status: 'pending_followup',
    createdAt: '2024-12-16T13:30:00Z',
  },
];

const MOCK_SPARE_PARTS: SparePartEntry[] = [
  {
    id: 'sp-001',
    _id: 'sp-001',
    partName: 'Earthing Clamp',
    partCode: 'EC-304SS',
    quantity: 1,
    unit: 'piece',
    reason: 'worn_out',
    disposalMethod: 'scrap',
  },
  {
    id: 'sp-002',
    _id: 'sp-002',
    partName: 'Silica Gel — Blue',
    partCode: 'SG-BLU-5KG',
    quantity: 2,
    unit: 'kg',
    reason: 'preventive',
    disposalMethod: 'recycle',
  },
];

const MOCK_INCIDENT_REPORT: IncidentReport = {
  hasIncident: false,
};

const MOCK_HEALTH_REPORT: HealthReport = {
  visualInspection: MOCK_VISUAL_INSPECTION,
  electricalTest: MOCK_ELECTRICAL_TEST,
  oilAnalysis: MOCK_OIL_ANALYSIS,
  workLogs: MOCK_WORK_LOGS,
  spareParts: MOCK_SPARE_PARTS,
  incidentReport: MOCK_INCIDENT_REPORT,
};

const MOCK_ENGINEERS: Engineer[] = [
  {
    _id: 'eng-001',
    name: 'Rajesh Kumar',
    employeeCode: 'ENG-101',
    phone: '+91-9876543210',
    email: 'rajesh.kumar@example.com',
    role: 'field_engineer',
    zoneName: 'North Zone',
    circleName: 'Chandigarh Circle',
    onlineStatus: 'online',
    pendingTasks: 3,
    rating: 4.5,
    level: 3,
    tasksDoneThisMonth: 12,
    status: 'active',
  },
  {
    _id: 'eng-002',
    name: 'Priya Sharma',
    employeeCode: 'ENG-102',
    phone: '+91-9876543211',
    email: 'priya.sharma@example.com',
    role: 'field_engineer',
    zoneName: 'North Zone',
    circleName: 'Chandigarh Circle',
    onlineStatus: 'online',
    pendingTasks: 2,
    rating: 4.8,
    level: 4,
    tasksDoneThisMonth: 15,
    status: 'active',
  },
  {
    _id: 'eng-003',
    name: 'Amit Verma',
    employeeCode: 'ENG-103',
    phone: '+91-9876543212',
    email: 'amit.verma@example.com',
    role: 'senior_engineer',
    zoneName: 'North Zone',
    circleName: 'Panchkula Circle',
    onlineStatus: 'offline',
    pendingTasks: 1,
    rating: 4.2,
    level: 5,
    tasksDoneThisMonth: 8,
    status: 'active',
  },
];

// ============================================================================
// FULL DETAIL RESPONSE TYPE
// ============================================================================

export interface TaskFullDetailResponse {
  task: Task;
  asset: TaskAsset | null;
  healthReport: HealthReport | null;
  availableEngineers: Engineer[];
}

// ============================================================================
// SECTION MAP (for individual section refresh)
// ============================================================================

const SECTION_DATA_MAP: Record<string, unknown> = {
  visualInspection: MOCK_VISUAL_INSPECTION,
  electricalTest: MOCK_ELECTRICAL_TEST,
  oilAnalysis: MOCK_OIL_ANALYSIS,
  workLogs: MOCK_WORK_LOGS,
  spareParts: MOCK_SPARE_PARTS,
  incidentReport: MOCK_INCIDENT_REPORT,
};

// ============================================================================
// MOCK SERVICE
// ============================================================================

export const taskDetailMockService = {
  // ==========================================================================
  // SINGLE API — Returns everything for detail page
  // Endpoint: GET /api/v1/admin-tasks/:taskId/detail
  // ==========================================================================
  async getTaskFullDetail(
    taskId: string
  ): Promise<{ data: TaskFullDetailResponse }> {
    await delay(800);
    console.log(`[MOCK] getTaskFullDetail — taskId: ${taskId}`);

    return mockResponse<TaskFullDetailResponse>({
      task: { ...MOCK_TASK, _id: taskId },
      asset: MOCK_ASSET,
      healthReport: MOCK_HEALTH_REPORT,
      availableEngineers: MOCK_ENGINEERS,
    });
  },

  // ==========================================================================
  // INDIVIDUAL APIs — For targeted section refresh
  // ==========================================================================

  /** GET /api/v1/admin-tasks/:taskId */
  async getTaskById(taskId: string): Promise<{ data: Task }> {
    await delay(400);
    return mockResponse<Task>({ ...MOCK_TASK, _id: taskId });
  },

  /** GET /api/v1/admin-assets/assets/:assetId */
  async getTaskAsset(assetId: string): Promise<{ data: TaskAsset }> {
    await delay(400);
    return mockResponse<TaskAsset>({ ...MOCK_ASSET, _id: assetId });
  },

  /** GET /api/v1/admin-tasks/:taskId/health-report */
  async getHealthReport(taskId: string): Promise<{ data: HealthReport }> {
    await delay(400);
    console.log(`[MOCK] getHealthReport — taskId: ${taskId}`);
    return mockResponse<HealthReport>(MOCK_HEALTH_REPORT);
  },

  /** GET /api/v1/admin-tasks/:taskId/health-report/:sectionName */
  async getHealthReportSection(
    taskId: string,
    sectionName: string
  ): Promise<{ data: unknown }> {
    await delay(300);
    console.log(`[MOCK] getHealthReportSection — ${sectionName}`);
    return mockResponse(SECTION_DATA_MAP[sectionName] ?? null);
  },

  /** GET /api/v1/tasks/engineers/available */
  async getAvailableEngineers(): Promise<{ data: Engineer[] }> {
    await delay(300);
    return mockResponse<Engineer[]>(MOCK_ENGINEERS);
  },

  // ==========================================================================
  // MUTATION APIs
  // ==========================================================================

  /** PATCH /api/v1/admin-tasks/:taskId */
  async updateTask(
    taskId: string,
    data: TaskDetailEditForm
  ): Promise<{ data: Task }> {
    await delay(500);
    console.log(`[MOCK] updateTask — taskId: ${taskId}`, data);
    return mockResponse<Task>({ ...MOCK_TASK, _id: taskId, ...data });
  },

  /** PATCH /api/v1/admin-tasks/:taskId/reassign */
  async reassignTask(
    taskId: string,
    data: TaskReassignForm
  ): Promise<{ data: Task }> {
    await delay(500);
    console.log(`[MOCK] reassignTask — taskId: ${taskId}`, data);

    const engineer = MOCK_ENGINEERS.find((e) => e._id === data.assignedTo);
    return mockResponse<Task>({
      ...MOCK_TASK,
      _id: taskId,
      assignedTo: data.assignedTo,
      assignedToName: engineer?.name ?? 'Unknown Engineer',
      assignedToCode: engineer?.employeeCode ?? '',
    });
  },

  /** PATCH /api/v1/admin-tasks/:taskId/status */
  async updateTaskStatus(
    taskId: string,
    data: TaskStatusUpdateForm
  ): Promise<{ data: Task }> {
    await delay(500);
    console.log(`[MOCK] updateTaskStatus — taskId: ${taskId}`, data);
    return mockResponse<Task>({
      ...MOCK_TASK,
      _id: taskId,
      status: data.status,
      ...(data.status === 'completed'
        ? { completedAt: new Date().toISOString() }
        : {}),
    });
  },
};

export default taskDetailMockService;