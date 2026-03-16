// features/staff/staff.types.ts

export type OnlineStatus = 'online' | 'offline' | 'on_task';

export interface Staff {
  _id: string;
  name: string;
  employeeCode: string;
  phone: string;
  email?: string;
  avatar?: string;
  role: string;
  zoneId: string;
  zoneName: string;
  circleId?: string;
  circleName?: string;
  onlineStatus: OnlineStatus;
  rating: number;
  points: number;
  tasksDoneLifetime: number;
  tasksDoneThisMonth: number;
  lastSeen?: string;
  joinedAt: string;
  level?: number;
  rank?: number;
}

export interface StaffStats {
  total: number;
  online: number;
  onTask: number;
  offline: number;
}

export interface StaffOverview {
  tasksThisMonth: number;
  avgCompletionTime: number;
  overdueRate: number;
  incidentReports: number;
}

export interface AssignedArea {
  type: string;
  name: string;
  status: string;
}

export interface StaffTask {
  id: string;
  title: string;
  asset: string;
  type: string;
  status: 'completed' | 'in_progress' | 'failed';
  date: string;
  completionTime?: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'unlocked' | 'locked';
  unlockedAt?: string;
  points?: number;
}

export interface ActivityLog {
  id: string;
  action: string;
  module: string;
  details: string;
  timestamp: string;
}

export interface StaffPerformance {
  staffId: string;
  name: string;
  tasksDone: number;
  avgTime: number;
  overdueRate: number;
  rating: number;
  points: number;
  taskHours: number;
  idleHours: number;
}

export interface Zone {
  id: string;
  name: string;
  code?: string;
}

export interface StaffListFilters {
  page?: number;
  items_per_page?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  zone?: string;
  status?: OnlineStatus | 'all';
}

export type StaffViewMode = 'table' | 'card';

export type PerformancePeriod = 'week' | 'month' | 'quarter';