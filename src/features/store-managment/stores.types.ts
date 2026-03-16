// features/stores/stores.types.ts

import { SelectOption } from "@/types/common.types";

// ============================================
// Base Store Entity
// ============================================
export interface Store {
  _id?: string;
  organization_id?: string;
  name: string;
  code?: string;
  contactNumber?: string;
  address?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  manager_id?: string;
  zone_id?: string;
  circle_id?: string;
  division_id?: string;
  sub_division_id?: string;
  feeder_id?: string;
  store_type?: StoreType;
  capacity_units?: number;
  isVirtualStore: boolean;
  status: StoreStatus;
  created_at?: string;
  updated_at?: string;
  // Display names (populated from relations)
  manager_name?: string;
  zone_name?: string;
  circle_name?: string;
  division_name?: string;
  sub_division_name?: string;
  sub_station_name?: string;
}

// ============================================
// Enums & Types
// ============================================
export type StoreType =
  | 'central'
  | 'regional'
  | 'distribution'
  | 'backup'
  | 'temporary';

export type StoreStatus = 'active' | 'inactive';

export type StoreFilterTab = 'all' | 'active' | 'inactive';

// ============================================
// Form Values
// ============================================
export interface StoreFormValues {
  name: string;
  code?: string;
  contactNumber?: string;
  address?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  manager_id?: string;
  zone_id?: string;
  circle_id?: string;
  division_id?: string;
  sub_division_id?: string;
  sub_station_id?: string;
  feeder_id?: string
  store_type?: StoreType;
  capacity_units?: number;
  isVirtualStore: boolean;
  status: StoreStatus;
}

// ============================================
// Stats
// ============================================
export interface StoreStats {
  total: number;
  active: number;
  inactive: number;
  capacity: number;
  virtualStores: number;
}

// ============================================
// Lookup Data
// ============================================
export interface StoreLookupData {
  managers: SelectOption[];
  zones: SelectOption[];
  circles: SelectOption[];
  divisions: SelectOption[];
  subDivisions: SelectOption[];
  feeders: SelectOption[];
  storeTypes: SelectOption[];
}

// ============================================
// Form Hook Return Type
// ============================================
export interface UseStoreFormReturn {
  // Form
  form: {
    register: any;
    handleSubmit: any;
    control: any;
    errors: any;
    reset: () => void;
    resetToValues: (values: Partial<StoreFormValues>) => void;
    setValue: any;
    watch: any;
    getValues: any;
  };

  // Lookup Data
  lookupData: StoreLookupData;

  // Loading States
  isLoadingLookups: boolean;
  lookupErrors: {
    managers: string | null;
    zones: string | null;
    circles: string | null;
    divisions: string | null;
    subDivisions: string | null;
    feeders: string | null;
  };

  // Actions
  refetchLookups: () => void;
}