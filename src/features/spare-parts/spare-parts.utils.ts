// features/spare-parts/spare-parts.utils.ts

import dayjs from 'dayjs';
import { SPARE_PART_CATEGORIES, SPARE_PART_UNITS, SparePartCategory } from '@/types/spare-parts.types';

export const getCategoryLabel = (category: string): string => {
  const found = SPARE_PART_CATEGORIES.find(c => c.value === category);
  return found?.label || category;
};

export const getUnitLabel = (unit: string): string => {
  const found = SPARE_PART_UNITS.find(u => u.value === unit);
  return found?.label || unit;
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    electrical: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    mechanical: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    insulation: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    cooling: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
    protection: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    metering: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    structural: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    consumable: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    other: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400',
  };
  return colors[category] || colors.other;
};

export const getStockStatus = (current: number, min: number) => {
  if (current === 0) {
    return {
      label: 'Out of Stock',
      color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      icon: 'alert-triangle',
    };
  }
  if (current <= min) {
    return {
      label: 'Low Stock',
      color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      icon: 'alert-triangle',
    };
  }
  return {
    label: 'In Stock',
    color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    icon: 'package',
  };
};

export const formatCurrency = (amount?: number): string => {
  if (amount === undefined || amount === null) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatCompactCurrency = (amount: number): string => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return `₹${amount.toFixed(0)}`;
};

export const formatDate = (date: string): string => {
  return dayjs(date).format('MMMM D, YYYY');
};

export const formatDateTime = (date: string): string => {
  return dayjs(date).format('MMM D, YYYY h:mm A');
};

export const formatRelativeTime = (date: string): string => {
  return dayjs(date).fromNow();
};