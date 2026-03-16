import { useState, useEffect, useCallback, useMemo } from 'react';
import { taskService } from '@/services/tasks.service';
import { parseError } from '@/lib/utils';

import type {
  Task,
  TaskDetailData,
  TaskDetailEditForm,
  TaskReassignForm,
  TaskStatusUpdateForm,
  UseTaskDetailReturn,
} from '../taskDetail.types';

import { extractTaskDetailData, sanitizeTask, buildEditFormData } from '../taskDetail.utils';

// ============================================================================
// HOOK
// ============================================================================

export function useTaskDetail(taskId: string | undefined): UseTaskDetailReturn {
  // ── Raw API data ──────────────────────────────────────────────────────────
  const [rawTask, setRawTask] = useState<Task | null>(null);
  const [rawData, setRawData] = useState<TaskDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<{ message: string; code?: number } | null>(null);

  // ── Fetch all data in a single orchestrated call ──────────────────────────
  const fetchAllData = useCallback(async () => {
    if (!taskId) {
      setIsLoading(false);
      setError({ message: 'Task ID is required', code: 400 });
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      // Parallel fetch — all calls fire together
      const [
        taskRes,
        healthSections,
        engineersRes,
      ] = await Promise.allSettled([
        taskService.getTaskById(taskId),
        Promise.allSettled([
          taskService.getHealthReportSection(taskId, 'visualInspection'),
          taskService.getHealthReportSection(taskId, 'electricalTest'),
          taskService.getHealthReportSection(taskId, 'oilAnalysis'),
          taskService.getHealthReportSection(taskId, 'workLogs'),
          taskService.getHealthReportSection(taskId, 'spareParts'),
          taskService.getHealthReportSection(taskId, 'incidentReport'),
        ]),
        taskService.getAvailableEngineers(),
      ]);

      // ── Extract task ────────────────────────────────────────────────────
      if (taskRes.status === 'rejected' || !taskRes.value?.data) {
        setError({ message: 'Task not found', code: 404 });
        setIsLoading(false);
        return;
      }

      const taskData = sanitizeTask(taskRes.value.data as any);
      setRawTask(taskData);

      // ── Extract health report sections ──────────────────────────────────
      const sections =
        healthSections.status === 'fulfilled' ? healthSections.value : [];

      const safeExtract = <T>(result: PromiseSettledResult<any>, fallback: T): T => {
        if (result?.status === 'fulfilled') return result.value?.data ?? fallback;
        return fallback;
      };

      const [visualRes, electricalRes, oilRes, workLogsRes, sparePartsRes, incidentRes] =
        sections as PromiseSettledResult<any>[];

      // ── Fetch asset if assetId exists ───────────────────────────────────
      let assetData = null;
      if (taskData.assetId) {
        try {
          const assetRes = await taskService.getTaskAsset(taskData.assetId);
          assetData = assetRes.data ?? null;
        } catch {
          // Non-critical — asset info can be null
        }
      }

      // ── Extract engineers ───────────────────────────────────────────────
      const engineers =
        engineersRes.status === 'fulfilled'
          ? engineersRes.value?.data ?? []
          : [];

      // ── Build final data ────────────────────────────────────────────────
      const detailData: TaskDetailData = {
        task: taskData,
        asset: assetData,
        visualInspection: safeExtract(visualRes, null),
        electricalTest: safeExtract(electricalRes, null),
        oilAnalysis: safeExtract(oilRes, null),
        workLogs: safeExtract(workLogsRes, []),
        spareParts: safeExtract(sparePartsRes, []),
        incidentReport: safeExtract(incidentRes, null),
        availableEngineers: engineers,
      };

      setRawData(detailData);
    } catch (err) {
      const parsed = parseError(err);
      setError({ message: parsed.message, code: parsed.code });
    } finally {
      setIsLoading(false);
    }
  }, [taskId]);

  // ── Initial load ──────────────────────────────────────────────────────────
  useEffect(() => {
    setRawTask(null);
    setRawData(null);
    setError(null);
    fetchAllData();
  }, [fetchAllData]);

  // ── Distributed data via useMemo ──────────────────────────────────────────
  const data = useMemo<TaskDetailData | null>(() => {
    if (!rawData) return null;
    return rawData;
  }, [rawData]);

  // ── Actions ───────────────────────────────────────────────────────────────
  const updateTask = useCallback(
    async (formData: TaskDetailEditForm) => {
      if (!taskId) throw new Error('Task ID is required');
      const response = await taskService.updateTask(taskId, formData);
      const updated = response.data ? sanitizeTask(response.data) : null;
      if (updated && rawData) {
        setRawData({ ...rawData, task: updated });
        setRawTask(updated);
      }
    },
    [taskId, rawData]
  );

  const reassignTask = useCallback(
    async (formData: TaskReassignForm) => {
      if (!taskId) throw new Error('Task ID is required');
      const response = await taskService.reassignTask(taskId, formData);
      const updated = response.data ? sanitizeTask(response.data) : null;
      if (updated && rawData) {
        setRawData({ ...rawData, task: updated });
        setRawTask(updated);
      }
    },
    [taskId, rawData]
  );

  const updateStatus = useCallback(
    async (formData: TaskStatusUpdateForm) => {
      if (!taskId) throw new Error('Task ID is required');

      // Optimistic
      if (rawData) {
        setRawData({ ...rawData, task: { ...rawData.task, status: formData.newStatus } });
      }

      try {
        const response = await taskService.updateTaskStatus(taskId, formData);
        const updated = response.data ? sanitizeTask(response.data) : null;
        if (updated && rawData) {
          setRawData({ ...rawData, task: updated });
          setRawTask(updated);
        }
      } catch (err) {
        // Revert on failure
        await fetchAllData();
        throw err;
      }
    },
    [taskId, rawData, fetchAllData]
  );

  // ── Return ────────────────────────────────────────────────────────────────
  return {
    data,
    isLoading,
    isError: !!error,
    error,
    updateTask,
    reassignTask,
    updateStatus,
    refetch: fetchAllData,
  };
}

export default useTaskDetail;