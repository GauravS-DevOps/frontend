// features/users/hooks/useUsers.ts

import { useState, useEffect, useMemo, useCallback } from 'react';
import { userService as mockUserService } from '@/services/user.service';
import { User, UserStats, UserFilterTab, UserStatus, UserCreateFormData, UserUpdateFormData } from '../users.types';
import { DEFAULT_USER_STATS, USER_TABLE_CONFIG } from '../users.config';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { PaginationData, SortConfig } from '@/types/table.types';

// Track errors for different modules
interface ModuleErrors {
  users: ApiError | null;
  stats: ApiError | null;
}

// Track loading states for different modules
interface ModuleLoading {
  users: boolean;
  stats: boolean;
  action: boolean; // For create/update/delete operations
}

// Query params for fetching users
interface UserQueryParams {
  page: number;
  items_per_page: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  role?: string;
  status?: string;
}

export function useUsers() {
  // Data states
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<UserStats>(DEFAULT_USER_STATS);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: USER_TABLE_CONFIG.DEFAULT_PAGE_SIZE,
    total_records: 0,
    total_pages: 0,
  });

  // Separate loading states
  const [loading, setLoading] = useState<ModuleLoading>({
    users: true,
    stats: true,
    action: false,
  });

  // Separate error states
  const [errors, setErrors] = useState<ModuleErrors>({
    users: null,
    stats: null,
  });

  // Filters & Pagination state
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<UserFilterTab>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(USER_TABLE_CONFIG.DEFAULT_PAGE_SIZE);

  // Build query params
  const queryParams = useMemo((): UserQueryParams => {
    const params: UserQueryParams = {
      page: currentPage,
      items_per_page: itemsPerPage,
    };

    if (sortConfig) {
      params.sort = sortConfig.sort;
      params.order = sortConfig.order;
    }

    if (searchQuery) {
      params.search = searchQuery;
    }

    if (roleFilter !== 'all') {
      params.role = roleFilter;
    }

    if (statusFilter !== 'all') {
      params.status = statusFilter;
    }

    return params;
  }, [currentPage, itemsPerPage, sortConfig, searchQuery, roleFilter, statusFilter]);

  // Load users with pagination
  const loadUsers = useCallback(async (params: UserQueryParams) => {
    try {
      setLoading((prev) => ({ ...prev, users: true }));
      setErrors((prev) => ({ ...prev, users: null }));

      const response = await mockUserService.getUsers(params);

      if (response.success) {
        setUsers(response.data.data || []);
        setPagination({
          page: response.data.pagination.page,
          items_per_page: response.data.pagination.items_per_page,
          total_records: response.data.pagination.total_records || 0,
          total_pages: response.data.pagination.total_pages || 0,
        });
      } else {
        throw new Error(response.message || 'Failed to load users');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, users: parseError(err) }));
      console.error('Failed to load users:', err);
    } finally {
      setLoading((prev) => ({ ...prev, users: false }));
    }
  }, []);

  // Load stats
  const loadStats = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, stats: true }));
      setErrors((prev) => ({ ...prev, stats: null }));

      const response = await mockUserService.getUserStats();

      if (response.success) {
        setStats(response.data || DEFAULT_USER_STATS);
      } else {
        throw new Error(response.message || 'Failed to load stats');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, stats: parseError(err) }));
      console.error('Failed to load stats:', err);
    } finally {
      setLoading((prev) => ({ ...prev, stats: false }));
    }
  }, []);

  // Load users when query params change
  useEffect(() => {
    loadUsers(queryParams);
  }, [queryParams, loadUsers]);

  // Load stats on mount
  useEffect(() => {
    loadStats();
  }, [loadStats]);

  // Handle page change
  const handlePageChange = useCallback((page: number, perPage: number) => {
    setCurrentPage(page);
    setItemsPerPage(perPage);
  }, []);

  // Handle sort change
  const handleSortChange = useCallback((newSortConfig: SortConfig | null) => {
    setSortConfig(newSortConfig);
    setCurrentPage(1); // Reset to first page on sort change
  }, []);

  // Handle search change
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  // Handle role filter change
  const handleRoleFilterChange = useCallback((role: string) => {
    setRoleFilter(role);
    setCurrentPage(1); // Reset to first page on filter change
  }, []);

  // Handle status filter change
  const handleStatusFilterChange = useCallback((status: UserFilterTab) => {
    setStatusFilter(status);
    setCurrentPage(1); // Reset to first page on filter change
  }, []);

  // Reset all filters
  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setRoleFilter('all');
    setStatusFilter('all');
    setSortConfig(null);
    setCurrentPage(1);
  }, []);

  // Refetch functions
  const refetchUsers = useCallback(() => {
    loadUsers(queryParams);
  }, [loadUsers, queryParams]);

  const refetchStats = useCallback(() => {
    loadStats();
  }, [loadStats]);

  const refetchAll = useCallback(() => {
    loadUsers(queryParams);
    loadStats();
  }, [loadUsers, loadStats, queryParams]);

  // Computed loading state
  const isLoading = loading.users || loading.stats;
  const isInitialLoading = loading.users && loading.stats && users.length === 0;

  // ========================================
  // CRUD Operations
  // ========================================

  // Create user
  const createUser = useCallback(async (data: UserCreateFormData) => {
    try {
      setLoading((prev) => ({ ...prev, action: true }));

      const response = await mockUserService.createUser(data);

      if (response.success) {
        refetchAll();
        return { success: true, data: response.data };
      } else {
        throw new Error(response.message || 'Failed to create user');
      }
    } catch (err) {
      throw parseError(err);
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  }, [refetchAll]);

  // Update user
  const updateUser = useCallback(async (userId: string, data: UserUpdateFormData) => {
    try {
      setLoading((prev) => ({ ...prev, action: true }));

      const response = await mockUserService.updateUser(userId, data);

      if (response.success) {
        // Optimistic update
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, ...response.data } : u))
        );
        refetchStats();
        return { success: true, data: response.data };
      } else {
        throw new Error(response.message || 'Failed to update user');
      }
    } catch (err) {
      throw parseError(err);
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  }, [refetchStats]);

  // Toggle user status
  const toggleUserStatus = useCallback(async (user: User) => {
    try {
      setLoading((prev) => ({ ...prev, action: true }));

      const newStatus: UserStatus = user.status === 'active' ? 'inactive' : 'active';
      const response = await mockUserService.updateUserStatus(user._id, newStatus);

      if (response.success) {
        // Optimistic update
        setUsers((prev) =>
          prev.map((u) => (u._id === user._id ? { ...u, status: newStatus } : u))
        );
        refetchStats();
        return { success: true };
      } else {
        throw new Error(response.message || 'Failed to update status');
      }
    } catch (err) {
      throw parseError(err);
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  }, [refetchStats]);

  // Delete user
  const deleteUser = useCallback(async (userId: string) => {
    try {
      setLoading((prev) => ({ ...prev, action: true }));

      const response = await mockUserService.deleteUser(userId);

      if (response.success) {
        // Optimistic update
        setUsers((prev) => prev.filter((u) => u._id !== userId));
        refetchStats();
        return { success: true };
      } else {
        throw new Error(response.message || 'Failed to delete user');
      }
    } catch (err) {
      throw parseError(err);
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  }, [refetchStats]);

  // Reset password
  const resetPassword = useCallback(async (userId: string) => {
    try {
      setLoading((prev) => ({ ...prev, action: true }));

      const response = await mockUserService.resetPassword(userId);

      if (response.success) {
        return { success: true, message: response.data.message };
      } else {
        throw new Error(response.message || 'Failed to reset password');
      }
    } catch (err) {
      throw parseError(err);
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  }, []);

  // Get user by ID
  const getUserById = useCallback(async (userId: string): Promise<User | null> => {
    try {
      const response = await mockUserService.getUserById(userId);

      if (response.success) {
        return response.data;
      }
      return null;
    } catch (err) {
      console.error('Failed to get user:', err);
      return null;
    }
  }, []);

  return {
    // Data
    users,
    stats,
    pagination,

    // Loading states
    loading,
    isLoading,
    isInitialLoading,

    // Error states
    errors,

    // Filters & Pagination
    searchQuery,
    setSearchQuery: handleSearchChange,
    roleFilter,
    setRoleFilter: handleRoleFilterChange,
    statusFilter,
    setStatusFilter: handleStatusFilterChange,
    sortConfig,
    setSortConfig: handleSortChange,
    currentPage,
    itemsPerPage,

    // Pagination handler
    handlePageChange,
    handleSortChange,

    // Filter handlers
    resetFilters,

    // CRUD Actions
    createUser,
    updateUser,
    toggleUserStatus,
    deleteUser,
    resetPassword,
    getUserById,

    // Refetch
    refetchUsers,
    refetchStats,
    refetchAll,
  };
}

export default useUsers;