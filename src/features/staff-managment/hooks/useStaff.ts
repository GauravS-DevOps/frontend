// features/staff/hooks/useStaff.ts

import { useState, useEffect, useMemo, useCallback } from 'react';
import { staffService  as mockStaffService } from '@/services/staff.service';
import {
  Staff,
  StaffStats,
  Zone,
  OnlineStatus,
  StaffViewMode,
} from '../staff.types';
import { DEFAULT_STAFF_STATS, STAFF_TABLE_CONFIG } from '../staff.config';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { PaginationData, SortConfig } from '@/types/table.types';

// Track errors for different modules
interface ModuleErrors {
  staff: ApiError | null;
  stats: ApiError | null;
  zones: ApiError | null;
}

// Track loading states for different modules
interface ModuleLoading {
  staff: boolean;
  stats: boolean;
  zones: boolean;
  action: boolean;
}

// Query params for fetching staff
interface StaffQueryParams {
  page: number;
  items_per_page: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  zone?: string;
  status?: string;
}

export function useStaff() {
  // Data states
  const [staff, setStaff] = useState<Staff[]>([]);
  const [stats, setStats] = useState<StaffStats>(DEFAULT_STAFF_STATS);
  const [zones, setZones] = useState<Zone[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: STAFF_TABLE_CONFIG.DEFAULT_PAGE_SIZE,
    total_records: 0,
    total_pages: 0,
  });

  // Separate loading states
  const [loading, setLoading] = useState<ModuleLoading>({
    staff: true,
    stats: true,
    zones: true,
    action: false,
  });

  // Separate error states
  const [errors, setErrors] = useState<ModuleErrors>({
    staff: null,
    stats: null,
    zones: null,
  });

  // View mode & Filters
  const [viewMode, setViewMode] = useState<StaffViewMode>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<OnlineStatus | 'all'>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(STAFF_TABLE_CONFIG.DEFAULT_PAGE_SIZE);

  // Build query params
  const queryParams = useMemo((): StaffQueryParams => {
    const params: StaffQueryParams = {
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

    if (selectedZone !== 'all') {
      params.zone = selectedZone;
    }

    if (selectedStatus !== 'all') {
      params.status = selectedStatus;
    }

    return params;
  }, [currentPage, itemsPerPage, sortConfig, searchQuery, selectedZone, selectedStatus]);

  // Load staff with pagination
  const loadStaff = useCallback(async (params: StaffQueryParams) => {
    try {
      setLoading((prev) => ({ ...prev, staff: true }));
      setErrors((prev) => ({ ...prev, staff: null }));

      const response = await mockStaffService.getStaff(params);

      console.log({response});
      

      if (response.success) {
        setStaff(response.data.data || []);
        setPagination({
          page: response.data.pagination.page,
          items_per_page: response.data.pagination.items_per_page,
          total_records: response.data.pagination.total_records || 0,
          total_pages: response.data.pagination.total_pages || 0,
        });
      } else {
        throw new Error(response.message || 'Failed to load staff');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, staff: parseError(err) }));
      console.error('Failed to load staff:', err);
    } finally {
      setLoading((prev) => ({ ...prev, staff: false }));
    }
  }, []);

  // Load stats
  const loadStats = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, stats: true }));
      setErrors((prev) => ({ ...prev, stats: null }));

      const response = await mockStaffService.getStaffStats();

      if (response.success) {
        setStats(response.data || DEFAULT_STAFF_STATS);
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

  // Load zones
  const loadZones = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, zones: true }));
      setErrors((prev) => ({ ...prev, zones: null }));

      const response = await mockStaffService.getZones();

      if (response.success) {
        setZones(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load zones');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, zones: parseError(err) }));
      console.error('Failed to load zones:', err);
    } finally {
      setLoading((prev) => ({ ...prev, zones: false }));
    }
  }, []);

  // Load staff when query params change
  useEffect(() => {
    loadStaff(queryParams);
  }, [queryParams, loadStaff]);

  // Load stats and zones on mount
  useEffect(() => {
    loadStats();
    loadZones();
  }, [loadStats, loadZones]);

  // Handle page change
  const handlePageChange = useCallback((page: number, perPage: number) => {
    setCurrentPage(page);
    setItemsPerPage(perPage);
  }, []);

  // Handle sort change
  const handleSortChange = useCallback((newSortConfig: SortConfig | null) => {
    setSortConfig(newSortConfig);
    setCurrentPage(1);
  }, []);

  // Handle search change
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  // Handle zone filter change
  const handleZoneChange = useCallback((zone: string) => {
    setSelectedZone(zone);
    setCurrentPage(1);
  }, []);

  // Handle status filter change
  const handleStatusChange = useCallback((status: OnlineStatus | 'all') => {
    setSelectedStatus(status);
    setCurrentPage(1);
  }, []);

  // Reset all filters
  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedZone('all');
    setSelectedStatus('all');
    setSortConfig(null);
    setCurrentPage(1);
  }, []);

  // Refetch functions
  const refetchStaff = useCallback(() => {
    loadStaff(queryParams);
  }, [loadStaff, queryParams]);

  const refetchStats = useCallback(() => {
    loadStats();
  }, [loadStats]);

  const refetchAll = useCallback(() => {
    loadStaff(queryParams);
    loadStats();
  }, [loadStaff, loadStats, queryParams]);

  // Computed loading state
  const isLoading = loading.staff || loading.stats;
  const isInitialLoading = loading.staff && loading.stats && staff.length === 0;

  // ========================================
  // Actions
  // ========================================

  // Assign task to staff
  const assignTask = useCallback(
    async (staffId: string, taskId: string, priority?: string) => {
      try {
        setLoading((prev) => ({ ...prev, action: true }));

        const response = await mockStaffService.assignTask(staffId, { taskId, priority });

        if (response.success) {
          return { success: true };
        } else {
          throw new Error(response.message || 'Failed to assign task');
        }
      } catch (err) {
        throw parseError(err);
      } finally {
        setLoading((prev) => ({ ...prev, action: false }));
      }
    },
    []
  );

  // Contact staff
  const contactStaff = useCallback(async (staffId: string, message: string) => {
    try {
      setLoading((prev) => ({ ...prev, action: true }));

      const response = await mockStaffService.contactStaff(staffId, { message });

      if (response.success) {
        return { success: true };
      } else {
        throw new Error(response.message || 'Failed to contact staff');
      }
    } catch (err) {
      throw parseError(err);
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  }, []);

  return {
    // Data
    staff,
    stats,
    zones,
    pagination,

    // Loading states
    loading,
    isLoading,
    isInitialLoading,

    // Error states
    errors,

    // View mode
    viewMode,
    setViewMode,

    // Filters & Pagination
    searchQuery,
    setSearchQuery: handleSearchChange,
    selectedZone,
    setSelectedZone: handleZoneChange,
    selectedStatus,
    setSelectedStatus: handleStatusChange,
    sortConfig,
    setSortConfig: handleSortChange,
    currentPage,
    itemsPerPage,

    // Pagination handler
    handlePageChange,
    handleSortChange,

    // Filter handlers
    resetFilters,

    // Actions
    assignTask,
    contactStaff,

    // Refetch
    refetchStaff,
    refetchStats,
    refetchAll,
  };
}

export default useStaff;