// features/staff/hooks/useStaffPerformance.ts

import { useState, useEffect, useCallback, useMemo } from 'react';
import { staffService as mockStaffService } from '@/services/staff.service';
import { StaffPerformance, Zone, PerformancePeriod } from '../staff.types';
import { ApiError } from '@/types/api.types';
import { parseError } from '@/lib/utils';
import { calculateCompletionRate } from '../staff.utils';

interface ModuleLoading {
  performance: boolean;
  zones: boolean;
}

interface ModuleErrors {
  performance: ApiError | null;
  zones: ApiError | null;
}

export function useStaffPerformance() {
  // Data states
  const [performance, setPerformance] = useState<StaffPerformance[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);

  // Filter states
  const [period, setPeriod] = useState<PerformancePeriod>('month');
  const [selectedZone, setSelectedZone] = useState<string>('all');

  // Loading states
  const [loading, setLoading] = useState<ModuleLoading>({
    performance: true,
    zones: true,
  });

  // Error states
  const [errors, setErrors] = useState<ModuleErrors>({
    performance: null,
    zones: null,
  });

  // Load performance data
  const loadPerformance = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, performance: true }));
      setErrors((prev) => ({ ...prev, performance: null }));

      const response = await mockStaffService.getStaffPerformance({
        period,
        zone: selectedZone,
      });

      if (response.success) {
        setPerformance(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load performance');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, performance: parseError(err) }));
      console.error('Failed to load performance:', err);
    } finally {
      setLoading((prev) => ({ ...prev, performance: false }));
    }
  }, [period, selectedZone]);

  // Load zones
  const loadZones = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, zones: true }));
      setErrors((prev) => ({ ...prev, zones: null }));

      const response = await mockStaffService.getZones();

      if (response.success) {
        setZones(response.data || []);
      } else {
        throw new Error(response.message || 'Failed to load zones');
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, zones: parseError(err) }));
      console.error('Failed to load zones:', err);
    } finally {
      setLoading((prev) => ({ ...prev, zones: false }));
    }
  }, []);

  // Load on mount and when filters change
  useEffect(() => {
    loadPerformance();
  }, [loadPerformance]);

  useEffect(() => {
    loadZones();
  }, [loadZones]);

  // Computed data for charts
  const utilizationData = useMemo(() => {
    return performance.map((staff) => ({
      name: staff.name,
      taskHours: staff.taskHours,
      idleHours: staff.idleHours,
    }));
  }, [performance]);

  const completionRateData = useMemo(() => {
    return performance
      .map((staff) => ({
        name: staff.name,
        completionRate: calculateCompletionRate(staff.overdueRate),
        overdueRate: Math.round(staff.overdueRate * 10) / 10,
      }))
      .sort((a, b) => b.completionRate - a.completionRate);
  }, [performance]);

  // Refetch
  const refetchPerformance = useCallback(() => {
    loadPerformance();
  }, [loadPerformance]);

  return {
    // Data
    performance,
    zones,
    utilizationData,
    completionRateData,

    // Filters
    period,
    setPeriod,
    selectedZone,
    setSelectedZone,

    // Loading states
    loading,

    // Error states
    errors,

    // Refetch
    refetchPerformance,
  };
}

export default useStaffPerformance;