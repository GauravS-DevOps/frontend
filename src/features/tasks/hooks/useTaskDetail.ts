// hooks/useTaskDetail.ts
import { useState, useEffect, useCallback } from 'react';
import { taskService } from '@/services/tasks.service';
import {
  Task,
  TaskAsset,
  HealthReport,
  VisualInspection,
  ElectricalTest,
  OilAnalysis,
  WorkLogEntry,
  SparePartEntry,
  IncidentReport,
  Engineer,
  TaskDetailEditForm,
  TaskReassignForm,
  TaskStatusUpdateForm
} from '../tasks.skip.types';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { sanitizeTask } from '../tasks.utils';

// ============================================================================
// Types
// ============================================================================

// Track loading states for different modules
interface ModuleLoading {
  task: boolean;
  asset: boolean;
  healthReport: boolean;
  healthReportSections: boolean;
  engineers: boolean;
}

// Track errors for different modules
interface ModuleErrors {
  task: ApiError | null;
  asset: ApiError | null;
  healthReport: ApiError | null;
  healthReportSections: ApiError | null;
  engineers: ApiError | null;
}

// Health report sections data
interface HealthReportSections {
  visualInspection: VisualInspection | null;
  electricalTest: ElectricalTest | null;
  oilAnalysis: OilAnalysis | null;
  workLogs: WorkLogEntry[];
  spareParts: SparePartEntry[];
  incidentReport: IncidentReport | null;
}

// ============================================================================
// Constants
// ============================================================================

const INITIAL_LOADING: ModuleLoading = {
  task: true,
  asset: false,
  healthReport: false,
  healthReportSections: false,
  engineers: false,
};

const INITIAL_ERRORS: ModuleErrors = {
  task: null,
  asset: null,
  healthReport: null,
  healthReportSections: null,
  engineers: null,
};

const INITIAL_HEALTH_SECTIONS: HealthReportSections = {
  visualInspection: null,
  electricalTest: null,
  oilAnalysis: null,
  workLogs: [],
  spareParts: [],
  incidentReport: null,
};

// ============================================================================
// Hook
// ============================================================================

export function useTaskDetail(taskId: string | undefined) {
  // Data states
  const [task, setTask] = useState<Task | null>(null);
  const [asset, setAsset] = useState<TaskAsset | null>(null);
  const [healthReport, setHealthReport] = useState<HealthReport | null>(null);
  const [healthReportSections, setHealthReportSections] = useState<HealthReportSections>(INITIAL_HEALTH_SECTIONS);
  const [availableEngineers, setAvailableEngineers] = useState<Engineer[]>([]);

  // Separate loading states
  const [loading, setLoading] = useState<ModuleLoading>(INITIAL_LOADING);

  // Separate error states
  const [errors, setErrors] = useState<ModuleErrors>(INITIAL_ERRORS);

  // ============================================================================
  // Load Functions
  // ============================================================================

  // Load task
  const loadTask = useCallback(async (): Promise<Task | null> => {
    if (!taskId) {
      setLoading(prev => ({ ...prev, task: false }));
      return null;
    }

    try {
      setLoading(prev => ({ ...prev, task: true }));
      setErrors(prev => ({ ...prev, task: null }));

      const response = await taskService.getTaskById(taskId);
      const taskData = response.data ?? null;
      
      if (!taskData) {
        setErrors(prev => ({ 
          ...prev, 
          task: { message: 'Task not found', code: 404 } 
        }));
        return null;
      }

      setTask(sanitizeTask(taskData));
      return taskData;
    } catch (err) {
      const parsedError = parseError(err);
      setErrors(prev => ({ ...prev, task: parsedError }));
      console.error('Failed to load task:', err);
      return null;
    } finally {
      setLoading(prev => ({ ...prev, task: false }));
    }
  }, [taskId]);

  // Load asset
  const loadAsset = useCallback(async (assetId: string) => {
    if (!assetId) return;

    try {
      setLoading(prev => ({ ...prev, asset: true }));
      setErrors(prev => ({ ...prev, asset: null }));

      const response = await taskService.getTaskAsset(assetId);
      setAsset(response.data ?? null);
    } catch (err) {
      const parsedError = parseError(err);
      setErrors(prev => ({ ...prev, asset: parsedError }));
      console.error('Failed to load asset:', err);
    } finally {
      setLoading(prev => ({ ...prev, asset: false }));
    }
  }, []);

  // Load health report
  const loadHealthReport = useCallback(async () => {
    if (!taskId) return;

    try {
      setLoading(prev => ({ ...prev, healthReport: true }));
      setErrors(prev => ({ ...prev, healthReport: null }));

      const response = await taskService.getHealthReport(taskId);
      setHealthReport(response.data ?? null);
    } catch (err) {
      const parsedError = parseError(err);
      setErrors(prev => ({ ...prev, healthReport: parsedError }));
      console.error('Failed to load health report:', err);
    } finally {
      setLoading(prev => ({ ...prev, healthReport: false }));
    }
  }, [taskId]);

  // Load health report sections
  const loadHealthReportSections = useCallback(async () => {
    if (!taskId) return;

    try {
      setLoading(prev => ({ ...prev, healthReportSections: true }));
      setErrors(prev => ({ ...prev, healthReportSections: null }));

      const [
        visualData,
        electricalData,
        oilData,
        workLogsData,
        sparePartsData,
        incidentData
      ] = await Promise.allSettled([
        taskService.getHealthReportSection(taskId, 'visualInspection'),
        taskService.getHealthReportSection(taskId, 'electricalTest'),
        taskService.getHealthReportSection(taskId, 'oilAnalysis'),
        taskService.getHealthReportSection(taskId, 'workLogs'),
        taskService.getHealthReportSection(taskId, 'spareParts'),
        taskService.getHealthReportSection(taskId, 'incidentReport'),
      ]);

      // Helper to safely extract data from settled promises
      const extractData = <T>(result: PromiseSettledResult<any>, defaultValue: T): T => {
        if (result.status === 'fulfilled') {
          return result.value?.data ?? defaultValue;
        }
        return defaultValue;
      };

      setHealthReportSections({
        visualInspection: extractData(visualData, null),
        electricalTest: extractData(electricalData, null),
        oilAnalysis: extractData(oilData, null),
        workLogs: extractData(workLogsData, []),
        spareParts: extractData(sparePartsData, []),
        incidentReport: extractData(incidentData, null),
      });

      // Check if any failed and log errors
      const failedSections = [
        visualData,
        electricalData,
        oilData,
        workLogsData,
        sparePartsData,
        incidentData
      ].filter(r => r.status === 'rejected');

      if (failedSections.length > 0) {
        console.warn('Some health report sections failed to load:', failedSections);
      }
    } catch (err) {
      const parsedError = parseError(err);
      setErrors(prev => ({ ...prev, healthReportSections: parsedError }));
      console.error('Failed to load health report sections:', err);
    } finally {
      setLoading(prev => ({ ...prev, healthReportSections: false }));
    }
  }, [taskId]);

  // Load available engineers
  const loadAvailableEngineers = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, engineers: true }));
      setErrors(prev => ({ ...prev, engineers: null }));

      const response = await taskService.getAvailableEngineers();
      setAvailableEngineers(response.data ?? []);
    } catch (err) {
      const parsedError = parseError(err);
      setErrors(prev => ({ ...prev, engineers: parsedError }));
      console.error('Failed to load engineers:', err);
    } finally {
      setLoading(prev => ({ ...prev, engineers: false }));
    }
  }, []);

  // Load all related data
  const loadRelatedData = useCallback(async (taskData: Task) => {
    const promises: Promise<void>[] = [];

    // Load asset if assetId exists
    if (taskData?.assetId) {
      promises.push(loadAsset(taskData.assetId));
    }

    // Load other data
    promises.push(
      loadHealthReport(),
      loadHealthReportSections(),
      loadAvailableEngineers()
    );

    await Promise.allSettled(promises);
  }, [loadAsset, loadHealthReport, loadHealthReportSections, loadAvailableEngineers]);

  // ============================================================================
  // Effects
  // ============================================================================

  // Initial data load
  useEffect(() => {
    const initializeData = async () => {
      // Reset states when taskId changes
      setTask(null);
      setAsset(null);
      setHealthReport(null);
      setHealthReportSections(INITIAL_HEALTH_SECTIONS);
      setErrors(INITIAL_ERRORS);

      const taskData = await loadTask();
      if (taskData) {
        await loadRelatedData(taskData);
      }
    };

    if (taskId) {
      initializeData();
    } else {
      // Reset loading state if no taskId
      setLoading(INITIAL_LOADING);
      setLoading(prev => ({ ...prev, task: false }));
    }
  }, [taskId]); // Intentionally not including loadTask and loadRelatedData to prevent infinite loops

  // ============================================================================
  // Actions
  // ============================================================================

  // Update task
  const updateTask = useCallback(async (data: TaskDetailEditForm) => {
    if (!taskId) {
      throw new Error('Task ID is required');
    }

    try {
      const response = await taskService.updateTask(taskId, data);
      const updatedTask = response.data ?? null;
      setTask(updatedTask);
      return { success: true, data: updatedTask };
    } catch (err) {
      const parsedError = parseError(err);
      console.error('Failed to update task:', err);
      throw parsedError;
    }
  }, [taskId]);

  // Reassign task
  const reassignTask = useCallback(async (data: TaskReassignForm) => {
    if (!taskId) {
      throw new Error('Task ID is required');
    }

    try {
      const response = await taskService.reassignTask(taskId, data);
      const updatedTask = response.data ?? null;
      setTask(updatedTask);
      return { success: true, data: updatedTask };
    } catch (err) {
      const parsedError = parseError(err);
      console.error('Failed to reassign task:', err);
      throw parsedError;
    }
  }, [taskId]);

  // Update task status
  const updateStatus = useCallback(async (data: TaskStatusUpdateForm) => {
    if (!taskId) {
      throw new Error('Task ID is required');
    }

    try {
      // Optimistic update
      setTask(prev => prev ? { ...prev, status: data.status } : null);

      const response = await taskService.updateTaskStatus(taskId, data);
      const updatedTask = response.data ?? null;
      setTask(updatedTask);
      return { success: true, data: updatedTask };
    } catch (err) {
      // Revert optimistic update on error
      await loadTask();
      const parsedError = parseError(err);
      console.error('Failed to update status:', err);
      throw parsedError;
    }
  }, [taskId, loadTask]);

  // ============================================================================
  // Refetch Functions
  // ============================================================================

  const refetchTask = useCallback(async () => {
    return await loadTask();
  }, [loadTask]);

  const refetchAsset = useCallback(async () => {
    if (task?.assetId) {
      await loadAsset(task.assetId);
    }
  }, [task?.assetId, loadAsset]);

  const refetchHealthReport = useCallback(async () => {
    await loadHealthReport();
  }, [loadHealthReport]);

  const refetchHealthReportSections = useCallback(async () => {
    await loadHealthReportSections();
  }, [loadHealthReportSections]);

  const refetchEngineers = useCallback(async () => {
    await loadAvailableEngineers();
  }, [loadAvailableEngineers]);

  const refetchAll = useCallback(async () => {
    const taskData = await loadTask();
    if (taskData) {
      await loadRelatedData(taskData);
    }
  }, [loadTask, loadRelatedData]);

  // ============================================================================
  // Computed States
  // ============================================================================

  // Overall loading state
  const isLoading = Object.values(loading).some(Boolean);
  
  // Initial loading (task is loading and we don't have data yet)
  const isInitialLoading = loading.task && !task;
  
  // Task specific loading
  const isTaskLoading = loading.task;
  
  // Related data loading
  const isRelatedDataLoading = 
    loading.asset || 
    loading.healthReport || 
    loading.healthReportSections || 
    loading.engineers;

  // Check if there are any errors
  const hasErrors = Object.values(errors).some(error => error !== null);
  
  // Primary error (task error takes precedence)
  const primaryError = errors.task || Object.values(errors).find(e => e !== null) || null;

  // Check if task exists
  const taskExists = task !== null;

  // ============================================================================
  // Return
  // ============================================================================

  return {
    // Data
    task,
    asset,
    healthReport,
    visualInspection: healthReportSections.visualInspection,
    electricalTest: healthReportSections.electricalTest,
    oilAnalysis: healthReportSections.oilAnalysis,
    workLogs: healthReportSections.workLogs,
    spareParts: healthReportSections.spareParts,
    incidentReport: healthReportSections.incidentReport,
    availableEngineers,

    // Loading states
    loading,
    isLoading,
    isInitialLoading,
    isTaskLoading,
    isRelatedDataLoading,

    // Error states
    errors,
    hasErrors,
    primaryError,

    // Computed states
    taskExists,

    // Actions
    updateTask,
    reassignTask,
    updateStatus,

    // Refetch functions
    refetchTask,
    refetchAsset,
    refetchHealthReport,
    refetchHealthReportSections,
    refetchEngineers,
    refetchAll,
  };
}

// ============================================================================
// Type Export
// ============================================================================

export type UseTaskDetailReturn = ReturnType<typeof useTaskDetail>;