// hooks/useTasks.ts
import { useState, useEffect, useMemo, useCallback } from 'react';
import { taskService } from '@/services/tasks.service';
import { Task, TaskStats, TaskFilterTab, TaskStatus, HealthReport } from '../tasks.types';
import { DEFAUTL_TASKS_STATS } from '../tasks.config';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { QueryState } from '@/api';
import { PaginationData, SortConfig } from '@/types/table.types';
import { sanitizeTasks } from '../tasks.utils';

// Track errors for different modules
interface ModuleErrors {
  tasks: ApiError | null;
  stats: ApiError | null;
}

// Track loading states for different modules
interface ModuleLoading {
  tasks: boolean;
  stats: boolean;
}

// Query params for fetching tasks
interface TaskQueryParams {
  page: number;
  items_per_page: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  status?: string;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats>(DEFAUTL_TASKS_STATS);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: 0,
    total_pages: 0,
  });

  // Separate loading states
  const [loading, setLoading] = useState<ModuleLoading>({
    tasks: true,
    stats: true,
  });

  // Separate error states
  const [errors, setErrors] = useState<ModuleErrors>({
    tasks: null,
    stats: null,
  });

  // Filters & Pagination state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TaskFilterTab>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Build query params
  const queryParams = useMemo((): TaskQueryParams => {
    const params: TaskQueryParams = {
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

  // Load tasks with pagination
  const loadTasks = useCallback(async (params: QueryState) => {
    try {
      setLoading(prev => ({ ...prev, tasks: true }));
      setErrors(prev => ({ ...prev, tasks: null }));

      const response = await taskService.getTasks(params);
      const Tasks = sanitizeTasks(response.data.data);
      setTasks(Tasks || []);
      setPagination({
        ...response.data.pagination,
      });
    } catch (err) {
      setErrors(prev => ({ ...prev, tasks: parseError(err) }));
      console.error('Failed to load tasks:', err);
    } finally {
      setLoading(prev => ({ ...prev, tasks: false }));
    }
  }, []);

  // Load stats
  const loadStats = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, stats: true }));
      setErrors(prev => ({ ...prev, stats: null }));

      const statsData = await taskService.getTaskStats();
      setStats(statsData.data || DEFAUTL_TASKS_STATS);
    } catch (err) {
      setErrors(prev => ({ ...prev, stats: parseError(err) }));
      console.error('Failed to load stats:', err);
    } finally {
      setLoading(prev => ({ ...prev, stats: false }));
    }
  }, []);

  // Load tasks when query params change
  useEffect(() => {
    loadTasks(queryParams);
  }, [queryParams, loadTasks]);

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

  // Handle search change with debounce reset
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  // Handle tab change
  const handleTabChange = useCallback((tab: TaskFilterTab) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to first page on filter change
  }, []);

  // Refetch functions
  const refetchTasks = useCallback(() => {
    loadTasks(queryParams);
  }, [loadTasks, queryParams]);

  const refetchStats = useCallback(() => {
    loadStats();
  }, [loadStats]);

  const refetchAll = useCallback(() => {
    loadTasks(queryParams);
    loadStats();
  }, [loadTasks, loadStats, queryParams]);

  // Computed loading state
  const isLoading = loading.tasks || loading.stats;
  const isInitialLoading = loading.tasks && loading.stats && tasks.length === 0;

  // Update task status
  const updateTaskStatus = useCallback(async (taskId: string, status: TaskStatus) => {
    try {
      await taskService.updateTaskStatus(taskId, { status });
      // Optimistic update
      setTasks(prev => prev.map(t =>
        t._id === taskId ? { ...t, status } : t
      ));
      // Refetch to get accurate data
      refetchTasks();
      refetchStats();
      return { success: true };
    } catch (err) {
      throw parseError(err);
    }
  }, [refetchTasks, refetchStats]);

  // Delete task
  const deleteTask = useCallback(async (taskId: string) => {
    try {
      await taskService.deleteTask(taskId);
      // Optimistic update
      setTasks(prev => prev.filter(t => t._id !== taskId));
      // Refetch to get accurate pagination
      refetchTasks();
      refetchStats();
      return { success: true };
    } catch (err) {
      throw parseError(err);
    }
  }, [refetchTasks, refetchStats]);

  // Submit health report
  const submitHealthReport = useCallback(async (taskId: string, report: HealthReport) => {
    try {
      await taskService.submitHealthReport(taskId, report);
      setTasks(prev => prev.map(t =>
        t._id === taskId ? { ...t, hasHealthReport: true } : t
      ));
      return { success: true };
    } catch (err) {
      throw parseError(err);
    }
  }, []);

  // Save draft health report
  const saveDraftHealthReport = useCallback(async (taskId: string, report: HealthReport) => {
    try {
      // await taskService.saveDraftHealthReport(taskId, report);
      return { success: true };
    } catch (err) {
      throw parseError(err);
    }
  }, []);

  // Get health report
  const getHealthReport = useCallback(async (taskId: string): Promise<HealthReport | null> => {
    try {
      const data = await taskService.getHealthReport(taskId);
      return data.data ?? null;
    } catch (err) {
      console.error('Failed to get health report:', err);
      return null;
    }
  }, []);

  return {
    // Data
    tasks,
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
    activeTab,
    setActiveTab: handleTabChange,
    sortConfig,
    setSortConfig: handleSortChange,
    currentPage,
    itemsPerPage,

    // Pagination handler
    handlePageChange,
    handleSortChange,

    // Actions
    updateTaskStatus,
    deleteTask,
    submitHealthReport,
    saveDraftHealthReport,
    getHealthReport,

    // Refetch
    refetchTasks,
    refetchStats,
    refetchAll,
  };
}