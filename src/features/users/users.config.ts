// features/users/users.config.ts

import { RoleOption, UserStats } from './users.types';

export const ROLE_OPTIONS: RoleOption[] = [
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'procurement_admin', label: 'Procurement Admin' },
  { value: 'finance_admin', label: 'Finance Admin' },
  { value: 'qa_inspector', label: 'QA Inspector' },
  { value: 'store_manager', label: 'Store Manager' },
  { value: 'field_engineer', label: 'Field Engineer' },
  { value: 'circle_officer', label: 'Circle Officer' },
  { value: 'circle_head', label: 'Circle Head' },
  { value: 'eda_lab_tech', label: 'EDA Lab Technician' },
  { value: 'vendor_admin', label: 'Vendor Admin' },
  { value: 'audit_officer', label: 'Audit Officer' },
];

export const DEFAULT_USER_STATS: UserStats = {
  total: 0,
  active: 0,
  inactive: 0,
  suspended: 0,
};

export const USERS_ERROR_MESSAGES = {
  FETCH_USERS_FAILED: 'Failed to load users. Please try again.',
  FETCH_STATS_FAILED: 'Failed to load statistics.',
  CREATE_USER_FAILED: 'Failed to create user. Please check the details and try again.',
  UPDATE_USER_FAILED: 'Failed to update user. Please try again.',
  DELETE_USER_FAILED: 'Failed to delete user. Please try again.',
  RESET_PASSWORD_FAILED: 'Failed to send password reset email.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
};

export const USER_TABLE_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
};