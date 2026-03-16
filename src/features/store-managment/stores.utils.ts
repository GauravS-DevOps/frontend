// features/stores/stores.utils.ts

import { Store } from './stores.types';

/**
 * Sanitize store data from API
 */
export function sanitizeStore(store: any): Store {
  return {
    _id: store._id || store.id,
    organization_id: store.organization_id,
    name: store.name || '',
    code: store.code || '',
    location: store.location,
    latitude: store.latitude ? Number(store.latitude) : undefined,
    longitude: store.longitude ? Number(store.longitude) : undefined,
    manager_id: store.manager_id,
    zone_id: store.zone_id,
    circle_id: store.circle_id,
    division_id: store.division_id,
    sub_division_id: store.sub_division_id,
    feeder_id: store.feeder_id,
    store_type: store.store_type,
    capacity_units: store.capacity_units ? Number(store.capacity_units) : undefined,
    created_at: store.created_at || new Date().toISOString(),
    updated_at: store.updated_at || new Date().toISOString(),
    manager_name: store.manager_name,
    zone_name: store.zone_name,
    circle_name: store.circle_name,
    division_name: store.division_name,
    sub_division_name: store.sub_division_name,
    sub_station_name: store.sub_station_name,
    isVirtualStore: store.isVirtualStore,
    status: store.status,
    address: store.address,
    contactNumber: store.contactNumber
  };
}

/**
 * Sanitize array of stores
 */
export function sanitizeStores(stores: any[]): Store[] {
  console.log({ stores });

  if (!Array.isArray(stores)) return [];
  return stores.map(sanitizeStore);
}

/**
 * Format store type for display
 */
export function formatStoreType(type?: string): string {
  if (!type) return '-';
  return type
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Get status color class
 */
export function getStatusColor(isActive: boolean): string {
  return isActive
    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
}

/**
 * Validate coordinates
 */
export function validateCoordinates(lat?: number, lng?: number): boolean {
  if (!lat || !lng) return false;
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}