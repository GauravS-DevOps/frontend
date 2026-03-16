import dayjs from 'dayjs';

/**
 * Get status color classes
 */
export const getStatusColor = (isActive: boolean): string => {
  return isActive
    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
};

/**
 * Get store type color classes
 */
export const getStoreTypeColor = (type: string): string => {
  const colors: Record<string, string> = {
    central: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    regional: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    distribution: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    backup: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    temporary: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  };
  return colors[type?.toLowerCase()] || colors.default;
};

/**
 * Format text (snake_case to Title Case)
 */
export const formatText = (text: string): string => {
  if (!text) return '-';
  return text
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Format date for display
 */
export const formatDate = (date: string): string => {
  return dayjs(date).format('MMM DD, YYYY');
};

/**
 * Format datetime for display
 */
export const formatDateTime = (date: string): string => {
  return dayjs(date).format('MMM DD, YYYY HH:mm');
};