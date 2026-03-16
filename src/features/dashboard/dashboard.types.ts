// features/dashboard/dashboard.types.ts

export type TrendDirection = 'up' | 'down';

export type StatIconType = 'Users' | 'ClipboardList' | 'CheckCircle' | 'Clock' | 'AlertTriangle' | 'Activity';

export type ActivityStatus = 'completed' | 'in-progress' | 'issue' | 'check-in';

export type StaffActivityType = 'Active' | 'On Break' | 'Offline';

export type DashboardPeriod = 'week' | 'month' | 'quarter';

export interface DashboardStat {
  id: string;
  title: string;
  value: string | number;
  change: string;
  changeValue?: number;
  trend: TrendDirection;
  icon: StatIconType;
  color: string;
  bgColor: string;
  description?: string;
}

export interface TaskCompletionDataPoint {
  name: string;
  date: string;
  completed: number;
  assigned: number;
  completionRate?: number;
}

export interface StaffActivityData {
  name: StaffActivityType;
  value: number;
  color: string;
  percentage?: number;
}

export interface RecentActivityItem {
  id: string;
  staffId: string;
  staffName: string;
  staffAvatar?: string;
  action: string;
  task: string;
  taskId?: string;
  location: string;
  time: string;
  timestamp: string;
  status: ActivityStatus;
}

export interface TopPerformer {
  id: string;
  name: string;
  avatar?: string;
  tasksCompleted: number;
  rating: number;
  rank: number;
  department?: string;
  zone?: string;
}

export interface DashboardStats {
  totalStaff: DashboardStat;
  totalTasks: DashboardStat;
  completionRate: DashboardStat;
  pendingTasks: DashboardStat;
}

export interface DashboardSummary {
  stats: DashboardStat[];
  taskCompletion: TaskCompletionDataPoint[];
  staffActivity: StaffActivityData[];
  recentActivities: RecentActivityItem[];
  topPerformers: TopPerformer[];
  lastUpdated: string;
}

export interface DashboardFilters {
  period: DashboardPeriod;
  zone?: string;
}