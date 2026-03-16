export const dashboardKPI = {
  activeStaff: {
    value: 42,
    total: 85,
    percentage: 49,
    change: 0,
    changeLabel: 'vs yesterday'
  },
  tasksToday: {
    value: 28,
    change: 12,
    changeLabel: 'vs yesterday'
  },
  pendingTasks: {
    value: 15,
    change: -3,
    changeLabel: 'from yesterday'
  },
  overdueTasks: {
    value: 7,
    change: 2,
    changeLabel: 'from yesterday',
    isWarning: true
  },
  totalAssets: {
    value: 2340,
    installed: 1650
  },
  assetHealthAvg: {
    value: 78,
    critical: 45
  },
  openIndents: {
    value: 12,
    urgent: 5
  },
  incidents: {
    value: 3,
    highSeverity: 1,
    isCritical: true
  }
};

export interface TaskTrendItem {
  day: string;
  assigned: number;
  completed: number;
}

export const taskTrend: TaskTrendItem[] = [
  { day: 'Mon', assigned: 25, completed: 22 },
  { day: 'Tue', assigned: 30, completed: 28 },
  { day: 'Wed', assigned: 28, completed: 26 },
  { day: 'Thu', assigned: 32, completed: 30 },
  { day: 'Fri', assigned: 35, completed: 32 },
  { day: 'Sat', assigned: 20, completed: 18 },
  { day: 'Sun', assigned: 15, completed: 14 },
];

export interface TaskDistributionItem {
  name: string;
  value: number;
  percentage: string;
  color: string;
}

export const taskDistribution: TaskDistributionItem[] = [
  { name: 'Inspection', value: 45, percentage: '45%', color: '#3B82F6' },
  { name: 'Maintenance', value: 30, percentage: '30%', color: '#10B981' },
  { name: 'Installation', value: 15, percentage: '15%', color: '#F59E0B' },
  { name: 'Emergency', value: 10, percentage: '10%', color: '#EF4444' },
];

export interface AssetHealthItem {
  name: string;
  value: number;
  percentage: string;
  color: string;
}

export const assetHealthDistribution: AssetHealthItem[] = [
  { name: 'Healthy (>80%)', value: 1420, percentage: '60.7%', color: '#10B981' },
  { name: 'Warning (50-80%)', value: 520, percentage: '22.2%', color: '#F59E0B' },
  { name: 'Critical (<50%)', value: 400, percentage: '17.1%', color: '#EF4444' },
];

export interface TopPerformer {
  rank: number;
  id: string;
  name: string;
  employeeCode: string;
  avatar: string;
  tasksCompleted: number;
  rating: number;
  points: number;
}

export const topPerformers: TopPerformer[] = [
  { rank: 1, id: 'user_001', name: 'Amit Kumar', employeeCode: 'FE-0045', avatar: '', tasksCompleted: 28, rating: 4.8, points: 2850 },
  { rank: 2, id: 'user_002', name: 'Ravi Sharma', employeeCode: 'FE-0046', avatar: '', tasksCompleted: 22, rating: 4.2, points: 2100 },
  { rank: 3, id: 'user_003', name: 'Suresh Patel', employeeCode: 'FE-0047', avatar: '', tasksCompleted: 18, rating: 4.5, points: 1950 },
  { rank: 4, id: 'user_004', name: 'Priya Singh', employeeCode: 'FE-0048', avatar: '', tasksCompleted: 16, rating: 4.3, points: 1800 },
  { rank: 5, id: 'user_005', name: 'Vijay Verma', employeeCode: 'FE-0049', avatar: '', tasksCompleted: 15, rating: 4.1, points: 1650 },
];

export interface ActivityItem {
  id: string;
  type: string;
  icon: string;
  time: string;
  message: string;
  timestamp: string;
  userId?: string;
  taskId?: string;
  incidentId?: string;
  assetId?: string;
  indentId?: string;
  warehouseId?: string;
  severity?: string;
}

export const activityFeed: ActivityItem[] = [
  {
    id: 'act_001',
    type: 'task_completed',
    icon: '🟢',
    time: '10:45 AM',
    message: 'Amit Kumar completed Task #TSK-890 (DT-001)',
    timestamp: '2025-01-13T10:45:00Z',
    userId: 'user_001',
    taskId: 'task_001'
  },
  {
    id: 'act_002',
    type: 'task_started',
    icon: '🟡',
    time: '10:30 AM',
    message: 'Ravi started maintenance on DT-045',
    timestamp: '2025-01-13T10:30:00Z',
    userId: 'user_002',
    taskId: 'task_002'
  },
  {
    id: 'act_003',
    type: 'incident',
    icon: '🔴',
    time: '10:15 AM',
    message: 'INCIDENT reported at DT-102 (Fire) by Suresh',
    timestamp: '2025-01-13T10:15:00Z',
    userId: 'user_003',
    incidentId: 'incident_001',
    severity: 'high'
  },
  {
    id: 'act_004',
    type: 'asset_registered',
    icon: '🟢',
    time: '09:50 AM',
    message: 'New asset DT-2341 registered by Store Manager',
    timestamp: '2025-01-13T09:50:00Z',
    userId: 'admin_001',
    assetId: 'asset_2341'
  },
  {
    id: 'act_005',
    type: 'indent_created',
    icon: '🔵',
    time: '09:30 AM',
    message: 'Indent #IND-013 created by Noida Circle Office',
    timestamp: '2025-01-13T09:30:00Z',
    userId: 'user_010',
    indentId: 'indent_013'
  },
  {
    id: 'act_006',
    type: 'task_completed',
    icon: '🟢',
    time: '09:15 AM',
    message: 'Priya Singh completed Task #TSK-889 (DT-050)',
    timestamp: '2025-01-13T09:15:00Z',
    userId: 'user_004',
    taskId: 'task_003'
  },
  {
    id: 'act_007',
    type: 'maintenance',
    icon: '🔧',
    time: '09:00 AM',
    message: 'Scheduled maintenance started for DT-200',
    timestamp: '2025-01-13T09:00:00Z',
    assetId: 'asset_200'
  },
  {
    id: 'act_008',
    type: 'stock_low',
    icon: '⚠️',
    time: '08:45 AM',
    message: 'Low stock alert: Silica Gel (10 kg remaining)',
    timestamp: '2025-01-13T08:45:00Z',
    warehouseId: 'wh_001'
  },
  {
    id: 'act_009',
    type: 'task_assigned',
    icon: '📋',
    time: '08:30 AM',
    message: '5 new tasks assigned for today',
    timestamp: '2025-01-13T08:30:00Z'
  },
  {
    id: 'act_010',
    type: 'system',
    icon: '🔔',
    time: '08:00 AM',
    message: 'Daily shift started - 42 staff checked in',
    timestamp: '2025-01-13T08:00:00Z'
  },
];
