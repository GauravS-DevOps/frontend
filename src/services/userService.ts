import { apiGet, apiPost, apiPut, apiDelete, API_ENDPOINTS, ApiResponse, apiCache } from '@/api';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  role?: string;
}

export interface PaginatedUsers {
  users: User[];
  total: number;
  page: number;
  limit: number;
}

/**
 * User Service - Example of a CRUD service
 */
export const userService = {
  /**
   * Get list of users
   * With caching enabled and custom retry count
   */
  async getUsers(page = 1, limit = 10): Promise<ApiResponse<PaginatedUsers>> {
    return apiGet<PaginatedUsers>(API_ENDPOINTS.USERS.LIST, {
      params: { page, limit },
      enableCache: true,
      cacheTTL: 30000, // Cache for 30 seconds
      retryCount: 2, // Retry up to 2 times on failure
    });
  },

  /**
   * Get single user by ID
   * With caching
   */
  async getUserById(id: string): Promise<ApiResponse<User>> {
    return apiGet<User>(API_ENDPOINTS.USERS.GET(id), {
      enableCache: true,
      cacheTTL: 60000, // Cache for 1 minute
    });
  },

  /**
   * Create new user
   * No caching for mutations
   */
  async createUser(data: CreateUserRequest): Promise<ApiResponse<User>> {
    const response = await apiPost<User, CreateUserRequest>(
      API_ENDPOINTS.USERS.CREATE,
      data
    );

    // Invalidate users list cache after creating
    apiCache.invalidateByPattern(/\/users$/);

    return response;
  },

  /**
   * Update user
   */
  async updateUser(id: string, data: UpdateUserRequest): Promise<ApiResponse<User>> {
    const response = await apiPut<User, UpdateUserRequest>(
      API_ENDPOINTS.USERS.UPDATE(id),
      data
    );

    // Invalidate related caches
    apiCache.invalidateByPattern(new RegExp(`/users/${id}`));
    apiCache.invalidateByPattern(/\/users$/);

    return response;
  },

  /**
   * Delete user
   */
  async deleteUser(id: string): Promise<ApiResponse<null>> {
    const response = await apiDelete<null>(API_ENDPOINTS.USERS.DELETE(id));

    // Invalidate caches
    apiCache.invalidateByPattern(new RegExp(`/users/${id}`));
    apiCache.invalidateByPattern(/\/users$/);

    return response;
  },
};
