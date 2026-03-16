// features/transformers/hooks/useTransformers.ts

import { useState, useEffect, useMemo, useCallback } from 'react';
import dayjs from 'dayjs';
import { transformerService } from '@/services/transformers.service';
import {
    Transformer,
    TransformerFormData,
    TransformerStatus,
    TransformerFilters,
    DashboardStatsResponse,
} from '@/types/transformers.types';
import {
    DEFAULT_TRANSFORMER_FILTERS,
    HEALTH_THRESHOLDS,
} from '../transformers.config';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { PaginationData, SortConfig } from '@/types/table.types';
import { QueryState } from '@/api';
import { DEFAULT_DASHBOARD_STATS } from '../transformers.config';
import { Discom, Feeder } from '@/types/hierarchy.types';
import { Store } from '@/types/store.types';

// ============================================
// Types
// ============================================
interface ModuleErrors {
    transformers: ApiError | null;
    stats: ApiError | null;
    feeders: ApiError | null;
    discoms: ApiError | null;
    warehouses: ApiError | null;
}

interface ModuleLoading {
    transformers: boolean;
    stats: boolean;
    feeders: boolean;
    discoms: boolean;
    warehouses: boolean;
    creating: boolean;
    updating: boolean;
    deleting: boolean;
}

interface QueryParams {
    page: number;
    items_per_page: number;
    sort?: string;
    order?: 'asc' | 'desc';
    search?: string;
    status?: string;
    health?: string;
    location?: string;
    capacity?: string;
}

// ============================================
// Hook
// ============================================
export function useTransformers() {
    // ============================================
    // State - Data
    // ============================================
    const [transformers, setTransformers] = useState<Transformer[]>([]);
    const [stats, setStats] = useState<DashboardStatsResponse>(DEFAULT_DASHBOARD_STATS);
    const [feeders, setFeeders] = useState<Feeder[]>([]);
    const [discoms, setDiscoms] = useState<Discom[]>([]);
    const [warehouses, setWarehouses] = useState<Store[]>([]);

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
        transformers: true,
        stats: true,
        feeders: false,
        discoms: false,
        warehouses: false,
        creating: false,
        updating: false,
        deleting: false,
    });

    // ============================================
    // State - Errors (per module)
    // ============================================
    const [errors, setErrors] = useState<ModuleErrors>({
        transformers: null,
        stats: null,
        feeders: null,
        discoms: null,
        warehouses: null,
    });

    // ============================================
    // State - Filters & Pagination
    // ============================================
    const [filters, setFilters] = useState<TransformerFilters>(DEFAULT_TRANSFORMER_FILTERS);
    const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // ============================================
    // Computed - Unique Capacities
    // ============================================
    const uniqueCapacities = useMemo(() => {
        const caps = new Set(transformers.map(t => t.capacity).filter(Boolean));
        return Array.from(caps).sort();
    }, [transformers]);

    // ============================================
    // Computed - Has Active Filters
    // ============================================
    const hasActiveFilters = useMemo(() => {
        return (
            filters.searchQuery !== '' ||
            filters.healthFilter !== 'all' ||
            filters.locationFilter !== 'all' ||
            filters.capacityFilter !== 'all' ||
            filters.statusFilter !== 'all'
        );
    }, [filters]);

    // ============================================
    // Memoized Query Params
    // ============================================
    const queryParams = useMemo((): QueryParams => {
        const params: QueryParams = {
            page: currentPage,
            items_per_page: itemsPerPage,
        };

        if (sortConfig) {
            params.sort = sortConfig.sort;
            params.order = sortConfig.order;
        }

        if (filters.searchQuery) {
            params.search = filters.searchQuery;
        }

        if (filters.statusFilter && filters.statusFilter !== 'all') {
            params.status = filters.statusFilter;
        }

        if (filters.healthFilter !== 'all') {
            params.health = filters.healthFilter;
        }

        if (filters.locationFilter !== 'all') {
            params.location = filters.locationFilter;
        }

        if (filters.capacityFilter !== 'all') {
            params.capacity = filters.capacityFilter;
        }

        return params;
    }, [currentPage, itemsPerPage, sortConfig, filters]);

    // ============================================
    // API Calls - Fetch Functions
    // ============================================
    const loadTransformers = useCallback(async (params: QueryState) => {
        try {
            setLoading(prev => ({ ...prev, transformers: true }));
            setErrors(prev => ({ ...prev, transformers: null }));

            const response = await transformerService.getTransformers(params);
            setTransformers(response.data.data || []);
            setPagination(response.data.pagination);
        } catch (err) {
            setErrors(prev => ({ ...prev, transformers: parseError(err) }));
            console.error('Failed to load transformers:', err);
        } finally {
            setLoading(prev => ({ ...prev, transformers: false }));
        }
    }, []);

    const loadStats = useCallback(async () => {
        try {
            setLoading(prev => ({ ...prev, stats: true }));
            setErrors(prev => ({ ...prev, stats: null }));

            const response = await transformerService.getTransformerStats();
            setStats(response.data);
        } catch (err) {
            setErrors(prev => ({ ...prev, stats: parseError(err) }));
            console.error('Failed to load stats:', err);
        } finally {
            setLoading(prev => ({ ...prev, stats: false }));
        }
    }, []);

    const loadFeeders = useCallback(async () => {
        try {
            setLoading(prev => ({ ...prev, feeders: true }));
            setErrors(prev => ({ ...prev, feeders: null }));

            const response = await transformerService.getFeeders();
            setFeeders(response.data.data || []);
        } catch (err) {
            setErrors(prev => ({ ...prev, feeders: parseError(err) }));
            console.error('Failed to load feeders:', err);
        } finally {
            setLoading(prev => ({ ...prev, feeders: false }));
        }
    }, []);

    const loadDiscoms = useCallback(async () => {
        try {
            setLoading(prev => ({ ...prev, discoms: true }));
            setErrors(prev => ({ ...prev, discoms: null }));

            const response = await transformerService.getDiscoms();
            setDiscoms(response.data.data || []);
        } catch (err) {
            setErrors(prev => ({ ...prev, discoms: parseError(err) }));
            console.error('Failed to load discoms:', err);
        } finally {
            setLoading(prev => ({ ...prev, discoms: false }));
        }
    }, []);

    const loadWarehouses = useCallback(async () => {
        try {
            setLoading(prev => ({ ...prev, warehouses: true }));
            setErrors(prev => ({ ...prev, warehouses: null }));

            const response = await transformerService.getWarehouses();
            setWarehouses(response.data.data || []);
        } catch (err) {
            setErrors(prev => ({ ...prev, warehouses: parseError(err) }));
            console.error('Failed to load warehouses:', err);
        } finally {
            setLoading(prev => ({ ...prev, warehouses: false }));
        }
    }, []);

    const loadRelatedData = useCallback(async () => {
        await Promise.all([loadFeeders(), loadDiscoms(), loadWarehouses()]);
    }, [loadFeeders, loadDiscoms, loadWarehouses]);

    // ============================================
    // Effects
    // ============================================
    useEffect(() => {
        loadTransformers(queryParams);
    }, [queryParams, loadTransformers]);

    useEffect(() => {
        loadStats();
    }, [loadStats]);

    // Load related data on mount (for forms)
    // useEffect(() => {
    //     loadRelatedData();
    // }, [loadRelatedData]);

    // ============================================
    // Handlers - Pagination & Filters
    // ============================================
    const handlePageChange = useCallback((page: number, perPage: number) => {
        setCurrentPage(page);
        setItemsPerPage(perPage);
    }, []);

    const handleSortChange = useCallback((newSortConfig: SortConfig | null) => {
        setSortConfig(newSortConfig);
        setCurrentPage(1);
    }, []);

    const updateFilter = useCallback((key: keyof TransformerFilters, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    }, []);

    const clearFilters = useCallback(() => {
        setFilters(DEFAULT_TRANSFORMER_FILTERS);
        setCurrentPage(1);
    }, []);

    // ============================================
    // Refetch Functions
    // ============================================
    const refetchTransformers = useCallback(() => {
        loadTransformers(queryParams);
    }, [loadTransformers, queryParams]);

    const refetchStats = useCallback(() => {
        loadStats();
    }, [loadStats]);

    const refetchAll = useCallback(() => {
        loadTransformers(queryParams);
        loadStats();
    }, [loadTransformers, loadStats, queryParams]);

    // ============================================
    // CRUD Operations
    // ============================================
    const createTransformer = useCallback(async (data: TransformerFormData) => {
        try {
            setLoading(prev => ({ ...prev, creating: true }));

            const response = await transformerService.createTransformer(data);

            // Optimistic update - add to beginning of list
            setTransformers(prev => [response.data, ...prev]);

            // Refetch for accurate data
            refetchTransformers();
            refetchStats();

            return { success: true, data: response.data };
        } catch (err) {
            throw parseError(err);
        } finally {
            setLoading(prev => ({ ...prev, creating: false }));
        }
    }, [refetchTransformers, refetchStats]);

    const updateTransformer = useCallback(async (
        id: string,
        data: Partial<TransformerFormData>
    ) => {
        try {
            setLoading(prev => ({ ...prev, updating: true }));

            await transformerService.updateTransformer(id, data);

            // Optimistic update
            setTransformers((prev: any) => prev.map((t: any) =>
                t.id === id ? { ...t, ...data, updatedAt: dayjs().toISOString() } : t
            ));

            // Refetch for accurate data
            refetchTransformers();
            refetchStats();

            return { success: true };
        } catch (err) {
            throw parseError(err);
        } finally {
            setLoading(prev => ({ ...prev, updating: false }));
        }
    }, [refetchTransformers, refetchStats]);

    const updateTransformerStatus = useCallback(async (
        id: string,
        status: TransformerStatus
    ) => {
        try {
            setLoading(prev => ({ ...prev, updating: true }));

            await transformerService.updateTransformerStatus(id, status);

            // Optimistic update
            setTransformers(prev => prev.map(t =>
                t.id === id ? { ...t, status, updatedAt: dayjs().toISOString() } : t
            ));

            // Refetch stats
            refetchStats();

            return { success: true };
        } catch (err) {
            throw parseError(err);
        } finally {
            setLoading(prev => ({ ...prev, updating: false }));
        }
    }, [refetchStats]);

    const deleteTransformer = useCallback(async (id: string) => {
        try {
            setLoading(prev => ({ ...prev, deleting: true }));

            await transformerService.deleteTransformer(id);

            // Optimistic update
            setTransformers(prev => prev.filter(t => t.id !== id));

            // Refetch for accurate pagination
            refetchTransformers();
            refetchStats();

            return { success: true };
        } catch (err) {
            throw parseError(err);
        } finally {
            setLoading(prev => ({ ...prev, deleting: false }));
        }
    }, [refetchTransformers, refetchStats]);

    // ============================================
    // Import/Export
    // ============================================
    const importTransformers = useCallback(async (file: File) => {
        try {
            setLoading(prev => ({ ...prev, transformers: true }));

            const response = await transformerService.importTransformers(file);

            // Refetch all data after import
            refetchAll();

            return { success: true, data: response.data };
        } catch (err) {
            throw parseError(err);
        } finally {
            setLoading(prev => ({ ...prev, transformers: false }));
        }
    }, [refetchAll]);

    const exportTransformers = useCallback(async () => {
        try {
            const blob = await transformerService.exportTransformers(queryParams);

            // Create download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `transformers-export-${dayjs().format('YYYY-MM-DD')}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            return { success: true };
        } catch (err) {
            throw parseError(err);
        }
    }, [queryParams]);

    // ============================================
    // Computed States
    // ============================================
    const isLoading = loading.transformers || loading.stats;
    const isInitialLoading = loading.transformers && loading.stats && transformers.length === 0;
    const isMutating = loading.creating || loading.updating || loading.deleting;
    const hasErrors = errors.transformers !== null || errors.stats !== null;

    // ============================================
    // Local filtering (for client-side filtering if needed)
    // ============================================
    const filteredTransformers = useMemo(() => {
        return transformers.filter(transformer => {
            // Search filter
            const matchesSearch = !filters.searchQuery ||
                transformer.name?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
                transformer.code?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
                transformer.systemCode?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
                transformer.serialNumber?.toLowerCase().includes(filters.searchQuery.toLowerCase());

            // Health filter
            let matchesHealth = true;
            if (filters.healthFilter === 'healthy') {
                matchesHealth = (transformer.health || 0) >= HEALTH_THRESHOLDS.healthy;
            } else if (filters.healthFilter === 'warning') {
                matchesHealth = (transformer.health || 0) >= HEALTH_THRESHOLDS.warning &&
                    (transformer.health || 0) < HEALTH_THRESHOLDS.healthy;
            } else if (filters.healthFilter === 'critical') {
                matchesHealth = (transformer.health || 0) < HEALTH_THRESHOLDS.warning;
            }

            // Location filter
            let matchesLocation = true;
            if (filters.locationFilter === 'warehouse') {
                matchesLocation = !!transformer.warehouseId;
            } else if (filters.locationFilter === 'field') {
                matchesLocation = !transformer.warehouseId;
            }

            // Capacity filter
            const matchesCapacity = filters.capacityFilter === 'all' ||
                transformer.capacity === filters.capacityFilter;

            // Status filter
            const matchesStatus = !filters.statusFilter ||
                filters.statusFilter === 'all' ||
                transformer.status === filters.statusFilter;

            return matchesSearch && matchesHealth && matchesLocation && matchesCapacity && matchesStatus;
        });
    }, [transformers, filters]);

    // ============================================
    // Return
    // ============================================
    return {
        // Data
        transformers,
        filteredTransformers,
        stats,
        pagination,
        feeders,
        discoms,
        warehouses,

        // Loading states (individual)
        loading,
        isLoading,
        isInitialLoading,
        isMutating,

        // Error states (individual)
        errors,
        hasErrors,

        // Filters
        filters,
        updateFilter,
        clearFilters,
        hasActiveFilters,
        uniqueCapacities,

        // Sorting & Pagination
        sortConfig,
        currentPage,
        itemsPerPage,
        handlePageChange,
        handleSortChange,

        // CRUD Actions
        createTransformer,
        updateTransformer,
        updateTransformerStatus,
        deleteTransformer,

        // Import/Export
        importTransformers,
        exportTransformers,

        // Refetch
        refetchTransformers,
        refetchStats,
        refetchAll,
        refetchRelatedData: loadRelatedData,
    };
}