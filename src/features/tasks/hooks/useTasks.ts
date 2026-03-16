import { useState, useEffect, useMemo, useCallback } from 'react';
import { taskService } from '@/services/tasks.service';
import { Task, TaskStats, TaskFilterTab, TaskStatus, HealthReport } from '../tasks.skip.types';
import { DEFAUTL_TASKS_STATS } from '../tasks.config';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { QueryState } from '@/api';
import { PaginationData, SortConfig } from '@/types/table.types';
import { sanitizeTasks } from '../tasks.utils';

// ============================================================================
// Types
// ============================================================================

interface ModuleErrors {
  tasks: ApiError | null;
  stats: ApiError | null;
}

interface ModuleLoading {
  tasks: boolean;
  stats: boolean;
}

interface TaskQueryParams {
  page: number;
  items_per_page: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  status?: string;
}

// ============================================================================
// Hook
// ============================================================================

export function useTasks() {
  // --- Data State ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats>(DEFAUTL_TASKS_STATS);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1, items_per_page: 10, total_records: 0, total_pages: 0,
  });

  // --- Loading & Error State ---
  const [loading, setLoading] = useState<ModuleLoading>({ tasks: true, stats: true });
  const [errors, setErrors] = useState<ModuleErrors>({ tasks: null, stats: null });

  // --- Filter & Pagination State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TaskFilterTab>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // --- Derived Query Params ---
  const queryParams = useMemo((): TaskQueryParams => {
    const params: TaskQueryParams = { page: currentPage, items_per_page: itemsPerPage };
    if (sortConfig) { params.sort = sortConfig.sort; params.order = sortConfig.order; }
    if (searchQuery) { params.search = searchQuery; }
    if (activeTab !== 'all') { params.status = activeTab; }
    return params;
  }, [currentPage, itemsPerPage, sortConfig, searchQuery, activeTab]);

  // --- API Calls ---
  const loadTasks = useCallback(async (params: QueryState) => {
    try {
      setLoading(prev => ({ ...prev, tasks: true }));
      setErrors(prev => ({ ...prev, tasks: null }));
      const response = await taskService.getTasks(params);
      setTasks(sanitizeTasks(response.data.data));
      setPagination(response.data.pagination);
    } catch (err) {
      setErrors(prev => ({ ...prev, tasks: parseError(err) }));
    } finally {
      setLoading(prev => ({ ...prev, tasks: false }));
    }
  }, []);

  const loadStats = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, stats: true }));
      setErrors(prev => ({ ...prev, stats: null }));
      const statsData = await taskService.getTaskStats();
      setStats(statsData.data || DEFAUTL_TASKS_STATS);
    } catch (err) {
      setErrors(prev => ({ ...prev, stats: parseError(err) }));
    } finally {
      setLoading(prev => ({ ...prev, stats: false }));
    }
  }, []);

  // --- Effects ---
  useEffect(() => { loadTasks(queryParams); }, [queryParams, loadTasks]);
  useEffect(() => { loadStats(); }, [loadStats]);

  // --- Filter Handlers (reset to page 1 on change) ---
  const handlePageChange = useCallback((page: number, perPage: number) => {
    setCurrentPage(page);
    setItemsPerPage(perPage);
  }, []);

  const handleSortChange = useCallback((config: SortConfig | null) => {
    setSortConfig(config);
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const handleTabChange = useCallback((tab: TaskFilterTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  }, []);

  // --- Refetch ---
  const refetchTasks = useCallback(() => loadTasks(queryParams), [loadTasks, queryParams]);
  const refetchStats = useCallback(() => loadStats(), [loadStats]);
  const refetchAll = useCallback(() => { refetchTasks(); refetchStats(); }, [refetchTasks, refetchStats]);

  // --- Mutations ---
  const updateTaskStatus = useCallback(async (taskId: string, status: TaskStatus) => {
    try {
      await taskService.updateTaskStatus(taskId, { status });
      setTasks(prev => prev.map(t => t._id === taskId ? { ...t, status } : t));
      refetchTasks();
      refetchStats();
    } catch (err) {
      throw parseError(err);
    }
  }, [refetchTasks, refetchStats]);

  const deleteTask = useCallback(async (taskId: string) => {
    try {
      await taskService.deleteTask(taskId);
      setTasks(prev => prev.filter(t => t._id !== taskId));
      refetchTasks();
      refetchStats();
    } catch (err) {
      throw parseError(err);
    }
  }, [refetchTasks, refetchStats]);

  const submitHealthReport = useCallback(async (taskId: string, report: HealthReport) => {
    try {
      await taskService.submitHealthReport(taskId, report);
      setTasks(prev => prev.map(t => t._id === taskId ? { ...t, hasHealthReport: true } : t));
    } catch (err) {
      throw parseError(err);
    }
  }, []);

  const saveDraftHealthReport = useCallback(async (_taskId: string, _report: HealthReport) => {
    // TODO: await taskService.saveDraftHealthReport(taskId, report);
    return { success: true };
  }, []);

  const getHealthReport = useCallback(async (taskId: string): Promise<HealthReport | null> => {
    try {
      const data = await taskService.getHealthReport(taskId);
      return data.data ?? null;
    } catch {
      return null;
    }
  }, []);

  // --- Return ---
  return {
    tasks, stats, pagination,
    loading, errors,
    searchQuery, setSearchQuery: handleSearchChange,
    activeTab, setActiveTab: handleTabChange,
    sortConfig, handlePageChange, handleSortChange,
    updateTaskStatus, deleteTask,
    submitHealthReport, saveDraftHealthReport, getHealthReport,
    refetchTasks, refetchStats, refetchAll,
  };
}