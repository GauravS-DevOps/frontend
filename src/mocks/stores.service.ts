// mocks/stores.service.ts

import { Store, StoreStats, StoreFormValues } from '@/features/stores/stores.types';
import { PaginationData } from '@/types/table.types';
import { ApiResponse } from '@/types/api.types';

// Mock data
const mockStores: Store[] = [
  {
    _id: '1',
    name: 'Main Warehouse',
    code: 'WH-001',
    location: '123 Industrial Avenue, New York, NY',
    latitude: 40.7128,
    longitude: -74.0060,
    manager_id: '1',
    manager_name: 'John Smith',
    zone_id: '1',
    zone_name: 'Zone East',
    circle_id: '1',
    circle_name: 'Circle Alpha',
    division_id: '1',
    division_name: 'Division 1',
    sub_division_id: '1',
    sub_division_name: 'Sub Division A',
    sub_station_id: '1',
    sub_station_name: 'Sub-Station North',
    store_type: 'central',
    capacity_units: 500,
    is_active: true,
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z',
  },
  {
    _id: '2',
    name: 'East Regional Store',
    code: 'WH-002',
    location: '456 Commerce Road, Boston, MA',
    latitude: 42.3601,
    longitude: -71.0589,
    manager_id: '2',
    manager_name: 'Sarah Johnson',
    zone_id: '2',
    zone_name: 'Zone West',
    circle_id: '2',
    circle_name: 'Circle Beta',
    division_id: '2',
    division_name: 'Division 2',
    sub_division_id: '2',
    sub_division_name: 'Sub Division B',
    sub_station_id: '2',
    sub_station_name: 'Sub-Station South',
    store_type: 'regional',
    capacity_units: 300,
    is_active: true,
    created_at: '2024-02-20T14:45:00Z',
    updated_at: '2024-02-20T14:45:00Z',
  },
  {
    _id: '3',
    name: 'West Distribution Center',
    code: 'WH-003',
    location: '789 Logistics Blvd, Los Angeles, CA',
    latitude: 34.0522,
    longitude: -118.2437,
    manager_id: '3',
    manager_name: 'Michael Chen',
    zone_id: '1',
    zone_name: 'Zone East',
    circle_id: '3',
    circle_name: 'Circle Gamma',
    division_id: '3',
    division_name: 'Division 3',
    sub_division_id: '3',
    sub_division_name: 'Sub Division C',
    sub_station_id: '3',
    sub_station_name: 'Sub-Station East',
    store_type: 'distribution',
    capacity_units: 750,
    is_active: true,
    created_at: '2024-03-10T09:00:00Z',
    updated_at: '2024-03-10T09:00:00Z',
  },
  {
    _id: '4',
    name: 'North Backup Facility',
    code: 'WH-004',
    location: '321 Storage Way, Chicago, IL',
    latitude: 41.8781,
    longitude: -87.6298,
    manager_id: '1',
    manager_name: 'John Smith',
    zone_id: '3',
    zone_name: 'Zone North',
    circle_id: '1',
    circle_name: 'Circle Alpha',
    division_id: '1',
    division_name: 'Division 1',
    sub_division_id: '1',
    sub_division_name: 'Sub Division A',
    sub_station_id: '4',
    sub_station_name: 'Sub-Station West',
    store_type: 'backup',
    capacity_units: 200,
    is_active: false,
    created_at: '2024-01-05T08:15:00Z',
    updated_at: '2024-04-01T11:30:00Z',
  },
  {
    _id: '5',
    name: 'South Temporary Storage',
    code: 'WH-005',
    location: '555 Warehouse Lane, Miami, FL',
    latitude: 25.7617,
    longitude: -80.1918,
    manager_id: '4',
    manager_name: 'Emily Davis',
    zone_id: '2',
    zone_name: 'Zone West',
    circle_id: '2',
    circle_name: 'Circle Beta',
    division_id: '2',
    division_name: 'Division 2',
    sub_division_id: '2',
    sub_division_name: 'Sub Division B',
    sub_station_id: '2',
    sub_station_name: 'Sub-Station South',
    store_type: 'temporary',
    capacity_units: 150,
    is_active: true,
    created_at: '2024-04-15T12:00:00Z',
    updated_at: '2024-04-15T12:00:00Z',
  },
];

let storesData = [...mockStores];

// Helper to simulate API delay
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock service
export const mockStoreService = {
  /**
   * Get all stores with pagination and filters
   */
  async getStores(params: {
    page?: number;
    items_per_page?: number;
    search?: string;
    status?: string;
    sort?: string;
    order?: 'asc' | 'desc';
  }): Promise<ApiResponse<Store[], PaginationData>> {
    await delay();

    let filtered = [...storesData];

    // Filter by search
    if (params.search) {
      const query = params.search.toLowerCase();
      filtered = filtered.filter(
        (store) =>
          store.name.toLowerCase().includes(query) ||
          store.code.toLowerCase().includes(query) ||
          store.location?.toLowerCase().includes(query)
      );
    }

    // Filter by status
    if (params.status && params.status !== 'all') {
      filtered = filtered.filter((store) =>
        params.status === 'active' ? store.is_active : !store.is_active
      );
    }

    // Sort
    if (params.sort) {
      filtered.sort((a, b) => {
        const aValue = (a as any)[params.sort!];
        const bValue = (b as any)[params.sort!];
        
        if (aValue === bValue) return 0;
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;
        
        const comparison = aValue < bValue ? -1 : 1;
        return params.order === 'asc' ? comparison : -comparison;
      });
    }

    // Pagination
    const page = params.page || 1;
    const itemsPerPage = params.items_per_page || 10;
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedData = filtered.slice(start, end);

    const pagination: PaginationData = {
      page,
      items_per_page: itemsPerPage,
      total_records: filtered.length,
      total_pages: Math.ceil(filtered.length / itemsPerPage),
    };

    return {
      success: true,
      data: paginatedData,
      message: 'Stores retrieved successfully',
      pagination,
    };
  },

  /**
   * Get store statistics
   */
  async getStoreStats(): Promise<ApiResponse<StoreStats>> {
    await delay(300);

    const stats: StoreStats = {
      total: storesData.length,
      active: storesData.filter((s) => s.is_active).length,
      inactive: storesData.filter((s) => !s.is_active).length,
      capacity: storesData.reduce((acc, s) => acc + (s.capacity_units || 0), 0),
    };

    return {
      success: true,
      data: stats,
      message: 'Store statistics retrieved successfully',
    };
  },

  /**
   * Get single store by ID
   */
  async getStoreById(id: string): Promise<ApiResponse<Store>> {
    await delay();

    const store = storesData.find((s) => s._id === id);
    if (!store) {
      throw new Error('Store not found');
    }

    return {
      success: true,
      data: store,
      message: 'Store retrieved successfully',
    };
  },

  /**
   * Create new store
   */
  async createStore(data: StoreFormValues): Promise<ApiResponse<Store>> {
    await delay();

    const newStore: Store = {
      _id: crypto.randomUUID(),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    storesData = [newStore, ...storesData];

    return {
      success: true,
      data: newStore,
      message: 'Store created successfully',
    };
  },

  /**
   * Update store
   */
  async updateStore(id: string, data: Partial<StoreFormValues>): Promise<ApiResponse<Store>> {
    await delay();

    const index = storesData.findIndex((s) => s._id === id);
    if (index === -1) {
      throw new Error('Store not found');
    }

    const updatedStore: Store = {
      ...storesData[index],
      ...data,
      updated_at: new Date().toISOString(),
    };

    storesData[index] = updatedStore;

    return {
      success: true,
      data: updatedStore,
      message: 'Store updated successfully',
    };
  },

  /**
   * Delete store
   */
  async deleteStore(id: string): Promise<ApiResponse<void>> {
    await delay();

    const index = storesData.findIndex((s) => s._id === id);
    if (index === -1) {
      throw new Error('Store not found');
    }

    storesData = storesData.filter((s) => s._id !== id);

    return {
      success: true,
      data: undefined,
      message: 'Store deleted successfully',
    };
  },

  /**
   * Toggle store status
   */
  async toggleStoreStatus(id: string): Promise<ApiResponse<Store>> {
    await delay();

    const index = storesData.findIndex((s) => s._id === id);
    if (index === -1) {
      throw new Error('Store not found');
    }

    storesData[index] = {
      ...storesData[index],
      is_active: !storesData[index].is_active,
      updated_at: new Date().toISOString(),
    };

    return {
      success: true,
      data: storesData[index],
      message: 'Store status updated successfully',
    };
  },
};