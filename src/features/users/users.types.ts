// features/users/users.types.ts

export type UserRole =
  | 'super_admin'
  | 'procurement_admin'
  | 'finance_admin'
  | 'qa_inspector'
  | 'store_manager'
  | 'field_engineer'
  | 'circle_officer'
  | 'circle_head'
  | 'eda_lab_tech'
  | 'vendor_admin'
  | 'audit_officer';

export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  roleLabel: string;
  code: string;
  status: UserStatus;
  lastLogin: string | null;
  zoneName?: string;
  circleName?: string;
  createdAt: string;
  updatedAt?: string;
  avatar?: string;
}

export interface UserStats {
  total: number;
  active: number;
  inactive: number;
  suspended: number;
}

export interface RoleOption {
  value: UserRole;
  label: string;
}

export interface UserCreateFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  zoneName?: string;
  circleName?: string;
}

export interface UserUpdateFormData {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  role?: UserRole;
  status?: UserStatus;
  zoneName?: string;
  circleName?: string;
}

export interface UserListFilters {
  page?: number;
  items_per_page?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  role?: UserRole | 'all';
  status?: UserStatus | 'all';
}

export type UserFilterTab = UserStatus | 'all';