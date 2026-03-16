// cypress/support/types.ts

export interface MockUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  roleLabel: string;
  code: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string | null;
  zoneName?: string;
  circleName?: string;
  createdAt: string;
}

export interface MockStaff {
  _id: string;
  name: string;
  employeeCode: string;
  phone: string;
  email?: string;
  role: string;
  zoneId: string;
  zoneName: string;
  circleName?: string;
  onlineStatus: 'online' | 'offline' | 'on_task';
  rating: number;
  points: number;
  tasksDoneLifetime: number;
  tasksDoneThisMonth: number;
  lastSeen?: string;
  joinedAt: string;
}

export interface UserStats {
  total: number;
  active: number;
  inactive: number;
  suspended: number;
}

export interface StaffStats {
  total: number;
  online: number;
  onTask: number;
  offline: number;
}

export interface PaginationInfo {
  page: number;
  items_per_page: number;
  total_records: number;
  total_pages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}