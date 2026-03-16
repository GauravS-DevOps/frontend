import dayjs from 'dayjs';

export interface Store {
  id: string;
  organization_id?: string;
  name: string;
  code: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  manager_id?: string;
  zone_id?: string;
  circle_id?: string;
  division_id?: string;
  sub_division_id?: string;
  sub_station_id?: string;
  store_type?: string;
  capacity_units?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  // Display names (populated from relations)
  manager_name?: string;
  zone_name?: string;
  circle_name?: string;
  division_name?: string;
  sub_division_name?: string;
  sub_station_name?: string;
}

export interface StoreFormData {
  name: string;
  code: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  manager_id?: string;
  zone_id?: string;
  circle_id?: string;
  division_id?: string;
  sub_division_id?: string;
  sub_station_id?: string;
  store_type?: string;
  capacity_units?: number;
  is_active: boolean;
}

export interface Manager {
  id: string;
  name: string;
}

export interface SubStation {
  id: string;
  name: string;
}

// Store type options
export const STORE_TYPES = [
  { value: 'central', label: 'Central Warehouse' },
  { value: 'regional', label: 'Regional Store' },
  { value: 'distribution', label: 'Distribution Center' },
  { value: 'backup', label: 'Backup Facility' },
  { value: 'temporary', label: 'Temporary Storage' },
];

// Utility functions
export const getStoreTypeLabel = (type?: string): string => {
  const found = STORE_TYPES.find((t) => t.value === type);
  return found?.label || type || 'N/A';
};

export const formatStoreDate = (date: string): string => {
  return dayjs(date).format('MMM DD, YYYY');
};

export const formatStoreDateTime = (date: string): string => {
  return dayjs(date).format('MMM DD, YYYY HH:mm');
};