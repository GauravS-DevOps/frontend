import { CapacityDistribution, DashboardStatsResponse, HealthDistributionRange, TransformerStatsResponse } from '@/types/transformers.types';
import dayjs from 'dayjs';

/**
 * Get health color based on score
 */
export const getHealthColor = (health: number | null): string => {
  if (health === null) return 'text-gray-600 dark:text-gray-400';
  if (health >= 80) return 'text-green-600 dark:text-green-400';
  if (health >= 60) return 'text-yellow-600 dark:text-yellow-400';
  if (health >= 40) return 'text-orange-600 dark:text-orange-400';
  return 'text-red-600 dark:text-red-400';
};

/**
 * Get health background color
 */
export const getHealthBgColor = (health: number): string => {
  if (health >= 80) return 'bg-green-500';
  if (health >= 60) return 'bg-yellow-500';
  if (health >= 40) return 'bg-orange-500';
  return 'bg-red-500';
};

/**
 * Get status badge color
 */
export const getStatusBadge = (status: string): string => {
  const statusColors: Record<string, string> = {
    operational: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    maintenance: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    failed: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    decommissioned: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    in_warehouse: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  };
  return statusColors[status] || statusColors.operational;
};

/**
 * Format currency to INR
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format date using dayjs
 */
export const formatDate = (dateStr: string): string => {
  return dayjs(dateStr).format('DD MMM YYYY');
};

/**
 * Format date with time
 */
export const formatDateTime = (dateStr: string): string => {
  return dayjs(dateStr).format('DD MMM YYYY HH:mm');
};

/**
 * Check if date is in future
 */
export const isFutureDate = (dateStr: string): boolean => {
  return dayjs(dateStr).isAfter(dayjs());
};

/**
 * Check if warranty is active
 */
export const isWarrantyActive = (warrantyExpiry: string): boolean => {
  return dayjs(warrantyExpiry).isAfter(dayjs());
};

/**
 * Calculate days remaining
 */
export const daysRemaining = (dateStr: string): number => {
  return dayjs(dateStr).diff(dayjs(), 'day');
};

/**
 * Calculate age in years
 */
export const calculateAge = (installationDate: string): number => {
  return dayjs().diff(dayjs(installationDate), 'year');
};


