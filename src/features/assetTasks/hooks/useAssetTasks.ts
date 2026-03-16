// features/assetTasks/hooks/useAssetTasks.ts

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
    AssetTask,
    AssetTaskStats,
    AssetTaskFilterTab
} from '../assetTasks.types';
import { DEFAULT_ASSET_TASK_STATS } from '../assetTasks.config';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';


import { transformerService } from '@/services/transformers.service';
// import { assetTasksService } from '@/services/assetTasks.service';

// ============================================
// Types
// ============================================
interface ModuleErrors {
    tasks: ApiError | null;
    stats: ApiError | null;
}

interface ModuleLoading {
    tasks: boolean;
    stats: boolean;
}

interface UseAssetTasksProps {
    assetId: string;
    isOpen: boolean;
}

// ============================================
// Hook
// ============================================
export function useAssetTasks({ assetId, isOpen }: UseAssetTasksProps) {
    // ============================================
    // State - Data
    // ============================================
    const [tasks, setTasks] = useState<AssetTask[]>([]);
    const [stats, setStats] = useState<AssetTaskStats>(DEFAULT_ASSET_TASK_STATS);

    // ============================================
    // State - Loading (per module)
    // ============================================
    const [loading, setLoading] = useState<ModuleLoading>({
        tasks: false,
        stats: false,
    });

    // ============================================
    // State - Errors (per module)
    // ============================================
    const [errors, setErrors] = useState<ModuleErrors>({
        tasks: null,
        stats: null,
    });

    // ============================================
    // State - Filters
    // ============================================
    const [filterStatus, setFilterStatus] = useState<AssetTaskFilterTab>('all');
    const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

    // ============================================
    // API Calls - Fetch Functions
    // ============================================
    const loadTasks = useCallback(async (id: string) => {
        try {
            setLoading(prev => ({ ...prev, tasks: true }));
            setErrors(prev => ({ ...prev, tasks: null }));

            // Replace with actual API call
            // const response = await assetTasksService.getTasksByAssetId(id);
            // setTasks(response.data || []);

            // Mock data call
            const fetchedTasks = await transformerService.getTasksByAssetId(id);
            setTasks(fetchedTasks.data.data || []);
        } catch (err) {
            setErrors(prev => ({ ...prev, tasks: parseError(err) }));
            console.error('Failed to load tasks:', err);
        } finally {
            setLoading(prev => ({ ...prev, tasks: false }));
        }
    }, [transformerService]);

    const loadStats = useCallback(async (id: string) => {
        try {
            setLoading(prev => ({ ...prev, stats: true }));
            setErrors(prev => ({ ...prev, stats: null }));

            // Replace with actual API call
            // const response = await assetTasksService.getTaskStatsByAssetId(id);
            // setStats(response.data || DEFAULT_ASSET_TASK_STATS);

            // Mock data call
            const fetchedStats = await transformerService.getTaskStatsByAssetId(id);
            setStats(fetchedStats.data || DEFAULT_ASSET_TASK_STATS);
        } catch (err) {
            setErrors(prev => ({ ...prev, stats: parseError(err) }));
            console.error('Failed to load stats:', err);
        } finally {
            setLoading(prev => ({ ...prev, stats: false }));
        }
    }, [transformerService]);

    console.log({assetId,isOpen});
    

    // ============================================
    // Effects
    // ============================================
    useEffect(() => {
        if (assetId) {
            loadTasks(assetId);
            loadStats(assetId);
        }
    }, [isOpen, assetId, loadTasks, loadStats]);

    // Reset state when modal closes
    useEffect(() => {
        if (!isOpen) {
            setFilterStatus('all');
            setExpandedTaskId(null);
            setErrors({ tasks: null, stats: null });
        }
    }, [isOpen]);

    // ============================================
    // Filtered Tasks (memoized)
    // ============================================
    const filteredTasks = useMemo(() => {
        if (filterStatus === 'all') {
            return tasks;
        }
        return tasks.filter(task => task.status === filterStatus);
    }, [tasks, filterStatus]);

    // ============================================
    // Handlers
    // ============================================
    const handleFilterChange = useCallback((filter: AssetTaskFilterTab) => {
        setFilterStatus(filter);
    }, []);

    const handleExpandTask = useCallback((taskId: string) => {
        setExpandedTaskId(prev => (prev === taskId ? null : taskId));
    }, []);

    const collapseAllTasks = useCallback(() => {
        setExpandedTaskId(null);
    }, []);

    // ============================================
    // Refetch Functions
    // ============================================
    const refetchTasks = useCallback(() => {
        if (assetId) {
            loadTasks(assetId);
        }
    }, [assetId, loadTasks]);

    const refetchStats = useCallback(() => {
        if (assetId) {
            loadStats(assetId);
        }
    }, [assetId, loadStats]);

    const refetchAll = useCallback(() => {
        if (assetId) {
            loadTasks(assetId);
            loadStats(assetId);
        }
    }, [assetId, loadTasks, loadStats]);

    // ============================================
    // Computed States
    // ============================================
    const isLoading = loading.tasks || loading.stats;
    const isInitialLoading = loading.tasks && loading.stats && tasks.length === 0;
    const hasErrors = errors.tasks !== null || errors.stats !== null;
    const isEmpty = !loading.tasks && tasks.length === 0;
    const isFilteredEmpty = !loading.tasks && filteredTasks.length === 0;

    // ============================================
    // Return
    // ============================================
    return {
        // Data
        tasks,
        filteredTasks,
        stats,

        // Loading states
        loading,
        isLoading,
        isInitialLoading,

        // Error states
        errors,
        hasErrors,

        // Filter state
        filterStatus,
        setFilterStatus: handleFilterChange,

        // Expand state
        expandedTaskId,
        handleExpandTask,
        collapseAllTasks,

        // Empty states
        isEmpty,
        isFilteredEmpty,

        // Refetch
        refetchTasks,
        refetchStats,
        refetchAll,
    };
}