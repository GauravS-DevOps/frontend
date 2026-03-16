// services/spare-parts.service.ts

import { apiGet, apiPost, apiPut, apiDelete, API_ENDPOINTS, ApiResponse, apiCache } from '@/api';
import { SparePart, SparePartFormData } from '@/types/spare-parts.types';

export interface PaginatedSpareParts {
  spare_parts: SparePart[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Spare Parts Service - Manages spare parts inventory
 */
export const sparePartsService = {
  /**
   * Get list of spare parts with pagination and filters
   */
  async getSpareParts(
    page = 1,
    limit = 10,
    filters?: {
      search?: string;
      category?: string;
      stock_filter?: string;
    }
  ): Promise<ApiResponse<PaginatedSpareParts>> {
    return apiGet<PaginatedSpareParts>(API_ENDPOINTS.SPARE_PARTS.LIST, {
      params: { page, limit, ...filters },
      enableCache: true,
      cacheTTL: 30000,
      retryCount: 2,
    });
  },

  /**
   * Get single spare part by ID
   */
  async getSparePartById(id: string): Promise<ApiResponse<SparePart>> {
    return apiGet<SparePart>(API_ENDPOINTS.SPARE_PARTS.GET(id), {
      enableCache: true,
      cacheTTL: 60000,
    });
  },

  /**
   * Create new spare part
   */
  async createSparePart(data: SparePartFormData): Promise<ApiResponse<SparePart>> {
    const response = await apiPost<SparePart, SparePartFormData>(
      API_ENDPOINTS.SPARE_PARTS.CREATE,
      data
    );

    apiCache.invalidateByPattern(/\/spare-parts$/);
    return response;
  },

  /**
   * Update spare part
   */
  async updateSparePart(id: string, data: SparePartFormData): Promise<ApiResponse<SparePart>> {
    const response = await apiPut<SparePart, SparePartFormData>(
      API_ENDPOINTS.SPARE_PARTS.UPDATE(id),
      data
    );

    apiCache.invalidateByPattern(new RegExp(`/spare-parts/${id}`));
    apiCache.invalidateByPattern(/\/spare-parts$/);
    return response;
  },

  /**
   * Delete spare part
   */
  async deleteSparePart(id: string): Promise<ApiResponse<null>> {
    const response = await apiDelete<null>(API_ENDPOINTS.SPARE_PARTS.DELETE(id));

    apiCache.invalidateByPattern(new RegExp(`/spare-parts/${id}`));
    apiCache.invalidateByPattern(/\/spare-parts$/);
    return response;
  },

  /**
   * Get spare part statistics
   */
  async getSparePartStats(): Promise<ApiResponse<any>> {
    return apiGet(API_ENDPOINTS.SPARE_PARTS.STATS, {
      enableCache: true,
      cacheTTL: 60000,
    });
  },

  /**
   * Get stock movement history
   */
  async getStockHistory(partId: string): Promise<ApiResponse<any>> {
    return apiGet(API_ENDPOINTS.SPARE_PARTS.STOCK_HISTORY(partId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },
};