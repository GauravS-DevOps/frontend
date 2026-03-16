// pages/StaffPerformancePage.tsx

import { motion } from 'framer-motion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';

import {
  useStaffPerformance,
  StaffPerformanceCharts,
  StaffComparisonTable,
  PERFORMANCE_PERIODS,
  STAFF_ERROR_MESSAGES,
} from '@/features/staff-managment';

export function StaffPerformancePage() {
  const {
    performance,
    zones,
    utilizationData,
    completionRateData,
    period,
    setPeriod,
    selectedZone,
    setSelectedZone,
    loading,
    errors,
    refetchPerformance,
  } = useStaffPerformance();

  return (
    <div className="space-y-6" data-testid="staff-performance-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        data-testid="performance-header"
      >
        <h1 className="text-2xl font-bold text-foreground">
          Staff Performance Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Compare and analyze staff productivity and efficiency
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex flex-wrap gap-4"
        data-testid="performance-filters"
      >
        <Select value={period} onValueChange={(value: any) => setPeriod(value)}>
          <SelectTrigger className="w-[180px]" data-testid="period-filter">
            <SelectValue placeholder="Select Period" />
          </SelectTrigger>
          <SelectContent>
            {PERFORMANCE_PERIODS.map((p) => (
              <SelectItem
                key={p.value}
                value={p.value}
                data-testid={`period-option-${p.value}`}
              >
                {p.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedZone} onValueChange={setSelectedZone}>
          <SelectTrigger className="w-[180px]" data-testid="zone-filter">
            <SelectValue placeholder="All Zones" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" data-testid="zone-option-all">
              All Zones
            </SelectItem>
            {zones.map((zone) => (
              <SelectItem
                key={zone.id}
                value={zone.id}
                data-testid={`zone-option-${zone.id}`}
              >
                {zone.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </motion.div>

      {/* Charts */}
      <ComponentErrorBoundary
        isLoading={loading.performance}
        error={errors.performance}
        onRetry={refetchPerformance}
        skeletonType="custom"
        customErrorMessages={STAFF_ERROR_MESSAGES}
        isEmpty={performance.length === 0}
        emptyComponent={
          <div
            className="flex flex-col items-center justify-center py-12 border rounded-lg bg-card"
            data-testid="performance-empty-state"
          >
            <h3 className="text-lg font-semibold">No performance data</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              No data available for the selected period
            </p>
          </div>
        }
      >
        <StaffPerformanceCharts
          utilizationData={utilizationData}
          completionRateData={completionRateData}
          loading={loading.performance}
        />
      </ComponentErrorBoundary>

      {/* Comparison Table */}
      <ComponentErrorBoundary
        isLoading={loading.performance}
        error={errors.performance}
        onRetry={refetchPerformance}
        skeletonType="table"
        skeletonConfig={{ rows: 5, columns: 6 }}
        customErrorMessages={STAFF_ERROR_MESSAGES}
        isEmpty={performance.length === 0}
      >
        <StaffComparisonTable
          performance={performance}
          loading={loading.performance}
        />
      </ComponentErrorBoundary>
    </div>
  );
}

export default StaffPerformancePage;