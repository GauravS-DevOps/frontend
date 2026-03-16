// features/dashboard/hooks/useDashboard.ts

import { useState, useEffect, useCallback, useMemo } from 'react';
import { dashboardService as mockDashboardService } from '@/services/dashboard.service';
import {
  DashboardStat,
  TaskCompletionDataPoint,
  StaffActivityData,
  RecentActivityItem,
  TopPerformer,
  DashboardPeriod,
} from '../dashboard.types';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { REFRESH_INTERVAL } from '../dashboard.config';

// Module-level loading states
interface ModuleLoading {
  stats: boolean;
  taskCompletion: boolean;
  staffActivity: boolean;
  recentActivities: boolean;
  topPerformers: boolean;
}

// Module-level error states
interface ModuleErrors {
  stats: ApiError | null;
  taskCompletion: ApiError | null;
  staffActivity: ApiError | null;
  recentActivities: ApiError | null;
  topPerformers: ApiError | null;
}

export function useDashboard() {
  // Data states
  const [stats, setStats] = useState<DashboardStat[]>([]);
  const [taskCompletion, setTaskCompletion] = useState<TaskCompletionDataPoint[]>([]);
  const [staffActivity, setStaffActivity] = useState<StaffActivityData[]>([]);
  const [recentActivities, setRecentActivities] = useState<RecentActivityItem[]>([]);
  const [topPerformers, setTopPerformers] = useState<TopPerformer[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  // Period filter
  const [period, setPeriod] = useState<DashboardPeriod>('week');

  // Loading states
  const [loading, setLoading] = useState<ModuleLoading>({
    stats: true,
    taskCompletion: true,
    staffActivity: true,
    recentActivities: true,
    topPerformers: true,
  });

  // Error states
  const [errors, setErrors] = useState<ModuleErrors>({
    stats: null,
    taskCompletion: null,
    staffActivity: null,
    recentActivities: null,
    topPerformers: null,
  });

  // Load stats
  const loadStats = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, stats: true }));
      setErrors((prev) => ({ ...prev, stats: null }));

      const response = await mockDashboardService.getStats(period);

      if (response.success) {
        setStats(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load stats');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, stats: parseError(err) }));
      console.error('Failed to load stats:', err);
    } finally {
      setLoading((prev) => ({ ...prev, stats: false }));
    }
  }, [period]);

  // Load task completion data
  const loadTaskCompletion = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, taskCompletion: true }));
      setErrors((prev) => ({ ...prev, taskCompletion: null }));

      const response = await mockDashboardService.getTaskCompletion({ period });

      if (response.success) {
        setTaskCompletion(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load task completion');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, taskCompletion: parseError(err) }));
      console.error('Failed to load task completion:', err);
    } finally {
      setLoading((prev) => ({ ...prev, taskCompletion: false }));
    }
  }, [period]);

  // Load staff activity
  const loadStaffActivity = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, staffActivity: true }));
      setErrors((prev) => ({ ...prev, staffActivity: null }));

      const response = await mockDashboardService.getStaffActivity();

      if (response.success) {
        setStaffActivity(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load staff activity');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, staffActivity: parseError(err) }));
      console.error('Failed to load staff activity:', err);
    } finally {
      setLoading((prev) => ({ ...prev, staffActivity: false }));
    }
  }, []);

  // Load recent activities
  const loadRecentActivities = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, recentActivities: true }));
      setErrors((prev) => ({ ...prev, recentActivities: null }));

      const response = await mockDashboardService.getRecentActivities();

      if (response.success) {
        setRecentActivities(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load recent activities');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, recentActivities: parseError(err) }));
      console.error('Failed to load recent activities:', err);
    } finally {
      setLoading((prev) => ({ ...prev, recentActivities: false }));
    }
  }, []);

  // Load top performers
  const loadTopPerformers = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, topPerformers: true }));
      setErrors((prev) => ({ ...prev, topPerformers: null }));

      const response = await mockDashboardService.getTopPerformers({ period });

      if (response.success) {
        setTopPerformers(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load top performers');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, topPerformers: parseError(err) }));
      console.error('Failed to load top performers:', err);
    } finally {
      setLoading((prev) => ({ ...prev, topPerformers: false }));
    }
  }, [period]);

  // Load all data
  const loadAllData = useCallback(async () => {
    await Promise.all([
      loadStats(),
      loadTaskCompletion(),
      loadStaffActivity(),
      loadRecentActivities(),
      loadTopPerformers(),
    ]);
    setLastUpdated(new Date().toISOString());
  }, [loadStats, loadTaskCompletion, loadStaffActivity, loadRecentActivities, loadTopPerformers]);

  // Initial load
  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Auto-refresh (optional)
  useEffect(() => {
    const interval = setInterval(() => {
      loadRecentActivities();
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [loadRecentActivities]);

  // Reload when period changes
  useEffect(() => {
    loadStats();
    loadTaskCompletion();
    loadTopPerformers();
  }, [period, loadStats, loadTaskCompletion, loadTopPerformers]);

  // Computed loading states
  const isLoading = useMemo(() => {
    return Object.values(loading).some(Boolean);
  }, [loading]);

  const isInitialLoading = useMemo(() => {
    return loading.stats && stats.length === 0;
  }, [loading.stats, stats]);

  // Refetch functions
  const refetchStats = useCallback(() => {
    loadStats();
  }, [loadStats]);

  const refetchTaskCompletion = useCallback(() => {
    loadTaskCompletion();
  }, [loadTaskCompletion]);

  const refetchStaffActivity = useCallback(() => {
    loadStaffActivity();
  }, [loadStaffActivity]);

  const refetchRecentActivities = useCallback(() => {
    loadRecentActivities();
  }, [loadRecentActivities]);

  const refetchTopPerformers = useCallback(() => {
    loadTopPerformers();
  }, [loadTopPerformers]);

  const refetchAll = useCallback(() => {
    loadAllData();
  }, [loadAllData]);

  return {
    // Data
    stats,
    taskCompletion,
    staffActivity,
    recentActivities,
    topPerformers,
    lastUpdated,

    // Filter
    period,
    setPeriod,

    // Loading states
    loading,
    isLoading,
    isInitialLoading,

    // Error states
    errors,

    // Refetch functions
    refetchStats,
    refetchTaskCompletion,
    refetchStaffActivity,
    refetchRecentActivities,
    refetchTopPerformers,
    refetchAll,
  };
}

export default useDashboard;