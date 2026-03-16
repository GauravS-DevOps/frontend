// services/transformers.service.ts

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
import { AssetTask, AssetTaskStats } from '@/features/assetTasks/assetTasks.types';
import { Discom, Feeder } from '@/types/hierarchy.types';
import { Store } from '@/types/store.types';
import {
  Transformer,
  TransformerFormData,
  TransformerStatus,
  TransformerIndent,
  SparePartUsage,
  FailureReport,
  EnergyReading,
  MaintenanceRecord,
  ScrapAnalysis,
  TransformerAnalytics,
  TransformerInsight,
  DashboardStatsResponse,
} from '@/types/transformers.types';

// ============================================
// Response Types
// ============================================
export interface TransformerDetailsResponse {
  transformer: Transformer;
  indents: TransformerIndent[];
  sparePartUsages: SparePartUsage[];
  failureReports: FailureReport[];
  energyReadings: EnergyReading[];
  maintenanceRecords: MaintenanceRecord[];
  scrapAnalysis: ScrapAnalysis;
  analytics: TransformerAnalytics;
  insights: TransformerInsight[];
}

export interface TransformerStatsResponse {
  total: number;
  operational: number;
  maintenance: number;
  faulty: number;
  decommissioned: number;
  inWarehouse: number;
  inField: number;
  healthyCount: number;
  warningCount: number;
  criticalCount: number;
  averageHealth: number;
}

export interface BulkOperationResult {
  success: number;
  failed: number;
  errors: Array<{ row: number; message: string }>;
}

// ============================================
// Transformer Service
// ============================================
export const transformerService = {
  // ============================================
  // GET - List & Pagination
  // ============================================

  /**
   * Get list of transformers with pagination and filters
   */
  async getTransformers(filters?: QueryState): Promise<ApiResponse<PaginationatedData<Transformer>>> {
    return apiGet<PaginationatedData<Transformer>>(API_ENDPOINTS.TRANSFORMERS.LIST, {
      params: { ...filters },
      enableCache: true,
      cacheTTL: 30000, // 30 seconds
      retryCount: 2,
    });
  },

  /**
   * Get single transformer by ID
   */
  async getTransformerById(id: string): Promise<ApiResponse<Transformer>> {
    return apiGet<Transformer>(API_ENDPOINTS.TRANSFORMERS.GET(id), {
      enableCache: true,
      cacheTTL: 60000, // 1 minute
    });
  },

  /**
   * Get transformer details (full data with related entities)
   */
  async getTransformerDetails(id: string): Promise<ApiResponse<TransformerDetailsResponse>> {
    return apiGet<TransformerDetailsResponse>(API_ENDPOINTS.TRANSFORMERS.DETAILS(id), {
      enableCache: true,
      cacheTTL: 60000,
    });
  },

  // ============================================
  // GET - Stats & Analytics
  // ============================================

  /**
   * Get transformer statistics
   */
  async getTransformerStats(): Promise<ApiResponse<DashboardStatsResponse>> {
    return apiGet<DashboardStatsResponse>(API_ENDPOINTS.TRANSFORMERS.STATS, {
      enableCache: true,
      cacheTTL: 60000, // 1 minute
      retryCount: 2,
    });
  },

  /**
   * Get transformer analytics data
   */
  async getTransformerAnalytics(id: string): Promise<ApiResponse<TransformerAnalytics>> {
    return apiGet<TransformerAnalytics>(API_ENDPOINTS.TRANSFORMERS.ANALYTICS(id), {
      enableCache: true,
      cacheTTL: 120000, // 2 minutes
    });
  },

  /**
   * Get transformer insights
   */
  async getTransformerInsights(id: string): Promise<ApiResponse<TransformerInsight[]>> {
    return apiGet<TransformerInsight[]>(API_ENDPOINTS.TRANSFORMERS.INSIGHTS(id), {
      enableCache: true,
      cacheTTL: 120000,
    });
  },

  // ============================================
  // CRUD Operations
  // ============================================

  /**
   * Create new transformer
   */
  async createTransformer(data: TransformerFormData): Promise<ApiResponse<Transformer>> {
    const response = await apiPost<Transformer, TransformerFormData>(
      API_ENDPOINTS.TRANSFORMERS.CREATE,
      data
    );

    // Invalidate list cache
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  /**
   * Update transformer
   */
  async updateTransformer(id: string, data: Partial<TransformerFormData>): Promise<ApiResponse<Transformer>> {
    const response = await apiPut<Transformer, Partial<TransformerFormData>>(
      API_ENDPOINTS.TRANSFORMERS.UPDATE(id),
      data
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  /**
   * Update transformer status
   */
  async updateTransformerStatus(
    id: string,
    status: TransformerStatus
  ): Promise<ApiResponse<Transformer>> {
    const response = await apiPatch<Transformer, { status: TransformerStatus }>(
      API_ENDPOINTS.TRANSFORMERS.UPDATE_STATUS(id),
      { status }
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  /**
   * Delete transformer
   */
  async deleteTransformer(id: string): Promise<ApiResponse<null>> {
    const response = await apiDelete<null>(API_ENDPOINTS.TRANSFORMERS.DELETE(id));

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  // ============================================
  // Assignment Operations
  // ============================================

  /**
   * Assign transformer to warehouse
   */
  async assignToWarehouse(id: string, warehouseId: string): Promise<ApiResponse<Transformer>> {
    const response = await apiPut<Transformer, { warehouseId: string }>(
      API_ENDPOINTS.TRANSFORMERS.ASSIGN_WAREHOUSE(id),
      { warehouseId }
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  /**
   * Assign transformer to feeder
   */
  async assignToFeeder(id: string, feederId: string): Promise<ApiResponse<Transformer>> {
    const response = await apiPut<Transformer, { feederId: string }>(
      API_ENDPOINTS.TRANSFORMERS.ASSIGN_FEEDER(id),
      { feederId }
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);

    return response;
  },

  /**
   * Unassign transformer (move to warehouse)
   */
  async unassignTransformer(id: string): Promise<ApiResponse<Transformer>> {
    const response = await apiPut<Transformer, null>(
      API_ENDPOINTS.TRANSFORMERS.UNASSIGN(id),
      null
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  // ============================================
  // Related Data - Feeders
  // ============================================

  /**
   * Get all feeders
   */
  async getFeeders(filters?: QueryState): Promise<ApiResponse<PaginationatedData<Feeder>>> {
    return apiGet<PaginationatedData<Feeder>>(API_ENDPOINTS.FEEDERS.LIST, {
      params: { ...filters },
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  /**
   * Get all feeders (simple list without pagination)
   */
  async getAllFeeders(): Promise<ApiResponse<Feeder[]>> {
    return apiGet<Feeder[]>(API_ENDPOINTS.FEEDERS.ALL, {
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  /**
   * Get feeder by ID
   */
  async getFeederById(id: string): Promise<ApiResponse<Feeder>> {
    return apiGet<Feeder>(API_ENDPOINTS.FEEDERS.GET(id), {
      enableCache: true,
      cacheTTL: 300000,
    });
  },

  // ============================================
  // Related Data - Discoms
  // ============================================

  /**
   * Get all discoms
   */
  async getDiscoms(filters?: QueryState): Promise<ApiResponse<PaginationatedData<Discom>>> {
    return apiGet<PaginationatedData<Discom>>(API_ENDPOINTS.DISCOMS.LIST, {
      params: { ...filters },
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  /**
   * Get all discoms (simple list without pagination)
   */
  async getAllDiscoms(): Promise<ApiResponse<Discom[]>> {
    return apiGet<Discom[]>(API_ENDPOINTS.DISCOMS.ALL, {
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  /**
   * Get discom by ID
   */
  async getDiscomById(id: string): Promise<ApiResponse<Discom>> {
    return apiGet<Discom>(API_ENDPOINTS.DISCOMS.GET(id), {
      enableCache: true,
      cacheTTL: 300000,
    });
  },

  // ============================================
  // Related Data - Warehouses/Stores
  // ============================================

  /**
   * Get all warehouses
   */
  async getWarehouses(filters?: QueryState): Promise<ApiResponse<PaginationatedData<Store>>> {
    return apiGet<PaginationatedData<Store>>(API_ENDPOINTS.WAREHOUSES.LIST, {
      params: { ...filters },
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  /**
   * Get all warehouses (simple list without pagination)
   */
  async getAllWarehouses(): Promise<ApiResponse<Store[]>> {
    return apiGet<Store[]>(API_ENDPOINTS.WAREHOUSES.ALL, {
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  /**
   * Get warehouse by ID
   */
  async getWarehouseById(id: string): Promise<ApiResponse<Store>> {
    return apiGet<Store>(API_ENDPOINTS.WAREHOUSES.GET(id), {
      enableCache: true,
      cacheTTL: 300000,
    });
  },

  // ============================================
  // Bulk Operations - Import/Export
  // ============================================

  /**
   * Import transformers from file
   */
  async importTransformers(file: File): Promise<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiPost<any, FormData>(
      API_ENDPOINTS.TRANSFORMERS.IMPORT,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );

    // Invalidate all transformer caches after import
    apiCache.invalidateByPattern(/\/transformers/);

    return response;
  },

  /**
   * Export transformers to file
   */
  async exportTransformers(filters?: QueryState, format: 'csv' | 'xlsx' = 'csv'): Promise<Blob> {
    const response = await apiGet<Blob>(API_ENDPOINTS.TRANSFORMERS.EXPORT, {
      params: { ...filters, format },
      responseType: 'blob',
    });

    return response.data;
  },

  /**
   * Download export file (helper method)
   */
  async downloadExport(
    filters?: QueryState,
    format: 'csv' | 'xlsx' = 'csv',
    filename?: string
  ): Promise<void> {
    const blob = await this.exportTransformers(filters, format);

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `transformers-export-${new Date().toISOString().split('T')[0]}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },

  // ============================================
  // Bulk Operations - Batch Updates
  // ============================================

  /**
   * Bulk update transformer status
   */
  async bulkUpdateStatus(
    ids: string[],
    status: TransformerStatus
  ): Promise<ApiResponse<BulkOperationResult>> {
    const response = await apiPost<BulkOperationResult, { ids: string[]; status: TransformerStatus }>(
      API_ENDPOINTS.TRANSFORMERS.BULK_UPDATE_STATUS,
      { ids, status }
    );

    // Invalidate all transformer caches
    apiCache.invalidateByPattern(/\/transformers/);

    return response;
  },

  /**
   * Bulk delete transformers
   */
  async bulkDelete(ids: string[]): Promise<ApiResponse<BulkOperationResult>> {
    const response = await apiPost<BulkOperationResult, { ids: string[] }>(
      API_ENDPOINTS.TRANSFORMERS.BULK_DELETE,
      { ids }
    );

    // Invalidate all transformer caches
    apiCache.invalidateByPattern(/\/transformers/);

    return response;
  },

  /**
   * Bulk assign to warehouse
   */
  async bulkAssignToWarehouse(
    ids: string[],
    warehouseId: string
  ): Promise<ApiResponse<BulkOperationResult>> {
    const response = await apiPost<BulkOperationResult, { ids: string[]; warehouseId: string }>(
      API_ENDPOINTS.TRANSFORMERS.BULK_ASSIGN_WAREHOUSE,
      { ids, warehouseId }
    );

    // Invalidate all transformer caches
    apiCache.invalidateByPattern(/\/transformers/);

    return response;
  },

  // ============================================
  // Maintenance & Health
  // ============================================

  /**
   * Get maintenance records for a transformer
   */
  async getMaintenanceRecords(
    transformerId: string,
    filters?: QueryState
  ): Promise<ApiResponse<PaginationatedData<MaintenanceRecord>>> {
    return apiGet<PaginationatedData<MaintenanceRecord>>(
      API_ENDPOINTS.TRANSFORMERS.MAINTENANCE_RECORDS(transformerId),
      {
        params: { ...filters },
        enableCache: true,
        cacheTTL: 60000,
      }
    );
  },

  /**
   * Create maintenance record
   */
  async createMaintenanceRecord(
    transformerId: string,
    data: Partial<MaintenanceRecord>
  ): Promise<ApiResponse<MaintenanceRecord>> {
    const response = await apiPost<MaintenanceRecord, Partial<MaintenanceRecord>>(
      API_ENDPOINTS.TRANSFORMERS.CREATE_MAINTENANCE(transformerId),
      data
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${transformerId}`));

    return response;
  },

  /**
   * Update transformer health
   */
  async updateHealth(id: string, health: number): Promise<ApiResponse<Transformer>> {
    const response = await apiPatch<Transformer, { health: number }>(
      API_ENDPOINTS.TRANSFORMERS.UPDATE_HEALTH(id),
      { health }
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  // ============================================
  // Energy Readings
  // ============================================

  /**
   * Get energy readings for a transformer
   */
  async getEnergyReadings(
    transformerId: string,
    filters?: QueryState
  ): Promise<ApiResponse<PaginationatedData<EnergyReading>>> {
    return apiGet<PaginationatedData<EnergyReading>>(
      API_ENDPOINTS.TRANSFORMERS.ENERGY_READINGS(transformerId),
      {
        params: { ...filters },
        enableCache: true,
        cacheTTL: 60000,
      }
    );
  },

  /**
   * Add energy reading
   */
  async addEnergyReading(
    transformerId: string,
    data: Partial<EnergyReading>
  ): Promise<ApiResponse<EnergyReading>> {
    const response = await apiPost<EnergyReading, Partial<EnergyReading>>(
      API_ENDPOINTS.TRANSFORMERS.ADD_ENERGY_READING(transformerId),
      data
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${transformerId}`));

    return response;
  },

  // ============================================
  // Failure Reports
  // ============================================

  /**
   * Get failure reports for a transformer
   */
  async getFailureReports(
    transformerId: string,
    filters?: QueryState
  ): Promise<ApiResponse<PaginationatedData<FailureReport>>> {
    return apiGet<PaginationatedData<FailureReport>>(
      API_ENDPOINTS.TRANSFORMERS.FAILURE_REPORTS(transformerId),
      {
        params: { ...filters },
        enableCache: true,
        cacheTTL: 60000,
      }
    );
  },

  /**
   * Create failure report
   */
  async createFailureReport(
    transformerId: string,
    data: Partial<FailureReport>
  ): Promise<ApiResponse<FailureReport>> {
    const response = await apiPost<FailureReport, Partial<FailureReport>>(
      API_ENDPOINTS.TRANSFORMERS.CREATE_FAILURE_REPORT(transformerId),
      data
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${transformerId}`));
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  // ============================================
  // Spare Parts
  // ============================================

  /**
   * Get spare part usages for a transformer
   */
  async getSparePartUsages(
    transformerId: string,
    filters?: QueryState
  ): Promise<ApiResponse<PaginationatedData<SparePartUsage>>> {
    return apiGet<PaginationatedData<SparePartUsage>>(
      API_ENDPOINTS.TRANSFORMERS.SPARE_PARTS(transformerId),
      {
        params: { ...filters },
        enableCache: true,
        cacheTTL: 60000,
      }
    );
  },

  /**
   * Add spare part usage
   */
  async addSparePartUsage(
    transformerId: string,
    data: Partial<SparePartUsage>
  ): Promise<ApiResponse<SparePartUsage>> {
    const response = await apiPost<SparePartUsage, Partial<SparePartUsage>>(
      API_ENDPOINTS.TRANSFORMERS.ADD_SPARE_PART(transformerId),
      data
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${transformerId}`));

    return response;
  },

  // ============================================
  // Indents
  // ============================================

  /**
   * Get indents for a transformer
   */
  async getIndents(
    transformerId: string,
    filters?: QueryState
  ): Promise<ApiResponse<PaginationatedData<TransformerIndent>>> {
    return apiGet<PaginationatedData<TransformerIndent>>(
      API_ENDPOINTS.TRANSFORMERS.INDENTS(transformerId),
      {
        params: { ...filters },
        enableCache: true,
        cacheTTL: 60000,
      }
    );
  },

  /**
   * Create indent
   */
  async createIndent(
    transformerId: string,
    data: Partial<TransformerIndent>
  ): Promise<ApiResponse<TransformerIndent>> {
    const response = await apiPost<TransformerIndent, Partial<TransformerIndent>>(
      API_ENDPOINTS.TRANSFORMERS.CREATE_INDENT(transformerId),
      data
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${transformerId}`));

    return response;
  },

  // ============================================
  // Scrap Analysis
  // ============================================

  /**
   * Get scrap analysis for a transformer
   */
  async getScrapAnalysis(transformerId: string): Promise<ApiResponse<ScrapAnalysis>> {
    return apiGet<ScrapAnalysis>(
      API_ENDPOINTS.TRANSFORMERS.SCRAP_ANALYSIS(transformerId),
      {
        enableCache: true,
        cacheTTL: 120000, // 2 minutes
      }
    );
  },

  /**
   * Mark transformer for scrap
   */
  async markForScrap(
    transformerId: string,
    reason: string
  ): Promise<ApiResponse<Transformer>> {
    const response = await apiPost<Transformer, { reason: string }>(
      API_ENDPOINTS.TRANSFORMERS.MARK_SCRAP(transformerId),
      { reason }
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/transformers/${transformerId}`));
    apiCache.invalidateByPattern(/\/transformers$/);
    apiCache.invalidateByPattern(/\/transformers\?/);
    apiCache.invalidateByPattern(/\/transformers\/stats/);

    return response;
  },

  // ============================================
  // Cache Management
  // ============================================

  /**
   * Clear all transformer caches
   */
  clearCache(): void {
    apiCache.invalidateByPattern(/\/transformers/);
    apiCache.invalidateByPattern(/\/feeders/);
    apiCache.invalidateByPattern(/\/discoms/);
    apiCache.invalidateByPattern(/\/warehouses/);
  },

  /**
   * Clear cache for specific transformer
   */
  clearTransformerCache(id: string): void {
    apiCache.invalidateByPattern(new RegExp(`/transformers/${id}`));
  },


  async getTasksByAssetId(transformerId: string): Promise<ApiResponse<PaginationatedData<AssetTask>>> {
    
    return apiGet<PaginationatedData<AssetTask>>(
      API_ENDPOINTS.TRANSFORMERS.TASKS_BY_TRANSFOMARCE(transformerId),
      {
        enableCache: false,
        cacheTTL: 120000, // 2 minutes
      }
    );
  },

  async getTaskStatsByAssetId(transformerId: string): Promise<ApiResponse<AssetTaskStats>> {
    return apiGet<AssetTaskStats>(
      API_ENDPOINTS.TRANSFORMERS.TASKS_STATS_BY_TRANSFOMARCE(transformerId),
      {
        enableCache: false,
        cacheTTL: 120000, // 2 minutes
      }
    );
  },

};

export default transformerService;