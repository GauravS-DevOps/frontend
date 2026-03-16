// features/users/users.utils.ts

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { User, UserRole, UserStatus } from './users.types';

dayjs.extend(relativeTime);

/**
 * Get role badge color classes
 */
export const getRoleBadgeColor = (role: UserRole): string => {
  const colors: Record<UserRole, string> = {
    super_admin: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    procurement_admin: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    finance_admin: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    qa_inspector: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
    store_manager: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    field_engineer: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    circle_officer: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
    circle_head: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
    eda_lab_tech: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400',
    vendor_admin: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    audit_officer: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400',
  };
  return colors[role] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
};

/**
 * Get status badge configuration
 */
export const getStatusBadge = (
  status: UserStatus
): { text: string; className: string; icon: string } => {
  const badges: Record<
    UserStatus,
    { text: string; className: string; icon: string }
  > = {
    active: {
      text: 'Active',
      className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      icon: '✅',
    },
    inactive: {
      text: 'Inactive',
      className: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      icon: '⏸️',
    },
    suspended: {
      text: 'Suspended',
      className: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      icon: '🚫',
    },
  };
  return badges[status];
};

/**
 * Format last login time using dayjs
 */
export const formatLastLogin = (lastLogin: string | null): string => {
  if (!lastLogin) return 'Never';
  return dayjs(lastLogin).fromNow();
};

/**
 * Format date using dayjs
 */
export const formatDate = (date: string, format: string = 'MMM DD, YYYY'): string => {
  return dayjs(date).format(format);
};

/**
 * Get user initials for avatar
 */
export const getUserInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Sanitize users data (add any transformations needed)
 */
export const sanitizeUsers = (users: User[]): User[] => {
  return users.map((user) => ({
    ...user,
    lastLogin: user.lastLogin ? formatLastLogin(user.lastLogin) : 'Never',
  }));
};

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone format (Indian)
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
};

/**
 * Validate password strength
 */
export const validatePassword = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  if (!/[!@#$%^&*]/.test(password)) {
    errors.push('Password must contain at least one special character (!@#$%^&*)');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};