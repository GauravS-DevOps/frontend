// features/staff/hooks/useStaffDetail.ts

import { useState, useEffect, useCallback } from 'react';
import { staffService as mockStaffService } from '@/services/staff.service';
import {
  Staff,
  StaffOverview,
  AssignedArea,
  StaffTask,
  Achievement,
  ActivityLog,
} from '../staff.types';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { calculateLevel } from '../staff.utils';

export type StaffDetailTab = 'overview' | 'areas' | 'history' | 'achievements' | 'activity';

interface ModuleLoading {
  staff: boolean;
  overview: boolean;
  areas: boolean;
  history: boolean;
  achievements: boolean;
  activity: boolean;
  action: boolean;
}

interface ModuleErrors {
  staff: ApiError | null;
  overview: ApiError | null;
  areas: ApiError | null;
  history: ApiError | null;
  achievements: ApiError | null;
  activity: ApiError | null;
}

export function useStaffDetail(staffId: string) {
  // Data states
  const [staff, setStaff] = useState<Staff | null>(null);
  const [overview, setOverview] = useState<StaffOverview | null>(null);
  const [assignedAreas, setAssignedAreas] = useState<AssignedArea[]>([]);
  const [taskHistory, setTaskHistory] = useState<StaffTask[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityLog[]>([]);

  // Tab state
  const [activeTab, setActiveTab] = useState<StaffDetailTab>('overview');

  // Loading states
  const [loading, setLoading] = useState<ModuleLoading>({
    staff: true,
    overview: false,
    areas: false,
    history: false,
    achievements: false,
    activity: false,
    action: false,
  });

  // Error states
  const [errors, setErrors] = useState<ModuleErrors>({
    staff: null,
    overview: null,
    areas: null,
    history: null,
    achievements: null,
    activity: null,
  });

  // Load staff details
  const loadStaff = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading((prev) => ({ ...prev, staff: true }));
      setErrors((prev) => ({ ...prev, staff: null }));

      const response = await mockStaffService.getStaffById(staffId);

      if (response.success) {
        setStaff(response.data);
      } else {
        throw new Error(response.message || 'Failed to load staff');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, staff: parseError(err) }));
      console.error('Failed to load staff:', err);
    } finally {
      setLoading((prev) => ({ ...prev, staff: false }));
    }
  }, [staffId]);

  // Load overview
  const loadOverview = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading((prev) => ({ ...prev, overview: true }));
      setErrors((prev) => ({ ...prev, overview: null }));

      const response = await mockStaffService.getStaffOverview(staffId);

      if (response.success) {
        setOverview(response.data);
      } else {
        throw new Error(response.message || 'Failed to load overview');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, overview: parseError(err) }));
      console.error('Failed to load overview:', err);
    } finally {
      setLoading((prev) => ({ ...prev, overview: false }));
    }
  }, [staffId]);

  // Load assigned areas
  const loadAssignedAreas = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading((prev) => ({ ...prev, areas: true }));
      setErrors((prev) => ({ ...prev, areas: null }));

      const response = await mockStaffService.getAssignedAreas(staffId);

      if (response.success) {
        setAssignedAreas(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load areas');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, areas: parseError(err) }));
      console.error('Failed to load areas:', err);
    } finally {
      setLoading((prev) => ({ ...prev, areas: false }));
    }
  }, [staffId]);

  // Load task history
  const loadTaskHistory = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading((prev) => ({ ...prev, history: true }));
      setErrors((prev) => ({ ...prev, history: null }));

      const response = await mockStaffService.getTaskHistory(staffId, {} as any);

      if (response.success) {
        setTaskHistory(response.data.data || []);
      } else {
        throw new Error(response.message || 'Failed to load history');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, history: parseError(err) }));
      console.error('Failed to load history:', err);
    } finally {
      setLoading((prev) => ({ ...prev, history: false }));
    }
  }, [staffId]);

  // Load achievements
  const loadAchievements = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading((prev) => ({ ...prev, achievements: true }));
      setErrors((prev) => ({ ...prev, achievements: null }));

      const response = await mockStaffService.getAchievements(staffId);

      if (response.success) {
        setAchievements(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load achievements');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, achievements: parseError(err) }));
      console.error('Failed to load achievements:', err);
    } finally {
      setLoading((prev) => ({ ...prev, achievements: false }));
    }
  }, [staffId]);

  // Load activity log
  const loadActivityLog = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading((prev) => ({ ...prev, activity: true }));
      setErrors((prev) => ({ ...prev, activity: null }));

      const response = await mockStaffService.getActivityLog(staffId, {} as any);

      if (response.success) {
        setActivityLog(response.data.data || []);
      } else {
        throw new Error(response.message || 'Failed to load activity');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, activity: parseError(err) }));
      console.error('Failed to load activity:', err);
    } finally {
      setLoading((prev) => ({ ...prev, activity: false }));
    }
  }, [staffId]);

  // Load staff on mount
  useEffect(() => {
    loadStaff();
  }, [loadStaff]);

  // Load tab data when tab changes
  useEffect(() => {
    switch (activeTab) {
      case 'overview':
        if (!overview) loadOverview();
        break;
      case 'areas':
        if (assignedAreas.length === 0) loadAssignedAreas();
        break;
      case 'history':
        if (taskHistory.length === 0) loadTaskHistory();
        break;
      case 'achievements':
        if (achievements.length === 0) loadAchievements();
        break;
      case 'activity':
        if (activityLog.length === 0) loadActivityLog();
        break;
    }
  }, [
    activeTab,
    overview,
    assignedAreas,
    taskHistory,
    achievements,
    activityLog,
    loadOverview,
    loadAssignedAreas,
    loadTaskHistory,
    loadAchievements,
    loadActivityLog,
  ]);

  // Computed values
  const level = staff ? calculateLevel(staff.points) : 1;

  // Actions
  const assignTask = useCallback(
    async (taskId: string, priority?: string) => {
      if (!staffId) return { success: false };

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
    [staffId]
  );

  const contactStaff = useCallback(
    async (message: string) => {
      if (!staffId) return { success: false };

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
    },
    [staffId]
  );

  // Refetch functions
  const refetchStaff = useCallback(() => {
    loadStaff();
  }, [loadStaff]);

  const refetchAll = useCallback(() => {
    loadStaff();
    loadOverview();
    loadAssignedAreas();
    loadTaskHistory();
    loadAchievements();
    loadActivityLog();
  }, [
    loadStaff,
    loadOverview,
    loadAssignedAreas,
    loadTaskHistory,
    loadAchievements,
    loadActivityLog,
  ]);

  return {
    // Data
    staff,
    overview,
    assignedAreas,
    taskHistory,
    achievements,
    activityLog,
    level,

    // Tab
    activeTab,
    setActiveTab,

    // Loading states
    loading,

    // Error states
    errors,

    // Actions
    assignTask,
    contactStaff,

    // Refetch
    refetchStaff,
    refetchAll,
  };
}

export default useStaffDetail;