// services/dashboard.service.ts
// This is the REAL API service - replace mock service with this when ready

import { apiGet, apiCache, ApiResponse } from '@/api';
import { API_V1 } from '@/api/constants.api';
import {
  DashboardStat,
  TaskCompletionDataPoint,
  StaffActivityData,
  RecentActivityItem,
  TopPerformer,
  DashboardSummary,
  DashboardPeriod,
} from '@/features/dashboard';

// ============================================================================
// ENDPOINTS
// ============================================================================

const DASHBOARD_BASE_ROUTE = '/admin/dashboard';

export const DASHBOARD_ENDPOINTS = {
  STATS: API_V1 + DASHBOARD_BASE_ROUTE + '/stats',
  TASK_COMPLETION: API_V1 + DASHBOARD_BASE_ROUTE + '/task-completion',
  STAFF_ACTIVITY: API_V1 + DASHBOARD_BASE_ROUTE + '/staff-activity',
  RECENT_ACTIVITIES: API_V1 + DASHBOARD_BASE_ROUTE + '/recent-activities',
  TOP_PERFORMERS: API_V1 + DASHBOARD_BASE_ROUTE + '/top-performers',
  SUMMARY: API_V1 + DASHBOARD_BASE_ROUTE + '/summary',
};

// ============================================================================
// DASHBOARD SERVICE
// ============================================================================

export const dashboardService = {
  /**
   * GET /api/v1/admin/dashboard/stats
   */
  async getStats(period: DashboardPeriod = 'week'): Promise<ApiResponse<DashboardStat[]>> {
    return apiGet<DashboardStat[]>(`${DASHBOARD_ENDPOINTS.STATS}?period=${period}`, {
      enableCache: true,
      cacheTTL: 60000, // 1 minute
      retryCount: 1,
    });
  },

  /**
   * GET /api/v1/admin/dashboard/task-completion
   */
  async getTaskCompletion(params: {
    period?: DashboardPeriod;
    days?: number;
  } = {}): Promise<ApiResponse<TaskCompletionDataPoint[]>> {
    const queryString = new URLSearchParams(
      Object.entries(params)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => [k, String(v)])
    ).toString();

    return apiGet<TaskCompletionDataPoint[]>(
      `${DASHBOARD_ENDPOINTS.TASK_COMPLETION}${queryString ? '?' + queryString : ''}`,
      {
        enableCache: true,
        cacheTTL: 60000,
        retryCount: 1,
      }
    );
  },

  /**
   * GET /api/v1/admin/dashboard/staff-activity
   */
  async getStaffActivity(): Promise<ApiResponse<StaffActivityData[]>> {
    return apiGet<StaffActivityData[]>(DASHBOARD_ENDPOINTS.STAFF_ACTIVITY, {
      enableCache: true,
      cacheTTL: 30000, // 30 seconds
      retryCount: 1,
    });
  },

  /**
   * GET /api/v1/admin/dashboard/recent-activities
   */
  async getRecentActivities(limit: number = 6): Promise<ApiResponse<RecentActivityItem[]>> {
    return apiGet<RecentActivityItem[]>(
      `${DASHBOARD_ENDPOINTS.RECENT_ACTIVITIES}?limit=${limit}`,
      {
        enableCache: true,
        cacheTTL: 30000,
        retryCount: 1,
      }
    );
  },

  /**
   * GET /api/v1/admin/dashboard/top-performers
   */
  async getTopPerformers(params: {
    period?: DashboardPeriod;
    limit?: number;
  } = {}): Promise<ApiResponse<TopPerformer[]>> {
    const queryString = new URLSearchParams(
      Object.entries(params)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => [k, String(v)])
    ).toString();

    return apiGet<TopPerformer[]>(
      `${DASHBOARD_ENDPOINTS.TOP_PERFORMERS}${queryString ? '?' + queryString : ''}`,
      {
        enableCache: true,
        cacheTTL: 60000,
        retryCount: 1,
      }
    );
  },

  /**
   * GET /api/v1/admin/dashboard/summary
   */
  async getDashboardSummary(period: DashboardPeriod = 'week'): Promise<ApiResponse<DashboardSummary>> {
    return apiGet<DashboardSummary>(`${DASHBOARD_ENDPOINTS.SUMMARY}?period=${period}`, {
      enableCache: true,
      cacheTTL: 60000,
      retryCount: 1,
    });
  },

  /**
   * Invalidate all dashboard caches
   */
  invalidateCaches() {
    apiCache.invalidateByPattern(/\/admin\/dashboard/);
  },
};

export default dashboardService;