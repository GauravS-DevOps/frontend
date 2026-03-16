// services/user.service.ts
// This is the REAL API service - replace mock service with this when ready

import {
  apiGet,
  apiPost,
  apiPatch,
  apiDelete,
  apiCache,
  ApiResponse,
  stringifyRequestQuery,
  QueryState,
} from '@/api';

import { API_V1 } from '@/api/constants.api';
import {
  User,
  UserStats,
  UserCreateFormData,
  UserUpdateFormData,
} from '@/features/users';

// ============================================================================
// ENDPOINTS
// ============================================================================

const USER_BASE_ROUTE = '/admin/users';

export const USER_ENDPOINTS = {
  LIST: API_V1 + USER_BASE_ROUTE,
  STATS: API_V1 + USER_BASE_ROUTE + '/stats',
  CREATE: API_V1 + USER_BASE_ROUTE,
  GET: (userId: string) => API_V1 + USER_BASE_ROUTE + `/${userId}`,
  UPDATE: (userId: string) => API_V1 + USER_BASE_ROUTE + `/${userId}`,
  DELETE: (userId: string) => API_V1 + USER_BASE_ROUTE + `/${userId}`,
  UPDATE_STATUS: (userId: string) => API_V1 + USER_BASE_ROUTE + `/${userId}/status`,
  RESET_PASSWORD: (userId: string) => API_V1 + USER_BASE_ROUTE + `/${userId}/reset-password`,
  ROLES: API_V1 + USER_BASE_ROUTE + '/roles',
};

// ============================================================================
// CACHE INVALIDATION HELPER
// ============================================================================

const invalidateUserCaches = (userId?: string) => {
  apiCache.invalidateByPattern(/\/admin\/users(\?|$)/);
  apiCache.invalidateByPattern(/\/admin\/users\/stats(\?|$)/);
  if (userId) {
    apiCache.invalidateByPattern(new RegExp(`/admin/users/${userId}(\\?|$)`));
  }
};

// ============================================================================
// USER SERVICE
// ============================================================================

export const userService = {
  /**
   * GET /api/v1/admin/users
   */
  async getUsers(
    filters: QueryState
  ): Promise<ApiResponse<{ data: User[]; pagination: any }>> {
    const query = Object.keys(filters).length > 0 ? stringifyRequestQuery(filters) : '';
    return apiGet<{ data: User[]; pagination: any }>(`${USER_ENDPOINTS.LIST}?${query}`, {
      enableCache: true,
      cacheTTL: 30000,
      retryCount: 1,
      requiresAuth: true,
    });
  },

  /**
   * GET /api/v1/admin/users/stats
   */
  async getUserStats(): Promise<ApiResponse<UserStats>> {
    return apiGet<UserStats>(USER_ENDPOINTS.STATS, {
      enableCache: true,
      cacheTTL: 60000,
      retryCount: 1,
    });
  },

  /**
   * GET /api/v1/admin/users/:userId
   */
  async getUserById(userId: string): Promise<ApiResponse<User>> {
    return apiGet<User>(USER_ENDPOINTS.GET(userId), {
      enableCache: true,
      cacheTTL: 30000,
    });
  },

  /**
   * POST /api/v1/admin/users
   */
  async createUser(data: UserCreateFormData): Promise<ApiResponse<User>> {
    const response = await apiPost<User, UserCreateFormData>(USER_ENDPOINTS.CREATE, data);
    invalidateUserCaches();
    return response;
  },

  /**
   * PATCH /api/v1/admin/users/:userId
   */
  async updateUser(userId: string, data: UserUpdateFormData): Promise<ApiResponse<User>> {
    const response = await apiPatch<User, UserUpdateFormData>(USER_ENDPOINTS.UPDATE(userId), data);
    invalidateUserCaches(userId);
    return response;
  },

  /**
   * PATCH /api/v1/admin/users/:userId/status
   */
  async updateUserStatus(userId: string, status: User['status']): Promise<ApiResponse<User>> {
    const response = await apiPatch<User, { status: User['status'] }>(
      USER_ENDPOINTS.UPDATE_STATUS(userId),
      { status }
    );
    invalidateUserCaches(userId);
    return response;
  },

  /**
   * POST /api/v1/admin/users/:userId/reset-password
   */
  async resetPassword(userId: string): Promise<ApiResponse<{ message: string; success: boolean }>> {
    return apiPost<{ message: string; success: boolean }, {}>(
      USER_ENDPOINTS.RESET_PASSWORD(userId),
      {}
    );
  },

  /**
   * DELETE /api/v1/admin/users/:userId
   */
  async deleteUser(userId: string): Promise<ApiResponse<null>> {
    const response = await apiDelete<null>(USER_ENDPOINTS.DELETE(userId));
    invalidateUserCaches(userId);
    return response;
  },
};

export default userService;