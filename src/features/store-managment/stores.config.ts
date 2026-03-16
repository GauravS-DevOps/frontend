// features/stores/stores.config.ts

import { SelectOption } from '@/types/common.types';
import { StoreStats, StoreFormValues } from './stores.types';

// ============================================
// Default Stats
// ============================================
export const DEFAULT_STORE_STATS: StoreStats = {
  total: 0,
  active: 0,
  inactive: 0,
  capacity: 0,
  virtualStores: 0,
};

// ============================================
// Initial Form Values
// ============================================
export const STORE_FORM_INITIAL_VALUES: StoreFormValues = {
  name: '',
  code: '',
  contactNumber: '',
  address: '',
  location: '',
  latitude: undefined,
  longitude: undefined,
  manager_id: undefined,
  zone_id: undefined,
  circle_id: undefined,
  division_id: undefined,
  sub_division_id: undefined,
  sub_station_id: undefined,
  store_type: undefined,
  capacity_units: undefined,
  isVirtualStore: false,
  status: 'active',
};

// ============================================
// Default Lookup Data
// ============================================
export const DEFAULT_LOOKUP_DATA = {
  managers: [] as SelectOption[],
  zones: [] as SelectOption[],
  circles: [] as SelectOption[],
  divisions: [] as SelectOption[],
  subDivisions: [] as SelectOption[],
  feeders: [] as SelectOption[],
  storeTypes: [
    { value: 'Mainstore', label: 'Mainstore' },
    { value: 'Substore', label: 'Substore' },
    { value: 'Virtualstore', label: 'Virtualstore' },
  ] as SelectOption[],
};

// ============================================
// Error Messages
// ============================================
export const STORES_ERROR_MESSAGES = {
  default: 'Failed to load stores',
  network: 'Network error. Please check your connection.',
  notFound: 'Store not found',
  unauthorized: 'You are not authorized to perform this action',
  validation: 'Invalid store data',
  lookupFailed: 'Failed to load dropdown options',
};

// ============================================
// Store Type Colors
// ============================================
export const STORE_TYPE_COLORS: Record<string, string> = {
  central: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  regional: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  distribution: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  backup: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  temporary: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
};

// ============================================
// Status Options
// ============================================
export const STATUS_OPTIONS: SelectOption[] = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];