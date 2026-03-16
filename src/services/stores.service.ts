// services/stores.service.ts

import {
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  apiPatch,
  API_ENDPOINTS,
  ApiResponse,
  apiCache,
  PaginationatedData,
  QueryState
} from '@/api';


import { Store, StoreStats, StoreFormValues } from '@/features/store-managment/stores.types';
import { SelectOption } from '@/types/common.types';

import { PaginationData } from '@/types/table.types';

const BASE_URL = '/v1/admin/store';

export const storeService = {
  /**
   * Get all stores with pagination and filters
   */
  async getStores(params: {
    page?: number;
    items_per_page?: number;
    sort?: string;
    order?: 'asc' | 'desc';
  }): Promise<ApiResponse<PaginationatedData<Store>>> {
    const response = await apiGet<PaginationatedData<Store>>(BASE_URL, {
      params,
    });
    return response;
  },

  /**
   * Get store statistics
   */
  async getStoreStats(): Promise<ApiResponse<StoreStats>> {
    const response = await apiGet<StoreStats>(`${BASE_URL}/stats`);
    return response;
  },

  /**
   * Get single store by ID
   */
  async getStoreById(id: string): Promise<ApiResponse<Store>> {
    const response = await apiGet<Store>(`${BASE_URL}/${id}`);
    return response;
  },

  /**
   * Create new store
   */
  async createStore(data: StoreFormValues): Promise<ApiResponse<Store>> {
    const response = await apiPost<Store>(BASE_URL, data);
    return response;
  },

  /**
   * Update store
   */
  async updateStore(id: string, data: Partial<StoreFormValues>): Promise<ApiResponse<Store>> {
    const response = await apiPut<Store>(`${BASE_URL}/${id}`, data);
    return response;
  },

  /**
   * Delete store
   */
  async deleteStore(id: string): Promise<ApiResponse<void>> {
    const response = await apiDelete<void>(`${BASE_URL}/${id}`);
    return response;
  },

  /**
   * Toggle store status
   */
  async toggleStoreStatus(id: string): Promise<ApiResponse<Store>> {
    const response = await apiPatch<Store>(`${BASE_URL}/${id}/toggle-status`);
    return response;
  },

  // ============================================
  // Lookup/Dropdown Data
  // ============================================

  async getManagers(): Promise<ApiResponse<SelectOption[]>> {
    const response = await apiGet<SelectOption[]>(
      `${API_ENDPOINTS.DROPDOWNS.USERS}`
    );
    return response;
  },

  async getZones(): Promise<ApiResponse<SelectOption[]>> {
    const response = await apiGet<SelectOption[]>(
      `${API_ENDPOINTS.DROPDOWNS.ZONES}`
    );
    return response;
  },

  async getCircles(zoneId?: string): Promise<ApiResponse<SelectOption[]>> {
    const response = await apiGet<SelectOption[]>(
      `${API_ENDPOINTS.DROPDOWNS.CIRCLES}`,
      { params: { zone_id: zoneId } }
    );
    return response;
  },

  async getDivisions(circleId?: string): Promise<ApiResponse<SelectOption[]>> {
    const response = await apiGet<SelectOption[]>(
      `${API_ENDPOINTS.DROPDOWNS.DIVISIONS}`,
      { params: { circle_id: circleId } }
    );
    return response;
  },

  async getSubDivisions(divisionId?: string): Promise<ApiResponse<SelectOption[]>> {
    const response = await apiGet<SelectOption[]>(
      `${API_ENDPOINTS.DROPDOWNS.SUB_DIVISIONS}`,
      { params: { division_id: divisionId } }
    );
    return response;
  },

  async getFeeders(subDivisionId?: string): Promise<ApiResponse<SelectOption[]>> {
    const response = await apiGet<SelectOption[]>(
      `${API_ENDPOINTS.DROPDOWNS.FEEDERS}`,
      { params: { division_id: subDivisionId } }
    );
    return response;
  },


  async getAllLookups(): Promise<{
    managers: SelectOption[];
    zones: SelectOption[];
    circles: SelectOption[];
    divisions: SelectOption[];
    subDivisions: SelectOption[];
    feeders: SelectOption[];
  }> {
    const [
      managersRes,
      zonesRes,
      circlesRes,
      divisionsRes,
      subDivisionsRes,
      feedersRes
    ] = await Promise.all([
      storeService.getManagers(),
      storeService.getZones(),
      storeService.getCircles(),
      storeService.getDivisions(),
      storeService.getSubDivisions(),
      storeService.getFeeders()
    ]);

    return {
      managers: managersRes.data ?? [],
      zones: zonesRes.data ?? [],
      circles: circlesRes.data ?? [],
      divisions: divisionsRes.data ?? [],
      subDivisions: subDivisionsRes.data ?? [],
      feeders : feedersRes.data || []
    };
  },
};