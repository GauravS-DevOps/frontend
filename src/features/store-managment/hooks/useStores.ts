// features/stores/hooks/useStores.ts

import { useState, useEffect, useMemo, useCallback } from 'react';
import { storeService } from '@/services/stores.service';
import { Store, StoreStats, StoreFilterTab, StoreFormValues } from '../stores.types';
import { DEFAULT_STORE_STATS } from '../stores.config';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { PaginationData, SortConfig } from '@/types/table.types';
import { sanitizeStores } from '../stores.utils';

// ============================================
// Types
// ============================================
interface ModuleErrors {
  stores: ApiError | null;
  stats: ApiError | null;
  details: ApiError | null;
  create: ApiError | null;
}

interface ModuleLoading {
  stores: boolean;
  stats: boolean;
  details: boolean;
  create: boolean
}

interface StoreQueryParams {
  page: number;
  items_per_page: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  status?: string;
}

const INITIAL_ERRORS: ModuleErrors = {
  stores: null,
  stats: null,
  details: null,
  create: null,
};


// ============================================
// Hook
// ============================================
export function useStores() {
  // ============================================
  // State - Data
  // ============================================
  const [stores, setStores] = useState<Store[]>([]);
  const [stats, setStats] = useState<StoreStats>(DEFAULT_STORE_STATS);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: 0,
    total_pages: 0,
  });

  // ============================================
  // State - Loading (per module)
  // ============================================
  const [loading, setLoading] = useState<ModuleLoading>({
    stores: true,
    stats: true,
    details: false,
    create: false
  });

  // ============================================
  // State - Errors (per module)
  // ============================================
  const [errors, setErrors] = useState<ModuleErrors>({
    stores: null,
    stats: null,
    details: null,
    create: null
  });

  // ============================================
  // State - Filters & Pagination
  // ============================================
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<StoreFilterTab>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);


  // ============================================
  // Clear Specific Error
  // ============================================
  const clearError = useCallback((module: keyof ModuleErrors) => {
    setErrors((prev) => ({ ...prev, [module]: null }));
  }, []);

  // ============================================
  // Clear All Errors
  // ============================================
  const clearAllErrors = useCallback(() => {
    setErrors(INITIAL_ERRORS);
  }, []);


  // ============================================
  // Memoized Query Params
  // ============================================
  const queryParams = useMemo((): StoreQueryParams => {
    const params: StoreQueryParams = {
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

    if (activeTab !== 'all') {
      params.status = activeTab;
    }

    return params;
  }, [currentPage, itemsPerPage, sortConfig, searchQuery, activeTab]);

  // ============================================
  // API Calls - Fetch Functions
  // ============================================
  const loadStores = useCallback(async (params: StoreQueryParams) => {
    try {
      setLoading((prev) => ({ ...prev, stores: true }));
      setErrors((prev) => ({ ...prev, stores: null }));

      const response = await storeService.getStores(params);
      console.log({ response });

      const sanitizedStores = sanitizeStores(response.data.data);
      console.log({ sanitizedStores });

      setStores(sanitizedStores || []);

      if (response.data.pagination) {
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, stores: parseError(err) }));
      console.error('Failed to load stores:', err);
    } finally {
      setLoading((prev) => ({ ...prev, stores: false }));
    }
  }, []);

  const loadStats = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, stats: true }));
      setErrors((prev) => ({ ...prev, stats: null }));

      const response = await storeService.getStoreStats();
      console.log({ stateResponse: response });

      setStats(response.data || DEFAULT_STORE_STATS);
    } catch (err) {
      setErrors((prev) => ({ ...prev, stats: parseError(err) }));
      console.error('Failed to load store stats:', err);
    } finally {
      setLoading((prev) => ({ ...prev, stats: false }));
    }
  }, []);

  // ============================================
  // Effects
  // ============================================
  useEffect(() => {
    loadStores(queryParams);
  }, [queryParams, loadStores]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  // ============================================
  // Handlers - Pagination & Filters
  // ============================================
  const handlePageChange = useCallback((page: number, perPage: number) => {
    setCurrentPage(page);
    setItemsPerPage(perPage);
  }, []);

  const handleSortChange = useCallback((newSortConfig: SortConfig | null) => {
    setSortConfig(newSortConfig);
    setCurrentPage(1); // Reset to first page on sort change
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  const handleTabChange = useCallback((tab: StoreFilterTab) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to first page on filter change
  }, []);

  // ============================================
  // Refetch Functions
  // ============================================
  const refetchStores = useCallback(() => {
    loadStores(queryParams);
  }, [loadStores, queryParams]);

  const refetchStats = useCallback(() => {
    loadStats();
  }, [loadStats]);

  const refetchAll = useCallback(() => {
    loadStores(queryParams);
    loadStats();
  }, [loadStores, loadStats, queryParams]);

  // ============================================
  // CRUD Operations
  // ============================================
  const createStore = useCallback(async (data: StoreFormValues) => {

    clearAllErrors()
    setErrors((prev) => ({ ...prev, update: null }));
    setLoading((prev) => ({ ...prev, create: true }));

    try {
      let postData = { ...data }

      console.log({ postData });

      const response = await storeService.createStore(postData);

      // Refetch to include new store
      refetchStores();
      refetchStats();
      setLoading((prev) => ({ ...prev, create: false }));
      return { success: true, data: response.data };
    } catch (err) {
      setErrors((prev) => ({ ...prev, create: parseError(err) }));
      setLoading((prev) => ({ ...prev, create: false }));
      throw parseError(err);
    }
  }, [refetchStores, refetchStats, clearAllErrors]);

  const updateStore = useCallback(async (id: string, data: Partial<StoreFormValues>) => {
    try {
      await storeService.updateStore(id, data);

      // Optimistic update
      setStores((prev) =>
        prev.map((store) =>
          store._id === id ? { ...store, ...data, updated_at: new Date().toISOString() } : store
        )
      );

      return { success: true };
    } catch (err) {
      throw parseError(err);
    }
  }, []);

  const deleteStore = useCallback(async (id: string) => {
    try {
      await storeService.deleteStore(id);

      // Optimistic update
      setStores((prev) => prev.filter((store) => store._id !== id));

      // Refetch for accurate pagination
      refetchStores();
      refetchStats();

      return { success: true };
    } catch (err) {
      throw parseError(err);
    }
  }, [refetchStores, refetchStats]);

  const toggleStoreStatus = useCallback(async (id: string) => {
    try {
      const response = await storeService.toggleStoreStatus(id);

      // Optimistic update
      // setStores((prev) =>
      //   prev.map((store) =>
      //     store._id === id
      //       ? { ...store, is_active: !store.is_active, updated_at: new Date().toISOString() }
      //       : store
      //   )
      // );

      // Refetch stats
      refetchStats();

      return { success: true, data: response.data };
    } catch (err) {
      throw parseError(err);
    }
  }, [refetchStats]);

  // ============================================
  // Get Single Store
  // ============================================
  const getStoreById = useCallback(async (id: string): Promise<Store | null> => {
    try {
      setLoading((prev) => ({ ...prev, details: true }));
      setErrors((prev) => ({ ...prev, details: null }));

      const response = await storeService.getStoreById(id);
      return response.data;
    } catch (err) {
      setErrors((prev) => ({ ...prev, details: parseError(err) }));
      console.error('Failed to get store:', err);
      return null;
    } finally {
      setLoading((prev) => ({ ...prev, details: false }));
    }
  }, []);

  // ============================================
  // Computed States
  // ============================================
  const isLoading = loading.stores || loading.stats;
  const isInitialLoading = loading.stores && loading.stats && stores.length === 0;
  const hasErrors = errors.stores !== null || errors.stats !== null;

  console.log({ errors });


  // ============================================
  // Return
  // ============================================
  return {
    // Data
    stores,
    stats,
    pagination,

    // Loading states (individual)
    loading,
    isLoading,
    isInitialLoading,

    // Error states (individual)
    errors,
    hasErrors,

    // Error actions
    clearError,
    clearAllErrors,

    // Filters & Pagination state
    searchQuery,
    setSearchQuery: handleSearchChange,
    activeTab,
    setActiveTab: handleTabChange,
    sortConfig,
    currentPage,
    itemsPerPage,

    // Handlers
    handlePageChange,
    handleSortChange,

    // CRUD Actions
    createStore,
    updateStore,
    deleteStore,
    toggleStoreStatus,
    getStoreById,

    // Refetch
    refetchStores,
    refetchStats,
    refetchAll,
  };
}