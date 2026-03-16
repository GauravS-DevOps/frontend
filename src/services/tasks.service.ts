// services/taskService.ts
import {
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  apiCache,
  ApiResponse,
  apiPatch,
  stringifyRequestQuery,
  QueryState, // IMPORTANT: you must export/provide apiPatch from '@/api' (PATCH is required by the API)
} from '@/api';

import { API_V1 } from '@/api/constants.api';
import { PaginationInfo } from '@/api/types';
import { AssetSearchResult, EngineerDetail, HealthReport, Task, TaskAssetDetail, TaskCreateFormData, TaskStats } from '@/features/tasks';

// ============================================================================
// TYPES & INTERFACES (based on your API summary)
// ============================================================================

export interface TaskListFilters {
  page?: number;
  items_per_page?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  status?: string;
}



export interface PaginatedTasksResponseData {
  data: Task[];
  pagination: PaginationInfo;
}

export interface UpdateTaskRequest {
  title?: string;
  priority?: Task['priority'];
  dueDate?: string;
  dueTime?: string;
  adminInstructions?: string;
  description?: string;
  taskType?: Task['taskType'];
  assignedTo?: string;
  assetId?: string;
  estimatedDuration?: number;
}

export interface ReassignTaskRequest {
  assignedTo: string;
  reason?: string;
}

export interface UpdateTaskStatusRequest {
  status: Task['status'];
  remarks?: string;
}

export interface CompletionResponse {
  percentage: number;
  completed: string[];
  pending: string[];
  required: string[];
}


const TASK_BASE_ROUTE = "/admin/tasks"
const ASSET_BASE_ROUTE = "/admin/assets"

// ============================================================================
// API ENDPOINTS (based on your "Complete API Summary")
// Base URL: /api/v1/tasks
// ============================================================================

export const TASK_ENDPOINTS = {
  // Task CRUD
  LIST: API_V1 + TASK_BASE_ROUTE,
  CREATE: API_V1 + TASK_BASE_ROUTE,
  GET: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}`,
  UPDATE: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}`, // PATCH
  DELETE: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}`,

  // Status / Reassign
  UPDATE_STATUS: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}/status`, // PATCH
  REASSIGN: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}/reassign`, // PATCH

  // Stats / Engineers / Completion
  STATS: API_V1 + TASK_BASE_ROUTE + '/stats',
  AVAILABLE_ENGINEERS: API_V1 + TASK_BASE_ROUTE + '/engineers/available',
  COMPLETION: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}/completion`,

  // Health Report (Dynamic)
  HEALTH_REPORT: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}/health-report`,
  HEALTH_REPORT_DRAFT: (taskId: string) => API_V1 + TASK_BASE_ROUTE + `/${taskId}/health-report/draft`,
  HEALTH_REPORT_SECTION: (taskId: string, sectionName: string) =>
    API_V1 + TASK_BASE_ROUTE + `/${taskId}/health-report/${sectionName}`,

  HEALTH_REPORT_ADD_ITEM: (taskId: string, sectionName: string) =>
    API_V1 + TASK_BASE_ROUTE + `/${taskId}/health-report/${sectionName}/items`,

  HEALTH_REPORT_ITEM: (taskId: string, sectionName: string, itemId: string) =>
    API_V1 + TASK_BASE_ROUTE + `/${taskId}/health-report/${sectionName}/items/${itemId}`,

  ASSETS_SEARCH: API_V1 + ASSET_BASE_ROUTE + '/search',

  ASSETS_LIST: API_V1 + ASSET_BASE_ROUTE ,
  ASSET_DETAIL: (assetId: string) => API_V1 + ASSET_BASE_ROUTE + `/${assetId}`,

  // Engineer by ID (NEW)
  ENGINEER_DETAIL: (engineerId: string) =>
    API_V1 + TASK_BASE_ROUTE + `/engineers/${engineerId}`,
};

// ============================================================================
// INTERNAL HELPERS
// ============================================================================

const invalidateTaskCaches = (taskId?: string) => {
  // list
  apiCache.invalidateByPattern(/\/tasks(\?|$)/);

  // stats
  apiCache.invalidateByPattern(/\/tasks\/stats(\?|$)/);

  // single task
  if (taskId) {
    apiCache.invalidateByPattern(new RegExp(`/tasks/${taskId}(\\?|$)`));
    apiCache.invalidateByPattern(new RegExp(`/tasks/${taskId}/health-report(\\?|$)`));
  }
};

// ============================================================================
// TASK SERVICE
// ============================================================================

export const taskService = {
  // ========================================
  // Task List
  // ========================================

  /**
   * GET /api/v1/tasks?page=1&items_per_page=10&status=...&priority=...&search=...
   */
  async getTasks(
    filters: QueryState
  ): Promise<ApiResponse<PaginatedTasksResponseData>> {

    const query = Object.keys(filters).length > 0 ? stringifyRequestQuery(filters) : ""

    return apiGet<PaginatedTasksResponseData>(`${TASK_ENDPOINTS.LIST}?${query}`, {
      enableCache: true,
      cacheTTL: 30000,
      retryCount: 1,
      requiresAuth: true
    });
  },

  // ========================================
  // Create / Update / Delete
  // ========================================

  /**
   * POST /api/v1/tasks
   */
  async createTask(data: TaskCreateFormData): Promise<ApiResponse<Task>> {
    const response = await apiPost<Task, TaskCreateFormData>(TASK_ENDPOINTS.CREATE, data);
    invalidateTaskCaches();
    return response;
  },

  /**
   * PATCH /api/v1/tasks/:taskId
   */
  async updateTask(taskId: string, data: UpdateTaskRequest): Promise<ApiResponse<Task>> {
    const response = await apiPatch<Task, UpdateTaskRequest>(TASK_ENDPOINTS.UPDATE(taskId), data);
    invalidateTaskCaches(taskId);
    return response;
  },

  /**
   * DELETE /api/v1/tasks/:taskId
   */
  async deleteTask(taskId: string): Promise<ApiResponse<null>> {
    const response = await apiDelete<null>(TASK_ENDPOINTS.DELETE(taskId));
    invalidateTaskCaches(taskId);
    return response;
  },

  // ========================================
  // Single Task
  // ========================================

  /**
   * GET /api/v1/tasks/:taskId
   */
  async getTaskById(taskId: string): Promise<ApiResponse<Task>> {
    return apiGet<Task>(TASK_ENDPOINTS.GET(taskId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  // ========================================
  // Status / Reassign
  // ========================================

  /**
   * PATCH /api/v1/tasks/:taskId/status
   */
  async updateTaskStatus(
    taskId: string,
    data: UpdateTaskStatusRequest
  ): Promise<ApiResponse<Task>> {
    const response = await apiPatch<Task, UpdateTaskStatusRequest>(
      TASK_ENDPOINTS.UPDATE_STATUS(taskId),
      data
    );
    invalidateTaskCaches(taskId);
    return response;
  },

  /**
   * PATCH /api/v1/tasks/:taskId/reassign
   */
  async reassignTask(taskId: string, data: ReassignTaskRequest): Promise<ApiResponse<Task>> {
    const response = await apiPatch<Task, ReassignTaskRequest>(
      TASK_ENDPOINTS.REASSIGN(taskId),
      data
    );
    invalidateTaskCaches(taskId);
    return response;
  },

  // ========================================
  // Stats / Engineers / Completion
  // ========================================

  /**
   * GET /api/v1/tasks/stats?assignedTo=...
   */
  async getTaskStats(params?: { assignedTo?: string }): Promise<ApiResponse<TaskStats>> {
    return apiGet<TaskStats>(TASK_ENDPOINTS.STATS, {
      params,
      enableCache: true,
      cacheTTL: 60000,
      retryCount: 1,
    });
  },

  /**
   * GET /api/v1/tasks/engineers/available
   */
  async getAvailableEngineers(): Promise<ApiResponse<any[]>> {
    return apiGet<any[]>(TASK_ENDPOINTS.AVAILABLE_ENGINEERS, {
      enableCache: true,
      cacheTTL: 60000,
    });
  },

  /**
   * GET /api/v1/tasks/:taskId/completion
   */
  async getTaskCompletion(taskId: string): Promise<ApiResponse<CompletionResponse>> {
    return apiGet<CompletionResponse>(TASK_ENDPOINTS.COMPLETION(taskId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  // ========================================
  // Health Report (Dynamic)
  // ========================================

  /**
   * GET /api/v1/tasks/:taskId/health-report
   */
  async getHealthReport(taskId: string): Promise<ApiResponse<HealthReport>> {
    return apiGet<HealthReport>(TASK_ENDPOINTS.HEALTH_REPORT(taskId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  /**
   * POST /api/v1/tasks/:taskId/health-report  (submit final)
   */
  async submitHealthReport(taskId: string, report: HealthReport): Promise<ApiResponse<any>> {
    const response = await apiPost<any, HealthReport>(TASK_ENDPOINTS.HEALTH_REPORT(taskId), report);
    invalidateTaskCaches(taskId);
    return response;
  },

  /**
   * POST /api/v1/tasks/:taskId/health-report/draft (save draft)
   */
  async saveHealthReportDraft(
    taskId: string,
    partialReport: Partial<HealthReport>
  ): Promise<ApiResponse<any>> {
    const response = await apiPost<any, Partial<HealthReport>>(
      TASK_ENDPOINTS.HEALTH_REPORT_DRAFT(taskId),
      partialReport
    );
    invalidateTaskCaches(taskId);
    return response;
  },

  /**
   * GET /api/v1/tasks/:taskId/health-report/:sectionName
   */
  async getHealthReportSection(taskId: string, sectionName: string): Promise<ApiResponse<any>> {
    return apiGet<any>(TASK_ENDPOINTS.HEALTH_REPORT_SECTION(taskId, sectionName), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  /**
   * PUT /api/v1/tasks/:taskId/health-report/:sectionName
   */
  async updateHealthReportSection(taskId: string, sectionName: string, body: any): Promise<ApiResponse<any>> {
    const response = await apiPut<any, any>(
      TASK_ENDPOINTS.HEALTH_REPORT_SECTION(taskId, sectionName),
      body
    );
    invalidateTaskCaches(taskId);
    return response;
  },

  /**
   * POST /api/v1/tasks/:taskId/health-report/:sectionName/items
   */
  async addHealthReportItem(taskId: string, sectionName: string, item: any): Promise<ApiResponse<any>> {
    const response = await apiPost<any, any>(
      TASK_ENDPOINTS.HEALTH_REPORT_ADD_ITEM(taskId, sectionName),
      item
    );
    invalidateTaskCaches(taskId);
    return response;
  },

  /**
   * PATCH /api/v1/tasks/:taskId/health-report/:sectionName/items/:itemId
   */
  async updateHealthReportItem(
    taskId: string,
    sectionName: string,
    itemId: string,
    patch: any
  ): Promise<ApiResponse<any>> {
    const response = await apiPatch<any, any>(
      TASK_ENDPOINTS.HEALTH_REPORT_ITEM(taskId, sectionName, itemId),
      patch
    );
    invalidateTaskCaches(taskId);
    return response;
  },

  /**
   * DELETE /api/v1/tasks/:taskId/health-report/:sectionName/items/:itemId
   */
  async deleteHealthReportItem(
    taskId: string,
    sectionName: string,
    itemId: string
  ): Promise<ApiResponse<null>> {
    const response = await apiDelete<null>(
      TASK_ENDPOINTS.HEALTH_REPORT_ITEM(taskId, sectionName, itemId)
    );
    invalidateTaskCaches(taskId);
    return response;
  },


  // ========================================
  // Asset Operations (NEW)
  // ========================================

  /**
   * GET /api/v1/admin-tasks/assets/search?q=...&status=...
   */
  async searchAssets(params: {
    q?: string;
    status?: string;
    page?: number;
    items_per_page?: number;
  }): Promise<ApiResponse<{ data: AssetSearchResult[]; pagination: any }>> {
    const queryString = new URLSearchParams(
      Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== null && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString();

    return apiGet<{ data: AssetSearchResult[]; pagination: any }>(
      `${TASK_ENDPOINTS.ASSETS_SEARCH}?${queryString}`,
      {
        enableCache: true,
        cacheTTL: 30000,
        retryCount: 1,
      }
    );
  },

  /**
   * GET /api/v1/admin-tasks/assets
   */
  async getAssets(params?: {
    page?: number;
    items_per_page?: number;
  }): Promise<ApiResponse<{ data: AssetSearchResult[]; pagination: any }>> {
    const queryString = params
      ? new URLSearchParams(
        Object.entries(params)
          .filter(([, v]) => v !== undefined)
          .map(([k, v]) => [k, String(v)])
      ).toString()
      : '';

    return apiGet<{ data: AssetSearchResult[]; pagination: any }>(
      `${TASK_ENDPOINTS.ASSETS_LIST}${queryString ? '?' + queryString : ''}`,
      {
        enableCache: true,
        cacheTTL: 60000,
        retryCount: 1,
      }
    );
  },

  /**
   * GET /api/v1/admin-tasks/assets/:assetId
   */
  async getTaskAsset(assetId: string): Promise<ApiResponse<TaskAssetDetail>> {
    return apiGet<TaskAssetDetail>(TASK_ENDPOINTS.ASSET_DETAIL(assetId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  // ========================================
  // Engineer Detail (NEW)
  // ========================================

  /**
   * GET /api/v1/admin-tasks/engineers/:engineerId
   */
  async getEngineerById(
    engineerId: string
  ): Promise<ApiResponse<EngineerDetail>> {
    return apiGet<EngineerDetail>(
      TASK_ENDPOINTS.ENGINEER_DETAIL(engineerId),
      {
        enableCache: true,
        cacheTTL: 30000,
      }
    );
  },



};



export default taskService;