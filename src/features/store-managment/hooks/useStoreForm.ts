// features/stores/hooks/useStoreForm.ts

import { parseError } from '@/lib/utils';
import { storeService } from '@/services/stores.service';
import { yupResolver } from '@hookform/resolvers/yup';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { storeSchema } from '../schemas/storeSchema';
import {
    DEFAULT_LOOKUP_DATA,
    STORE_FORM_INITIAL_VALUES,
} from '../stores.config';
import {
    Store,
    StoreFormValues,
    StoreLookupData
} from '../stores.types';

// ============================================
// Types
// ============================================
interface LookupLoading {
    managers: boolean;
    zones: boolean;
    circles: boolean;
    divisions: boolean;
    subDivisions: boolean;
    feeders: boolean;
}

interface LookupErrors {
    managers: string | null;
    zones: string | null;
    circles: string | null;
    divisions: string | null;
    subDivisions: string | null;
    feeders: string | null;
}

interface UseStoreFormOptions {
    /** Initial store data for edit mode */
    initialData?: Store | null;
    /** Whether to fetch lookups on mount */
    fetchLookupsOnMount?: boolean;
    /** Callback when form is submitted successfully */
    onSuccess?: (data: StoreFormValues) => void;
    /** Callback when form submission fails */
    onError?: (error: any) => void;
}

// ============================================
// Hook
// ============================================
export function useStoreForm(options: UseStoreFormOptions = {}) {
    const {
        initialData = null,
        fetchLookupsOnMount = true,
        onSuccess,
        onError,
    } = options;

    // ============================================
    // State - Lookup Data
    // ============================================
    const [lookupData, setLookupData] = useState<StoreLookupData>(DEFAULT_LOOKUP_DATA);

    // ============================================
    // State - Loading
    // ============================================
    const [lookupLoading, setLookupLoading] = useState<LookupLoading>({
        managers: false,
        zones: false,
        circles: false,
        divisions: false,
        subDivisions: false,
        feeders: false,
    });

    // ============================================
    // State - Errors
    // ============================================
    const [lookupErrors, setLookupErrors] = useState<LookupErrors>({
        managers: null,
        zones: null,
        circles: null,
        divisions: null,
        subDivisions: null,
        feeders: null,
    });

    // ============================================
    // Compute Initial Values
    // ============================================
    const computedInitialValues = useMemo((): StoreFormValues => {
        if (initialData) {
            return {
                name: initialData.name || '',
                // code: initialData.code || '',
                contactNumber: initialData.contactNumber || '',
                address: initialData.address || '',
                location: initialData.location || '',
                latitude: initialData.latitude,
                longitude: initialData.longitude,
                manager_id: initialData.manager_id,
                zone_id: initialData.zone_id,
                circle_id: initialData.circle_id,
                division_id: initialData.division_id,
                sub_division_id: initialData.sub_division_id,
                feeder_id: initialData.feeder_id,
                store_type: initialData.store_type,
                capacity_units: initialData.capacity_units,
                isVirtualStore: initialData.isVirtualStore || false,
                status: initialData.status || 'active',
            };
        }
        return STORE_FORM_INITIAL_VALUES;
    }, [initialData]);

    // ============================================
    // React Hook Form
    // ============================================
    const {
        register,
        handleSubmit,
        control,
        reset,
        setValue,
        watch,
        getValues,
        formState: { errors, isSubmitting, isDirty, isValid },
    } = useForm<StoreFormValues>({
        resolver: yupResolver(storeSchema) as any,
        defaultValues: computedInitialValues,
        mode: 'onChange',
    });

    // ============================================
    // Watch for dependent dropdowns
    // ============================================
    const watchedZoneId = watch('zone_id');
    const watchedCircleId = watch('circle_id');
    const watchedDivisionId = watch('division_id');
    const watchedSubDivisionId = watch('sub_division_id');
    const watchedFeederId = watch('feeder_id');

    // ============================================
    // Fetch Functions - Individual Lookups
    // ============================================
    const fetchManagers = useCallback(async () => {
        try {
            setLookupLoading((prev) => ({ ...prev, managers: true }));
            setLookupErrors((prev) => ({ ...prev, managers: null }));

            const response = await storeService.getManagers();
            setLookupData((prev) => ({
                ...prev,
                managers: response.data || [],
            }));
        } catch (err) {
            const error = parseError(err);
            setLookupErrors((prev) => ({
                ...prev,
                managers: error.message || 'Failed to load managers',
            }));
        } finally {
            setLookupLoading((prev) => ({ ...prev, managers: false }));
        }
    }, []);

    const fetchZones = useCallback(async () => {
        try {
            setLookupLoading((prev) => ({ ...prev, zones: true }));
            setLookupErrors((prev) => ({ ...prev, zones: null }));

            const response = await storeService.getZones();

            setLookupData((prev) => ({
                ...prev,
                zones: response.data || [],
            }));
        } catch (err) {
            const error = parseError(err);
            setLookupErrors((prev) => ({
                ...prev,
                zones: error.message || 'Failed to load zones',
            }));
        } finally {
            setLookupLoading((prev) => ({ ...prev, zones: false }));
        }
    }, []);

    const fetchCircles = useCallback(async (zoneId?: string) => {
        try {
            setLookupLoading((prev) => ({ ...prev, circles: true }));
            setLookupErrors((prev) => ({ ...prev, circles: null }));

            const response = await storeService.getCircles(zoneId);
            setLookupData((prev) => ({
                ...prev,
                circles: response.data || [],
            }));
        } catch (err) {
            const error = parseError(err);
            setLookupErrors((prev) => ({
                ...prev,
                circles: error.message || 'Failed to load circles',
            }));
        } finally {
            setLookupLoading((prev) => ({ ...prev, circles: false }));
        }
    }, []);

    const fetchDivisions = useCallback(async (circleId?: string) => {
        try {
            setLookupLoading((prev) => ({ ...prev, divisions: true }));
            setLookupErrors((prev) => ({ ...prev, divisions: null }));

            const response = await storeService.getDivisions(circleId);
            setLookupData((prev) => ({
                ...prev,
                divisions: response.data || [],
            }));
        } catch (err) {
            const error = parseError(err);
            setLookupErrors((prev) => ({
                ...prev,
                divisions: error.message || 'Failed to load divisions',
            }));
        } finally {
            setLookupLoading((prev) => ({ ...prev, divisions: false }));
        }
    }, []);

    const fetchSubDivisions = useCallback(async (divisionId?: string) => {
        try {
            setLookupLoading((prev) => ({ ...prev, subDivisions: true }));
            setLookupErrors((prev) => ({ ...prev, subDivisions: null }));

            const response = await storeService.getSubDivisions(divisionId);
            setLookupData((prev) => ({
                ...prev,
                subDivisions: response.data || [],
            }));
        } catch (err) {
            const error = parseError(err);
            setLookupErrors((prev) => ({
                ...prev,
                subDivisions: error.message || 'Failed to load sub-divisions',
            }));
        } finally {
            setLookupLoading((prev) => ({ ...prev, subDivisions: false }));
        }
    }, []);

    const fetchFeeders = useCallback(async (subDivisionsId?: string) => {
        try {
            setLookupLoading((prev) => ({ ...prev, feeders: true }));
            setLookupErrors((prev) => ({ ...prev, feeders: null }));

            const response = await storeService.getFeeders(subDivisionsId);
            setLookupData((prev) => ({
                ...prev,
                feeders: response.data || [],
            }));
        } catch (err) {
            const error = parseError(err);
            setLookupErrors((prev) => ({
                ...prev,
                feeders: error.message || 'Failed to load sub-divisions',
            }));
        } finally {
            setLookupLoading((prev) => ({ ...prev, feeders: false }));
        }
    }, []);

    // ============================================
    // Fetch All Lookups
    // ============================================
    const fetchAllLookups = useCallback(async () => {
        // Option 1: Fetch all at once (if API supports

        // Option 2: Fetch individually in parallel
        await Promise.all([
            fetchManagers(),
            fetchZones(),
            fetchCircles(),
            fetchDivisions(),
            fetchSubDivisions(),
            fetchFeeders()
        ]);
    }, [
        fetchManagers,
        fetchZones,
        fetchCircles,
        fetchDivisions,
        fetchSubDivisions,
        fetchFeeders
    ]);

    // ============================================
    // Effects - Initial Load
    // ============================================
    useEffect(() => {
        if (fetchLookupsOnMount) {
            fetchAllLookups();
        }
    }, [fetchLookupsOnMount, fetchAllLookups]);

    // ============================================
    // Effects - Dependent Dropdowns
    // ============================================

    // When zone changes, reload circles
    useEffect(() => {
        if (watchedZoneId) {
            fetchCircles(watchedZoneId);
            // Clear dependent fields
            setValue('circle_id', undefined);
            setValue('division_id', undefined);
            setValue('sub_division_id', undefined);
            setValue('sub_station_id', undefined);
        }
    }, [watchedZoneId, fetchCircles, setValue]);

    // When circle changes, reload divisions
    useEffect(() => {
        if (watchedCircleId) {
            fetchDivisions(watchedCircleId);
            // Clear dependent fields
            setValue('division_id', undefined);
            setValue('sub_division_id', undefined);
            setValue('sub_station_id', undefined);
        }
    }, [watchedCircleId, fetchDivisions, setValue]);

    // When division changes, reload sub-divisions
    useEffect(() => {
        if (watchedDivisionId) {
            fetchSubDivisions(watchedDivisionId);
            // Clear dependent fields
            setValue('sub_division_id', undefined);
            setValue('sub_station_id', undefined);
        }
    }, [watchedDivisionId, fetchSubDivisions, setValue]);

    useEffect(() => {
        if (watchedSubDivisionId) {
            fetchFeeders(watchedDivisionId);
            // Clear dependent fields
            setValue('feeder_id', undefined);
        }
    }, [watchedSubDivisionId, fetchFeeders, setValue]);



    // ============================================
    // Reset form when initialData changes
    // ============================================
    useEffect(() => {
        reset(computedInitialValues);
    }, [initialData, reset, computedInitialValues]);

    // ============================================
    // Actions
    // ============================================
    const resetForm = useCallback(() => {
        reset(STORE_FORM_INITIAL_VALUES);
    }, [reset]);

    const resetToValues = useCallback(
        (values: Partial<StoreFormValues>) => {
            reset({ ...STORE_FORM_INITIAL_VALUES, ...values });
        },
        [reset]
    );

    const refetchLookups = useCallback(() => {
        fetchAllLookups();
    }, [fetchAllLookups]);

    // ============================================
    // Computed States
    // ============================================
    const isLoadingLookups = Object.values(lookupLoading).some(Boolean);
    const hasLookupErrors = Object.values(lookupErrors).some((e) => e !== null);
    const isEditMode = !!initialData;

    // ============================================
    // Return
    // ============================================
    return {
        // Form Methods
        register,
        handleSubmit,
        control,
        errors,
        reset: resetForm,
        resetToValues,
        setValue,
        watch,
        getValues,

        // Form State
        isSubmitting,
        isDirty,
        isValid,
        isEditMode,

        // Lookup Data
        lookupData,
        lookupLoading,
        lookupErrors,
        isLoadingLookups,
        hasLookupErrors,

        // Actions
        refetchLookups,
        fetchCircles,
        fetchDivisions,
        fetchSubDivisions,

        // Initial Values (for reference)
        initialValues: computedInitialValues,
    };
}

export default useStoreForm;