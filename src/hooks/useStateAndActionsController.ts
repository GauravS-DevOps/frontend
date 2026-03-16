import { useState, useCallback, useMemo, useEffect } from 'react';
import { PaginationData, SortConfig } from '../types/table.types';

// ============================================================================
// GENERIC TYPES
// ============================================================================

export interface UseStateAndActionsControllerOptions<T> {
  initialData?: T[];
  fetchFn?: () => Promise<T[]>;
  itemsPerPage?: number;
  defaultSort?: SortConfig;
  searchFields?: (keyof T)[];
}

export interface UseStateAndActionsControllerReturn<T> {
  // Data
  data: T[];
  filteredData: T[];
  paginatedData: T[];
  
  // Loading & Error
  isLoading: boolean;
  error: string | null;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filters: Record<string, string>;
  setFilter: (key: string, value: string) => void;
  clearFilters: () => void;
  
  // Pagination
  pagination: PaginationData;
  handlePageChange: (page: number, itemsPerPage: number) => void;
  
  // Sorting
  sortConfig: SortConfig | null;
  handleSortChange: (config: SortConfig | null) => void;
  
  // Selection
  selectedIds: (string | number)[];
  handleSelectionChange: (ids: (string | number)[]) => void;
  clearSelection: () => void;
  
  // CRUD Operations
  selectedItem: T | null;
  setSelectedItem: (item: T | null) => void;
  dialogMode: 'view' | 'edit' | 'delete' | 'create' | null;
  setDialogMode: (mode: 'view' | 'edit' | 'delete' | 'create' | null) => void;
  
  // Actions
  handleView: (item: T) => void;
  handleEdit: (item: T) => void;
  handleDelete: (item: T) => void;
  handleCreate: () => void;
  handleCloseDialog: () => void;
  handleRefresh: () => void;
}

// ============================================================================
// MAIN HOOK
// ============================================================================

export function useStateAndActionsController<T extends { id: string | number }>(
  options: UseStateAndActionsControllerOptions<T>
): UseStateAndActionsControllerReturn<T> {
  const {
    initialData = [],
    fetchFn,
    itemsPerPage = 10,
    defaultSort = { sort: 'createdAt', order: 'desc' },
    searchFields = [],
  } = options;

  // ============================================================================
  // STATE
  // ============================================================================
  
  const [data, setData] = useState<T[]>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  
  // Pagination
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: itemsPerPage,
    total_records: initialData.length,
    total_pages: Math.ceil(initialData.length / itemsPerPage),
  });
  
  // Sorting
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(defaultSort);
  
  // Selection
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  
  // CRUD
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  const [dialogMode, setDialogMode] = useState<'view' | 'edit' | 'delete' | 'create' | null>(null);

  // ============================================================================
  // FILTERED DATA
  // ============================================================================
  
  const filteredData = useMemo(() => {
    let result = [...data];
    
    // Apply search filter
    if (searchQuery && searchFields.length > 0) {
      const query = searchQuery.toLowerCase();
      result = result.filter((item) =>
        searchFields.some((field) => {
          const value = item[field];
          if (typeof value === 'string') {
            return value.toLowerCase().includes(query);
          }
          if (typeof value === 'number') {
            return value.toString().includes(query);
          }
          return false;
        })
      );
    }
    
    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        result = result.filter((item) => {
          const itemValue = (item as any)[key];
          return itemValue === value;
        });
      }
    });
    
    // Apply sorting
    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = (a as any)[sortConfig.sort];
        const bValue = (b as any)[sortConfig.sort];
        
        if (aValue < bValue) return sortConfig.order === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.order === 'asc' ? 1 : -1;
        return 0;
      });
    }
    
    return result;
  }, [data, searchQuery, searchFields, filters, sortConfig]);

  // ============================================================================
  // PAGINATED DATA
  // ============================================================================
  
  const paginatedData = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    const end = start + pagination.items_per_page;
    return filteredData.slice(start, end);
  }, [filteredData, pagination.page, pagination.items_per_page]);

  // ============================================================================
  // EFFECTS
  // ============================================================================
  
  // Update pagination when filtered data changes
  useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      page: 1,
      total_records: filteredData.length,
      total_pages: Math.ceil(filteredData.length / prev.items_per_page),
    }));
  }, [filteredData.length]);

  // Fetch data on mount if fetchFn provided
  useEffect(() => {
    if (fetchFn) {
      handleRefresh();
    }
  }, []);

  // ============================================================================
  // HANDLERS
  // ============================================================================
  
  const handlePageChange = useCallback((page: number, items_per_page: number) => {
    setPagination((prev) => ({
      ...prev,
      page,
      items_per_page,
      total_pages: Math.ceil(filteredData.length / items_per_page),
    }));
  }, [filteredData.length]);

  const handleSortChange = useCallback((newSortConfig: SortConfig | null) => {
    setSortConfig(newSortConfig);
  }, []);

  const handleSelectionChange = useCallback((ids: (string | number)[]) => {
    setSelectedIds(ids);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedIds([]);
  }, []);

  const setFilter = useCallback((key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
    setSearchQuery('');
  }, []);

  const handleView = useCallback((item: T) => {
    setSelectedItem(item);
    setDialogMode('view');
  }, []);

  const handleEdit = useCallback((item: T) => {
    setSelectedItem(item);
    setDialogMode('edit');
  }, []);

  const handleDelete = useCallback((item: T) => {
    setSelectedItem(item);
    setDialogMode('delete');
  }, []);

  const handleCreate = useCallback(() => {
    setSelectedItem(null);
    setDialogMode('create');
  }, []);

  const handleCloseDialog = useCallback(() => {
    setSelectedItem(null);
    setDialogMode(null);
  }, []);

  const handleRefresh = useCallback(async () => {
    if (!fetchFn) {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 500);
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [fetchFn]);

  // ============================================================================
  // RETURN
  // ============================================================================
  
  return {
    // Data
    data,
    filteredData,
    paginatedData,
    
    // Loading & Error
    isLoading,
    error,
    
    // Search & Filters
    searchQuery,
    setSearchQuery,
    filters,
    setFilter,
    clearFilters,
    
    // Pagination
    pagination,
    handlePageChange,
    
    // Sorting
    sortConfig,
    handleSortChange,
    
    // Selection
    selectedIds,
    handleSelectionChange,
    clearSelection,
    
    // CRUD Operations
    selectedItem,
    setSelectedItem,
    dialogMode,
    setDialogMode,
    
    // Actions
    handleView,
    handleEdit,
    handleDelete,
    handleCreate,
    handleCloseDialog,
    handleRefresh,
  };
}

// ============================================================================
// SPECIALIZED HOOKS
// ============================================================================

// Dashboard Stats Hook
export interface DashboardStats {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
  color: string;
  bgColor: string;
}

export function useDashboardController() {
  const [stats, setStats] = useState<DashboardStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState('30');

  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setStats([
        {
          title: 'Total Field Staff',
          value: '156',
          change: '+12%',
          trend: 'up',
          icon: 'Users',
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
        },
        {
          title: 'Active Tasks',
          value: '89',
          change: '+8%',
          trend: 'up',
          icon: 'ClipboardList',
          color: 'text-orange-600',
          bgColor: 'bg-orange-100',
        },
        {
          title: 'Completed Today',
          value: '47',
          change: '+23%',
          trend: 'up',
          icon: 'CheckCircle',
          color: 'text-green-600',
          bgColor: 'bg-green-100',
        },
        {
          title: 'Pending Tasks',
          value: '34',
          change: '-5%',
          trend: 'down',
          icon: 'Clock',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100',
        },
      ]);
    } catch (err) {
      setError('Failed to load dashboard stats');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats, timeRange]);

  return {
    stats,
    isLoading,
    error,
    timeRange,
    setTimeRange,
    refresh: fetchStats,
  };
}

// Reports Controller Hook
export function useReportsController() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState('30');
  const [reportType, setReportType] = useState('overview');
  const [activeTab, setActiveTab] = useState('performance');

  const handleExport = useCallback(async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Export logic here
      console.log('Exporting report...');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    timeRange,
    setTimeRange,
    reportType,
    setReportType,
    activeTab,
    setActiveTab,
    handleExport,
  };
}
