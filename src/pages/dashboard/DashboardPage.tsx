// pages/DashboardPage.tsx

import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  useDashboard,
  DashboardStatsGrid,
  TaskCompletionChart,
  StaffActivityChart,
  RecentActivity,
  TopPerformers,
  DashboardSkeleton,
  DASHBOARD_PERIODS,
  getGreeting,
  formatRelativeTime,
} from '@/features/dashboard';

export function DashboardPage() {
  const {
    stats,
    taskCompletion,
    staffActivity,
    recentActivities,
    topPerformers,
    lastUpdated,
    period,
    setPeriod,
    loading,
    isInitialLoading,
    refetchAll,
  } = useDashboard();

  // Show full skeleton on initial load
  if (isInitialLoading) {
    return (
      <div data-testid="dashboard-page">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        data-testid="dashboard-header"
      >
        <div>
          <h1
            className="text-3xl font-bold text-foreground"
            data-testid="dashboard-title"
          >
            Dashboard
          </h1>
          <p
            className="text-muted-foreground mt-1"
            data-testid="dashboard-subtitle"
          >
            {getGreeting()}! Here's what's happening today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Period Filter */}
          <Select
            value={period}
            onValueChange={(value: any) => setPeriod(value)}
          >
            <SelectTrigger
              className="w-[150px]"
              data-testid="dashboard-period-filter"
            >
              <SelectValue placeholder="Select Period" />
            </SelectTrigger>
            <SelectContent>
              {DASHBOARD_PERIODS.map((p) => (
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

          {/* Refresh Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={refetchAll}
            disabled={loading.stats}
            data-testid="dashboard-refresh-btn"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading.stats ? 'animate-spin' : ''}`}
            />
          </Button>
        </div>
      </motion.div>

      {/* Last Updated */}
      {lastUpdated && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-muted-foreground"
          data-testid="dashboard-last-updated"
        >
          Last updated: {formatRelativeTime(lastUpdated)}
        </motion.div>
      )}

      {/* Stats Grid */}
      <DashboardStatsGrid stats={stats} loading={loading.stats} />

      {/* Charts Row */}
      <div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        data-testid="dashboard-charts-row"
      >
        <TaskCompletionChart
          data={taskCompletion}
          loading={loading.taskCompletion}
        />
        <StaffActivityChart
          data={staffActivity}
          loading={loading.staffActivity}
        />
      </div>

      {/* Activity and Top Performers */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        data-testid="dashboard-activity-row"
      >
        <RecentActivity
          activities={recentActivities}
          loading={loading.recentActivities}
        />
        <TopPerformers
          performers={topPerformers}
          loading={loading.topPerformers}
        />
      </div>
    </div>
  );
}

export default DashboardPage;