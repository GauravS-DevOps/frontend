import React from 'react';
import {
  StatsCard,
  TaskCompletionChart,
  StaffActivityChart,
  RecentActivity,
  TopPerformers,
} from '../../components/dashboard-old';
import { useDashboardController } from '../../hooks/useStateAndActionsController';
import { Skeleton } from '../../components/ui/skeleton';

const DashboardPage: React.FC = () => {
  const { stats, isLoading } = useDashboardController();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-6 bg-card rounded-lg border">
                <div className="flex items-center justify-between">
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                  <Skeleton className="h-12 w-12 rounded-lg" />
                </div>
              </div>
            ))}
          </>
        ) : (
          stats.map((stat) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              trend={stat.trend}
              icon={stat.icon}
              color={stat.color}
              bgColor={stat.bgColor}
            />
          ))
        )}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TaskCompletionChart />
        <StaffActivityChart />
      </div>

      {/* Activity and Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity />
        <TopPerformers />
      </div>
    </div>
  );
};

export default DashboardPage;
