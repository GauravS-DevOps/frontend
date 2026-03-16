import { 
  Task, 
  HealthReport, 
  TaskStats, 
  TaskStatus,
  TaskDetailEditForm,
  TaskReassignForm,
  TaskStatusUpdateForm,
  Engineer,
  TaskAsset,
  AssetSearchResult,
  VisualInspection,
  ElectricalTest,
  OilAnalysis,
  WorkLogEntry,
  SparePartEntry,
  IncidentReport,
  CreateTaskRequest,
  UpdateTaskRequest,
  TaskListResponse,
  TaskFilters,
  TaskQueryParams,
  TaskCreateFormData
} from '@/features/tasks/tasks.skip.types';

// ============================================================================
// MOCK DATA
// ============================================================================

let mockTasks: Task[] = [
  {
    _id: 'task_001',
    taskCode: 'TSK-0890',
    title: 'Routine Inspection - DT-001',
    description: 'Monthly routine inspection and health check for the distribution transformer. Check all parameters and submit health report.',
    taskType: 'routine_inspection',
    priority: 'high',
    status: 'completed',
    assetId: 'asset_001',
    assetCode: 'DT-001',
    assetName: '25 kVA Distribution Transformer',
    assetCapacity: '25 kVA',
    assetManufacturer: 'ABB India',
    assignedTo: 'staff_001',
    assignedToName: 'Amit Kumar',
    assignedToCode: 'EMP-001',
    assignedBy: 'admin_001',
    assignedByName: 'Rajesh Singh',
    dueDate: '2025-01-13',
    dueTime: '14:00',
    createdAt: '2025-01-12T09:00:00Z',
    startedAt: '2025-01-13T10:30:00Z',
    completedAt: '2025-01-13T14:45:00Z',
    estimatedDuration: 2,
    actualDuration: 4.25,
    adminInstructions: 'Pay special attention to oil levels and bushing condition. Previous report indicated minor leakage.',
    healthScoreBefore: 78,
    healthScoreAfter: 91,
    hasHealthReport: true
  },
  {
    _id: 'task_002',
    taskCode: 'TSK-0891',
    title: 'Oil Top-up - DT-045',
    description: 'Top up transformer oil and check levels',
    taskType: 'oil_topup',
    priority: 'medium',
    status: 'in_progress',
    assetId: 'asset_002',
    assetCode: 'DT-045',
    assetName: '63 kVA Distribution Transformer',
    assetCapacity: '63 kVA',
    assetManufacturer: 'Siemens',
    assignedTo: 'staff_002',
    assignedToName: 'Ravi Sharma',
    assignedToCode: 'EMP-002',
    assignedBy: 'admin_001',
    assignedByName: 'Rajesh Singh',
    dueDate: '2025-01-14',
    dueTime: '10:00',
    createdAt: '2025-01-13T08:00:00Z',
    startedAt: '2025-01-14T09:00:00Z',
    estimatedDuration: 3,
    hasHealthReport: true
  },
  {
    _id: 'task_003',
    taskCode: 'TSK-0892',
    title: 'Emergency Repair - DT-102',
    description: 'Emergency repair after fire incident',
    taskType: 'emergency',
    priority: 'critical',
    status: 'pending',
    assetId: 'asset_003',
    assetCode: 'DT-102',
    assetName: '100 kVA Distribution Transformer',
    assetCapacity: '100 kVA',
    assetManufacturer: 'Crompton Greaves',
    assignedTo: 'staff_003',
    assignedToName: 'Suresh Patel',
    assignedToCode: 'EMP-003',
    assignedBy: 'admin_001',
    assignedByName: 'Rajesh Singh',
    dueDate: '2025-01-14',
    dueTime: '08:00',
    createdAt: '2025-01-13T18:00:00Z',
    estimatedDuration: 8,
    adminInstructions: 'URGENT: Wear full safety gear. Coordinate with fire department clearance.',
    hasHealthReport: true
  },
  {
    _id: 'task_004',
    taskCode: 'TSK-0893',
    title: 'New Installation - DT-2341',
    description: 'Install new distribution transformer',
    taskType: 'installation',
    priority: 'low',
    status: 'pending',
    assetId: 'asset_004',
    assetCode: 'DT-2341',
    assetName: '25 kVA Distribution Transformer',
    assetCapacity: '25 kVA',
    assetManufacturer: 'BHEL',
    assignedToName: 'Unassigned',
    assignedBy: 'admin_001',
    assignedByName: 'Rajesh Singh',
    dueDate: '2025-01-16',
    dueTime: '09:00',
    createdAt: '2025-01-13T10:00:00Z',
    estimatedDuration: 6,
    hasHealthReport: false
  },
  {
    _id: 'task_005',
    taskCode: 'TSK-0894',
    title: 'Maintenance - DT-015',
    description: 'Scheduled maintenance and parts replacement',
    taskType: 'maintenance',
    priority: 'medium',
    status: 'completed',
    assetId: 'asset_005',
    assetCode: 'DT-015',
    assetName: '50 kVA Distribution Transformer',
    assetCapacity: '50 kVA',
    assetManufacturer: 'ABB India',
    assignedTo: 'staff_004',
    assignedToName: 'Priya Singh',
    assignedToCode: 'EMP-004',
    assignedBy: 'admin_001',
    assignedByName: 'Rajesh Singh',
    dueDate: '2025-01-12',
    dueTime: '11:00',
    createdAt: '2025-01-11T08:00:00Z',
    startedAt: '2025-01-12T09:00:00Z',
    completedAt: '2025-01-12T15:30:00Z',
    estimatedDuration: 4,
    actualDuration: 6.5,
    healthScoreBefore: 72,
    healthScoreAfter: 88,
    hasHealthReport: true
  },
  {
    _id: 'task_006',
    taskCode: 'TSK-0895',
    title: 'Routine Inspection - DT-078',
    description: 'Quarterly inspection',
    taskType: 'routine_inspection',
    priority: 'low',
    status: 'overdue',
    assetId: 'asset_006',
    assetCode: 'DT-078',
    assetName: '40 kVA Distribution Transformer',
    assetCapacity: '40 kVA',
    assetManufacturer: 'Siemens',
    assignedTo: 'staff_005',
    assignedToName: 'Vijay Verma',
    assignedToCode: 'EMP-005',
    assignedBy: 'admin_001',
    assignedByName: 'Rajesh Singh',
    dueDate: '2025-01-10',
    dueTime: '10:00',
    createdAt: '2025-01-08T09:00:00Z',
    estimatedDuration: 2,
    hasHealthReport: false
  },
  {
    _id: 'task_007',
    taskCode: 'TSK-0896',
    title: 'Decommission - DT-005',
    description: 'Decommission old transformer',
    taskType: 'decommission',
    priority: 'low',
    status: 'pending',
    assetId: 'asset_007',
    assetCode: 'DT-005',
    assetName: '15 kVA Distribution Transformer',
    assetCapacity: '15 kVA',
    assetManufacturer: 'Crompton Greaves',
    assignedTo: 'staff_006',
    assignedToName: 'Anita Gupta',
    assignedToCode: 'EMP-006',
    assignedBy: 'admin_001',
    assignedByName: 'Rajesh Singh',
    dueDate: '2025-01-20',
    dueTime: '09:00',
    createdAt: '2025-01-10T10:00:00Z',
    estimatedDuration: 5,
    hasHealthReport: false
  }
];

const mockVisualInspection: VisualInspection = {
  oilLeakage: true,
  rustingDamage: 'minor',
  bushingCondition: 'intact',
  earthingCondition: 'connected',
  silicaGelColor: 'blue',
  bodyHeat: 'normal',
  remarks: 'Minor oil leak detected at bottom drain valve. Recommended to replace gasket during next maintenance.',
  photoUrls: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
    'https://images.unsplash.com/photo-1504222490345-c075b6008014?w=300',
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300'
  ]
};

const mockElectricalTest: ElectricalTest = {
  irValuePrimary: 520.5,
  irValueSecondary: 480.2,
  windingResistance: 0.45,
  voltageRatio: 27.5,
  magneticBalance: 1.2,
  oilBDV: 45,
  notes: 'All values within acceptable range. Oil BDV slightly below optimal but acceptable for continued operation.'
};

const mockOilAnalysis: OilAnalysis = {
  sampleTaken: true,
  oilLevel: 'medium',
  oilColor: 'dark',
  oilClarity: 'transparent',
  isToppedUp: true,
  labReferenceNumber: 'LAB-2025-0456'
};

const mockWorkLogs: WorkLogEntry[] = [
  {
    _id: 'wl_001',
    id: 'wl_001',
    actionType: 'repair',
    description: 'Tightened bottom drain valve and replaced worn gasket',
    manHours: 1.5,
    status: 'completed',
    photoBeforeUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
    photoAfterUrl: 'https://images.unsplash.com/photo-1504222490345-c075b6008014?w=300',
    createdAt: '2025-01-13T11:30:00Z'
  },
  {
    _id: 'wl_002',
    id: 'wl_002',
    actionType: 'cleaning',
    description: 'Cleaned transformer body and removed debris from cooling fins',
    manHours: 0.75,
    status: 'completed',
    createdAt: '2025-01-13T12:30:00Z'
  },
  {
    _id: 'wl_003',
    id: 'wl_003',
    actionType: 'tightening',
    description: 'Checked and tightened all terminal connections',
    manHours: 0.5,
    status: 'completed',
    createdAt: '2025-01-13T13:00:00Z'
  }
];

const mockSpareParts: SparePartEntry[] = [
  {
    _id: 'sp_001',
    id: 'sp_001',
    partName: 'Drain Valve Gasket',
    partCode: 'GK-DV-01',
    quantity: 1,
    unit: 'pcs',
    reason: 'wear_tear',
    disposalMethod: 'scrap'
  },
  {
    _id: 'sp_002',
    id: 'sp_002',
    partName: 'Transformer Oil',
    partCode: 'TO-Grade-A',
    quantity: 5,
    unit: 'ltr',
    reason: 'wear_tear',
    disposalMethod: 'refurbish'
  }
];

const mockIncidentReport: IncidentReport = {
  hasIncident: false
};

const mockIncidentReportWithIncident: IncidentReport = {
  hasIncident: true,
  incidentType: 'fire',
  severity: 'high',
  description: 'Minor fire due to overheating at primary bushing terminal. Fire was contained within 5 minutes.',
  immediateAction: 'Power disconnected immediately, fire extinguished using DCP extinguisher, area secured and cordoned off.'
};

const mockHealthReports: Record<string, HealthReport> = {
  'task_001': {
    visualInspection: mockVisualInspection,
    electricalTest: mockElectricalTest,
    oilAnalysis: mockOilAnalysis,
    workLogs: mockWorkLogs,
    spareParts: mockSpareParts,
    incidentReport: mockIncidentReport
  },
  'task_002': {
    oilAnalysis: {
      sampleTaken: true,
      oilLevel: 'low',
      oilColor: 'dark',
      oilClarity: 'hazy',
      isToppedUp: false,
      labReferenceNumber: ''
    }
  },
  'task_003': {
    workLogs: [
      { 
        _id: 'wl_101',
        id: 'wl_101', 
        actionType: 'repair', 
        description: 'Replaced damaged primary bushing', 
        manHours: 3.5, 
        status: 'pending_followup',
        createdAt: '2025-01-14T10:00:00Z'
      }
    ],
    spareParts: [
      { 
        _id: 'sp_101',
        id: 'sp_101', 
        partName: 'HV Bushing', 
        partCode: 'HB-01', 
        quantity: 1, 
        unit: 'pcs', 
        reason: 'broken', 
        disposalMethod: 'scrap' 
      }
    ],
    incidentReport: mockIncidentReportWithIncident
  },
  'task_005': {
    visualInspection: {
      oilLeakage: false,
      rustingDamage: 'none',
      bushingCondition: 'intact',
      earthingCondition: 'connected',
      silicaGelColor: 'blue',
      bodyHeat: 'normal',
      remarks: 'All components in excellent condition after maintenance.',
      photoUrls: []
    },
    electricalTest: {
      irValuePrimary: 580,
      irValueSecondary: 520,
      windingResistance: 0.42,
      voltageRatio: 27.5,
      magneticBalance: 1.1,
      oilBDV: 55,
      notes: 'All values excellent after maintenance'
    },
    oilAnalysis: {
      sampleTaken: true,
      oilLevel: 'high',
      oilColor: 'clear',
      oilClarity: 'transparent',
      isToppedUp: false,
      labReferenceNumber: 'LAB-2025-0445'
    },
    workLogs: [
      { 
        _id: 'wl_201',
        id: 'wl_201', 
        actionType: 'tightening', 
        description: 'Tightened all terminal connections', 
        manHours: 0.5, 
        status: 'completed',
        createdAt: '2025-01-12T10:00:00Z'
      }
    ],
    spareParts: [
      { 
        _id: 'sp_201',
        id: 'sp_201', 
        partName: 'Gasket Ring', 
        partCode: 'GR-01', 
        quantity: 1, 
        unit: 'pcs', 
        reason: 'wear_tear', 
        disposalMethod: 'scrap' 
      }
    ],
    incidentReport: { hasIncident: false }
  }
};

const mockTaskStats: TaskStats = {
  all: 89,
  today: 28,
  pending: 15,
  inProgress: 12,
  completed: 55,
  overdue: 7
};

const mockEngineers: Engineer[] = [
  {
    _id: 'staff_001',
    name: 'Amit Kumar',
    employeeCode: 'EMP-001',
    phone: '+91 98765 43210',
    email: 'amit.kumar@company.com',
    role: 'field_engineer',
    zoneName: 'North Zone',
    circleName: 'Delhi Circle',
    onlineStatus: 'online',
    pendingTasks: 3,
    rating: 4.5,
    level: 3,
    tasksDoneThisMonth: 24,
    status: 'active'
  },
  {
    _id: 'staff_002',
    name: 'Ravi Sharma',
    employeeCode: 'EMP-002',
    phone: '+91 98765 43211',
    email: 'ravi.sharma@company.com',
    role: 'field_engineer',
    zoneName: 'North Zone',
    circleName: 'Delhi Circle',
    onlineStatus: 'on_task',
    pendingTasks: 5,
    rating: 4.2,
    level: 2,
    tasksDoneThisMonth: 18,
    status: 'active'
  },
  {
    _id: 'staff_003',
    name: 'Suresh Patel',
    employeeCode: 'EMP-003',
    phone: '+91 98765 43212',
    email: 'suresh.patel@company.com',
    role: 'field_engineer',
    zoneName: 'West Zone',
    circleName: 'Mumbai Circle',
    onlineStatus: 'online',
    pendingTasks: 2,
    rating: 4.8,
    level: 4,
    tasksDoneThisMonth: 32,
    status: 'active'
  },
  {
    _id: 'staff_004',
    name: 'Priya Singh',
    employeeCode: 'EMP-004',
    phone: '+91 98765 43213',
    email: 'priya.singh@company.com',
    role: 'field_engineer',
    zoneName: 'South Zone',
    circleName: 'Bangalore Circle',
    onlineStatus: 'offline',
    pendingTasks: 1,
    rating: 4.6,
    level: 3,
    tasksDoneThisMonth: 21,
    status: 'active'
  },
  {
    _id: 'staff_005',
    name: 'Vijay Verma',
    employeeCode: 'EMP-005',
    phone: '+91 98765 43214',
    email: 'vijay.verma@company.com',
    role: 'field_engineer',
    zoneName: 'East Zone',
    circleName: 'Kolkata Circle',
    onlineStatus: 'online',
    pendingTasks: 4,
    rating: 4.0,
    level: 2,
    tasksDoneThisMonth: 15,
    status: 'active'
  },
  {
    _id: 'staff_006',
    name: 'Anita Gupta',
    employeeCode: 'EMP-006',
    phone: '+91 98765 43215',
    email: 'anita.gupta@company.com',
    role: 'field_engineer',
    zoneName: 'Central Zone',
    circleName: 'Lucknow Circle',
    onlineStatus: 'online',
    pendingTasks: 2,
    rating: 4.3,
    level: 2,
    tasksDoneThisMonth: 19,
    status: 'active'
  }
];

const mockAssets: Record<string, TaskAsset> = {
  'asset_001': {
    _id: 'asset_001',
    assetCode: 'DT-001',
    name: '25 kVA Distribution Transformer',
    capacity: '25 kVA',
    manufacturerName: 'ABB India',
    status: 'active',
    healthScore: 91,
    locationAddress: '123, Industrial Area, Phase-2, Sector 18, Gurgaon, Haryana - 122001',
    latitude: 28.4595,
    longitude: 77.0266
  },
  'asset_002': {
    _id: 'asset_002',
    assetCode: 'DT-045',
    name: '63 kVA Distribution Transformer',
    capacity: '63 kVA',
    manufacturerName: 'Siemens',
    status: 'active',
    healthScore: 75,
    locationAddress: '456, Commercial Complex, MG Road, Bangalore, Karnataka - 560001'
  },
  'asset_003': {
    _id: 'asset_003',
    assetCode: 'DT-102',
    name: '100 kVA Distribution Transformer',
    capacity: '100 kVA',
    manufacturerName: 'Crompton Greaves',
    status: 'under_maintenance',
    healthScore: 45,
    locationAddress: '789, IT Park, Whitefield, Bangalore, Karnataka - 560066'
  },
  'asset_004': {
    _id: 'asset_004',
    assetCode: 'DT-2341',
    name: '25 kVA Distribution Transformer',
    capacity: '25 kVA',
    manufacturerName: 'BHEL',
    status: 'active',
    healthScore: 100,
    locationAddress: '101, Residential Colony, Sector 21, Noida, UP - 201301'
  },
  'asset_005': {
    _id: 'asset_005',
    assetCode: 'DT-015',
    name: '50 kVA Distribution Transformer',
    capacity: '50 kVA',
    manufacturerName: 'ABB India',
    status: 'active',
    healthScore: 88,
    locationAddress: '202, Tech Park, Electronic City, Bangalore, Karnataka - 560100'
  }
};

const mockAssetSearchResults: AssetSearchResult[] = [
  {
    _id: 'asset_001',
    assetCode: 'DT-001',
    name: '25 kVA Distribution Transformer',
    capacity: '25',
    manufacturerName: 'ABB India',
    status: 'active',
    healthScore: 91,
    locationAddress: '123, Industrial Area, Phase-2, Sector 18, Gurgaon, Haryana',
    lastServiceDate: '2025-01-10'
  },
  {
    _id: 'asset_002',
    assetCode: 'DT-045',
    name: '63 kVA Distribution Transformer',
    capacity: '63',
    manufacturerName: 'Siemens',
    status: 'active',
    healthScore: 75,
    locationAddress: '456, Commercial Complex, MG Road, Bangalore, Karnataka',
    lastServiceDate: '2025-01-05'
  },
  {
    _id: 'asset_003',
    assetCode: 'DT-102',
    name: '100 kVA Distribution Transformer',
    capacity: '100',
    manufacturerName: 'Crompton Greaves',
    status: 'under_maintenance',
    healthScore: 45,
    locationAddress: '789, IT Park, Whitefield, Bangalore, Karnataka',
    lastServiceDate: '2024-12-20'
  },
  {
    _id: 'asset_004',
    assetCode: 'DT-2341',
    name: '25 kVA Distribution Transformer',
    capacity: '25',
    manufacturerName: 'BHEL',
    status: 'active',
    healthScore: 100,
    locationAddress: '101, Residential Colony, Sector 21, Noida, UP',
    lastServiceDate: '2025-01-12'
  },
  {
    _id: 'asset_005',
    assetCode: 'DT-015',
    name: '50 kVA Distribution Transformer',
    capacity: '50',
    manufacturerName: 'ABB India',
    status: 'active',
    healthScore: 88,
    locationAddress: '202, Tech Park, Electronic City, Bangalore, Karnataka',
    lastServiceDate: '2025-01-08'
  },
  {
    _id: 'asset_006',
    assetCode: 'DT-078',
    name: '40 kVA Distribution Transformer',
    capacity: '40',
    manufacturerName: 'Siemens',
    status: 'active',
    healthScore: 62,
    locationAddress: '303, Industrial Estate, Peenya, Bangalore, Karnataka',
    lastServiceDate: '2024-12-15'
  },
  {
    _id: 'asset_007',
    assetCode: 'DT-005',
    name: '15 kVA Distribution Transformer',
    capacity: '15',
    manufacturerName: 'Crompton Greaves',
    status: 'active',
    healthScore: 35,
    locationAddress: '404, Old Industrial Area, Faridabad, Haryana',
    lastServiceDate: '2024-11-20'
  }
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Generate a new task code
const generateTaskCode = (): string => {
  const lastTaskCode = mockTasks
    .map(t => parseInt(t.taskCode.replace('TSK-', '')))
    .sort((a, b) => b - a)[0] || 0;
  return `TSK-${String(lastTaskCode + 1).padStart(4, '0')}`;
};

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================================================
// SERVICE METHODS
// ============================================================================

export const taskService = {
  // ==========================================================================
  // TASK CRUD OPERATIONS
  // ==========================================================================

  /**
   * Get all tasks with optional filtering
   */
  getTasks: async (params?: TaskQueryParams): Promise<Task[]> => {
    await delay(500);
    
    let filteredTasks = [...mockTasks];

    if (params) {
      // Filter by status
      if (params.status) {
        filteredTasks = filteredTasks.filter(t => t.status === params.status);
      }

      // Filter by priority
      if (params.priority) {
        filteredTasks = filteredTasks.filter(t => t.priority === params.priority);
      }

      // Filter by task type
      if (params.taskType) {
        filteredTasks = filteredTasks.filter(t => t.taskType === params.taskType);
      }

      // Filter by assigned to
      if (params.assignedTo) {
        filteredTasks = filteredTasks.filter(t => t.assignedTo === params.assignedTo);
      }

      // Filter by search query
      if (params.search) {
        const searchLower = params.search.toLowerCase();
        filteredTasks = filteredTasks.filter(t => 
          t.taskCode.toLowerCase().includes(searchLower) ||
          t.title.toLowerCase().includes(searchLower) ||
          t.assetCode.toLowerCase().includes(searchLower)
        );
      }

      // Sort
      if (params.sortBy) {
        filteredTasks.sort((a, b) => {
          const aVal = a[params.sortBy as keyof Task];
          const bVal = b[params.sortBy as keyof Task];
          
          if (typeof aVal === 'string' && typeof bVal === 'string') {
            return params.sortOrder === 'desc' 
              ? bVal.localeCompare(aVal) 
              : aVal.localeCompare(bVal);
          }
          return 0;
        });
      }
    }

    return filteredTasks;
  },

  /**
   * Get paginated task list
   */
  getTasksPaginated: async (params?: TaskQueryParams): Promise<TaskListResponse> => {
    await delay(500);
    
    const tasks = await taskService.getTasks(params);
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
      tasks: tasks.slice(startIndex, endIndex),
      total: tasks.length,
      page,
      limit
    };
  },

  /**
   * Get single task by ID
   */
  getTaskById: async (id: string): Promise<Task | null> => {
    await delay(300);
    return mockTasks.find(task => task._id === id) || null;
  },

  /**
   * Get task statistics
   */
  getTaskStats: async (): Promise<TaskStats> => {
    await delay(200);
    return mockTaskStats;
  },

  /**
   * Create a new task
   */
  createTask: async (data: TaskCreateFormData, isDraft: boolean = false): Promise<Task> => {
    await delay(600);

    // Find asset details
    const asset = mockAssetSearchResults.find(a => a._id === data.assetId);
    
    // Find engineer details
    const engineer = mockEngineers.find(e => e._id === data.assignedTo);

    // Create new task
    const newTask: Task = {
      _id: `task_${Date.now()}`,
      taskCode: generateTaskCode(),
      title: data.title,
      description: data.description,
      taskType: data.taskType as any,
      priority: data.priority as any,
      status: isDraft ? 'pending' : 'pending',
      assetId: data.assetId,
      assetCode: asset?.assetCode || '',
      assetName: asset?.name || '',
      assetCapacity: asset?.capacity ? `${asset.capacity} kVA` : '',
      assetManufacturer: asset?.manufacturerName,
      assignedTo: data.assignedTo || undefined,
      assignedToName: engineer?.name || 'Unassigned',
      assignedToCode: engineer?.employeeCode,
      assignedBy: 'admin_001', // Current user
      assignedByName: 'Admin User',
      dueDate: data.dueDate,
      dueTime: data.dueTime || undefined,
      createdAt: new Date().toISOString(),
      estimatedDuration: data.estimatedDuration ? parseFloat(data.estimatedDuration) : undefined,
      adminInstructions: data.adminInstructions || undefined,
      hasHealthReport: false
    };

    // Add to mock data
    mockTasks.unshift(newTask);

    // If inspection data is provided, save it as health report
    if (data.visualInspection || data.electricalTest || data.oilAnalysis || 
        data.workLogs || data.spareParts || data.incidentReport) {
      mockHealthReports[newTask._id] = {
        visualInspection: data.visualInspection as any,
        electricalTest: data.electricalTest as any,
        oilAnalysis: data.oilAnalysis as any,
        workLogs: data.workLogs,
        spareParts: data.spareParts,
        incidentReport: data.incidentReport as any
      };
      newTask.hasHealthReport = true;
    }

    return newTask;
  },

  /**
   * Update task status
   */
  updateTaskStatus: async (id: string, data: TaskStatusUpdateForm): Promise<Task> => {
    await delay(400);
    
    const taskIndex = mockTasks.findIndex(t => t._id === id);
    if (taskIndex === -1) throw new Error('Task not found');
    
    const updatedTask = { 
      ...mockTasks[taskIndex], 
      status: data.newStatus,
      ...(data.newStatus === 'in_progress' && !mockTasks[taskIndex].startedAt && {
        startedAt: new Date().toISOString()
      }),
      ...(data.newStatus === 'completed' && {
        completedAt: new Date().toISOString()
      })
    };
    
    mockTasks[taskIndex] = updatedTask;
    return updatedTask;
  },

  /**
   * Update task details
   */
  updateTask: async (id: string, data: Partial<TaskDetailEditForm>): Promise<Task> => {
    await delay(500);
    
    const taskIndex = mockTasks.findIndex(t => t._id === id);
    if (taskIndex === -1) throw new Error('Task not found');
    
    const updatedTask = { 
      ...mockTasks[taskIndex],
      ...(data.title && { title: data.title }),
      ...(data.taskType && { taskType: data.taskType }),
      ...(data.priority && { priority: data.priority }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.dueDate && { dueDate: data.dueDate }),
      ...(data.dueTime !== undefined && { dueTime: data.dueTime }),
      ...(data.estimatedDuration !== undefined && { estimatedDuration: data.estimatedDuration }),
      ...(data.adminInstructions !== undefined && { adminInstructions: data.adminInstructions })
    };
    
    mockTasks[taskIndex] = updatedTask;
    return updatedTask;
  },

  /**
   * Reassign task to another engineer
   */
  reassignTask: async (id: string, data: TaskReassignForm): Promise<Task> => {
    await delay(400);
    
    const taskIndex = mockTasks.findIndex(t => t._id === id);
    if (taskIndex === -1) throw new Error('Task not found');
    
    const engineer = mockEngineers.find(e => e._id === data.assignedTo);
    if (!engineer) throw new Error('Engineer not found');
    
    const updatedTask = { 
      ...mockTasks[taskIndex], 
      assignedTo: data.assignedTo,
      assignedToName: engineer.name,
      assignedToCode: engineer.employeeCode
    };
    
    mockTasks[taskIndex] = updatedTask;
    return updatedTask;
  },

  /**
   * Delete task
   */
  deleteTask: async (id: string): Promise<void> => {
    await delay(300);
    
    const taskIndex = mockTasks.findIndex(t => t._id === id);
    if (taskIndex === -1) throw new Error('Task not found');
    
    mockTasks.splice(taskIndex, 1);
    
    // Also delete associated health report
    if (mockHealthReports[id]) {
      delete mockHealthReports[id];
    }
  },

  // ==========================================================================
  // HEALTH REPORT OPERATIONS
  // ==========================================================================

  /**
   * Get health report for a task
   */
  getHealthReport: async (taskId: string): Promise<HealthReport | null> => {
    await delay(300);
    return mockHealthReports[taskId] || null;
  },

  /**
   * Get visual inspection data
   */
  getVisualInspection: async (taskId: string): Promise<VisualInspection | null> => {
    await delay(200);
    return mockHealthReports[taskId]?.visualInspection || null;
  },

  /**
   * Get electrical test data
   */
  getElectricalTest: async (taskId: string): Promise<ElectricalTest | null> => {
    await delay(200);
    return mockHealthReports[taskId]?.electricalTest || null;
  },

  /**
   * Get oil analysis data
   */
  getOilAnalysis: async (taskId: string): Promise<OilAnalysis | null> => {
    await delay(200);
    return mockHealthReports[taskId]?.oilAnalysis || null;
  },

  /**
   * Get work logs
   */
  getWorkLogs: async (taskId: string): Promise<WorkLogEntry[]> => {
    await delay(200);
    return mockHealthReports[taskId]?.workLogs || [];
  },

  /**
   * Get spare parts
   */
  getSpareParts: async (taskId: string): Promise<SparePartEntry[]> => {
    await delay(200);
    return mockHealthReports[taskId]?.spareParts || [];
  },

  /**
   * Get incident report
   */
  getIncidentReport: async (taskId: string): Promise<IncidentReport | null> => {
    await delay(200);
    return mockHealthReports[taskId]?.incidentReport || null;
  },

  /**
   * Submit health report
   */
  submitHealthReport: async (taskId: string, report: HealthReport): Promise<void> => {
    await delay(500);
    
    mockHealthReports[taskId] = report;
    
    // Update task to indicate health report exists
    const taskIndex = mockTasks.findIndex(t => t._id === taskId);
    if (taskIndex !== -1) {
      mockTasks[taskIndex].hasHealthReport = true;
    }
  },

  /**
   * Save draft health report
   */
  saveDraftHealthReport: async (taskId: string, report: HealthReport): Promise<void> => {
    await delay(300);
    mockHealthReports[taskId] = report;
  },

  // ==========================================================================
  // ENGINEER OPERATIONS
  // ==========================================================================

  /**
   * Get available engineers for reassignment
   */
  getAvailableEngineers: async (): Promise<Engineer[]> => {
    await delay(300);
    return mockEngineers.filter(e => e.status === 'active');
  },

  /**
   * Get engineer by ID
   */
  getEngineerById: async (id: string): Promise<Engineer | null> => {
    await delay(200);
    return mockEngineers.find(e => e._id === id) || null;
  },

  // ==========================================================================
  // ASSET OPERATIONS
  // ==========================================================================

  /**
   * Get task asset details
   */
  getTaskAsset: async (assetId: string): Promise<TaskAsset | null> => {
    await delay(200);
    return mockAssets[assetId] || null;
  },

  /**
   * Search assets
   */
  searchAssets: async (query: string): Promise<AssetSearchResult[]> => {
    await delay(300);
    
    if (!query) return mockAssetSearchResults;
    
    const queryLower = query.toLowerCase();
    return mockAssetSearchResults.filter(a => 
      a.assetCode.toLowerCase().includes(queryLower) ||
      a.name.toLowerCase().includes(queryLower) ||
      a.locationAddress.toLowerCase().includes(queryLower)
    );
  },

  /**
   * Get all assets for selection
   */
  getAssets: async (): Promise<AssetSearchResult[]> => {
    await delay(300);
    return mockAssetSearchResults;
  },

  // ==========================================================================
  // EXPORT OPERATIONS
  // ==========================================================================

  /**
   * Export tasks to CSV/Excel
   */
  exportTasks: async (filters?: TaskFilters, format: 'csv' | 'excel' = 'csv'): Promise<Blob> => {
    await delay(500);
    
    // In real implementation, this would generate actual file
    const tasks = await taskService.getTasks(filters);
    const content = JSON.stringify(tasks, null, 2);
    
    return new Blob([content], { 
      type: format === 'csv' ? 'text/csv' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
  },

  /**
   * Generate task report PDF
   */
  generateTaskReport: async (taskId: string): Promise<Blob> => {
    await delay(800);
    
    // In real implementation, this would generate actual PDF
    const task = await taskService.getTaskById(taskId);
    const healthReport = await taskService.getHealthReport(taskId);
    
    const reportData = { task, healthReport };
    const content = JSON.stringify(reportData, null, 2);
    
    return new Blob([content], { type: 'application/pdf' });
  }
};