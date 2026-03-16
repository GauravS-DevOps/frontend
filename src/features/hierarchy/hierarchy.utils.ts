import dayjs from 'dayjs';

/**
 * Format date for display
 */
export const formatDate = (date: Date | string | null): string => {
  if (!date) return '-';
  return dayjs(date).format('MMM DD, YYYY');
};

/**
 * Format datetime for display
 */
export const formatDateTime = (date: Date | string | null): string => {
  if (!date) return '-';
  return dayjs(date).format('MMM DD, YYYY HH:mm');
};

/**
 * Get status color classes
 */
export const getStatusColor = (isActive: boolean): string => {
  return isActive
    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
};

/**
 * Get health color classes based on percentage
 */
export const getHealthColor = (health: number | null): string => {
  if (health === null) return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
  if (health >= 80) return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
  if (health >= 50) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
  return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
};

/**
 * Get health status label
 */
export const getHealthStatus = (health: number | null): string => {
  if (health === null) return 'Unknown';
  if (health >= 80) return 'Healthy';
  if (health >= 50) return 'Warning';
  return 'Critical';
};

/**
 * Check if warranty is expired
 */
export const isWarrantyExpired = (warrantyExpiry: Date | string | null): boolean => {
  if (!warrantyExpiry) return true;
  return dayjs(warrantyExpiry).isBefore(dayjs());
};

/**
 * Get warranty status
 */
export const getWarrantyStatus = (warrantyExpiry: Date | string | null): { label: string; color: string } => {
  if (!warrantyExpiry) {
    return { label: 'No Warranty', color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400' };
  }
  
  const expiry = dayjs(warrantyExpiry);
  const now = dayjs();
  
  if (expiry.isBefore(now)) {
    return { label: 'Expired', color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' };
  }
  
  const daysUntilExpiry = expiry.diff(now, 'day');
  
  if (daysUntilExpiry <= 30) {
    return { label: 'Expiring Soon', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' };
  }
  
  return { label: 'Active', color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' };
};