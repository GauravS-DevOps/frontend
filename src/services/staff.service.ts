// services/staff.service.ts
// This is the REAL API service - replace mock service with this when ready

import {
  apiGet,
  apiPost,
  apiCache,
  ApiResponse,
  stringifyRequestQuery,
  QueryState,
} from '@/api';

import { API_V1 } from '@/api/constants.api';
import {
  Staff,
  StaffStats,
  StaffOverview,
  AssignedArea,
  StaffTask,
  Achievement,
  ActivityLog,
  StaffPerformance,
  Zone,
} from '@/features/staff-managment';

// ============================================================================
// ENDPOINTS
// ============================================================================

const STAFF_BASE_ROUTE = '/admin/staff';

export const STAFF_ENDPOINTS = {
  LIST: API_V1 + STAFF_BASE_ROUTE,
  STATS: API_V1 + STAFF_BASE_ROUTE + '/stats',
  ZONES: API_V1 + STAFF_BASE_ROUTE + '/zones',
  PERFORMANCE: API_V1 + STAFF_BASE_ROUTE + '/performance',
  GET: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}`,
  OVERVIEW: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}/overview`,
  ASSIGNED_AREAS: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}/assigned-areas`,
  TASK_HISTORY: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}/task-history`,
  ACHIEVEMENTS: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}/achievements`,
  ACTIVITY_LOG: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}/activity-log`,
  ASSIGN_TASK: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}/assign-task`,
  CONTACT: (staffId: string) => API_V1 + STAFF_BASE_ROUTE + `/${staffId}/contact`,
};

// ============================================================================
// CACHE INVALIDATION HELPER
// ============================================================================

const invalidateStaffCaches = (staffId?: string) => {
  apiCache.invalidateByPattern(/\/admin\/staff(\?|$)/);
  apiCache.invalidateByPattern(/\/admin\/staff\/stats(\?|$)/);
  if (staffId) {
    apiCache.invalidateByPattern(new RegExp(`/admin/staff/${staffId}(\\?|$)`));
  }
};

// ============================================================================
// STAFF SERVICE
// ============================================================================

export const staffService = {
  /**
   * GET /api/v1/admin/staff
   */
  async getStaff(
    filters: QueryState
  ): Promise<ApiResponse<{ data: Staff[]; pagination: any }>> {
    const query = Object.keys(filters).length > 0 ? stringifyRequestQuery(filters) : '';
    return apiGet<{ data: Staff[]; pagination: any }>(`${STAFF_ENDPOINTS.LIST}?${query}`, {
      enableCache: true,
      cacheTTL: 30000,
      retryCount: 1,
      requiresAuth: true,
    });
  },

  /**
   * GET /api/v1/admin/staff/stats
   */
  async getStaffStats(): Promise<ApiResponse<StaffStats>> {
    return apiGet<StaffStats>(STAFF_ENDPOINTS.STATS, {
      enableCache: true,
      cacheTTL: 60000,
      retryCount: 1,
    });
  },

  /**
   * GET /api/v1/admin/staff/zones
   */
  async getZones(): Promise<ApiResponse<Zone[]>> {
    return apiGet<Zone[]>(STAFF_ENDPOINTS.ZONES, {
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  /**
   * GET /api/v1/admin/staff/performance
   */
  async getStaffPerformance(params: {
    period?: string;
    zone?: string;
  }): Promise<ApiResponse<StaffPerformance[]>> {
    const queryString = new URLSearchParams(
      Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== 'all')
        .map(([k, v]) => [k, String(v)])
    ).toString();

    return apiGet<StaffPerformance[]>(
      `${STAFF_ENDPOINTS.PERFORMANCE}${queryString ? '?' + queryString : ''}`,
      {
        enableCache: true,
        cacheTTL: 60000,
        retryCount: 1,
      }
    );
  },

  /**
   * GET /api/v1/admin/staff/:staffId
   */
  async getStaffById(staffId: string): Promise<ApiResponse<Staff>> {
    return apiGet<Staff>(STAFF_ENDPOINTS.GET(staffId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  /**
   * GET /api/v1/admin/staff/:staffId/overview
   */
  async getStaffOverview(staffId: string): Promise<ApiResponse<StaffOverview>> {
    return apiGet<StaffOverview>(STAFF_ENDPOINTS.OVERVIEW(staffId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  /**
   * GET /api/v1/admin/staff/:staffId/assigned-areas
   */
  async getAssignedAreas(staffId: string): Promise<ApiResponse<AssignedArea[]>> {
    return apiGet<AssignedArea[]>(STAFF_ENDPOINTS.ASSIGNED_AREAS(staffId), {
      enableCache: true,
      cacheTTL: 60000,
    });
  },

  /**
   * GET /api/v1/admin/staff/:staffId/task-history
   */
  async getTaskHistory(
    staffId: string,
    filters?: QueryState
  ): Promise<ApiResponse<{ data: StaffTask[]; pagination: any }>> {
    const query = filters && Object.keys(filters).length > 0 ? stringifyRequestQuery(filters) : '';
    return apiGet<{ data: StaffTask[]; pagination: any }>(
      `${STAFF_ENDPOINTS.TASK_HISTORY(staffId)}${query ? '?' + query : ''}`,
      {
        enableCache: true,
        cacheTTL: 30000,
      }
    );
  },

  /**
   * GET /api/v1/admin/staff/:staffId/achievements
   */
  async getAchievements(staffId: string): Promise<ApiResponse<Achievement[]>> {
    return apiGet<Achievement[]>(STAFF_ENDPOINTS.ACHIEVEMENTS(staffId), {
      enableCache: true,
      cacheTTL: 60000,
    });
  },

  /**
   * GET /api/v1/admin/staff/:staffId/activity-log
   */
  async getActivityLog(
    staffId: string,
    filters?: QueryState
  ): Promise<ApiResponse<{ data: ActivityLog[]; pagination: any }>> {
    const query = filters && Object.keys(filters).length > 0 ? stringifyRequestQuery(filters) : '';
    return apiGet<{ data: ActivityLog[]; pagination: any }>(
      `${STAFF_ENDPOINTS.ACTIVITY_LOG(staffId)}${query ? '?' + query : ''}`,
      {
        enableCache: true,
        cacheTTL: 30000,
      }
    );
  },

  /**
   * POST /api/v1/admin/staff/:staffId/assign-task
   */
  async assignTask(
    staffId: string,
    data: { taskId: string; priority?: string }
  ): Promise<ApiResponse<{ success: boolean }>> {
    const response = await apiPost<{ success: boolean }, typeof data>(
      STAFF_ENDPOINTS.ASSIGN_TASK(staffId),
      data
    );
    invalidateStaffCaches(staffId);
    return response;
  },

  /**
   * POST /api/v1/admin/staff/:staffId/contact
   */
  async contactStaff(
    staffId: string,
    data: { message: string }
  ): Promise<ApiResponse<{ success: boolean }>> {
    return apiPost<{ success: boolean }, typeof data>(
      STAFF_ENDPOINTS.CONTACT(staffId),
      data
    );
  },
};

export default staffService;