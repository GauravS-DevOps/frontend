// features/dashboard/components/DashboardStatsGrid.tsx

import { memo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { DashboardStat } from '../dashboard.types';
import { StatsCard } from './StatsCard';
import { cn } from '@/lib/utils';

interface DashboardStatsGridProps {
  stats: DashboardStat[];
  loading?: boolean;
  className?: string;
}

const StatsSkeleton = memo(function StatsSkeleton() {
  return (
    <>
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="p-6 bg-card rounded-lg border"
          data-testid={`stats-skeleton-${i}`}
        >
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
  );
});

export const DashboardStatsGrid = memo(function DashboardStatsGrid({
  stats,
  loading = false,
  className,
}: DashboardStatsGridProps) {
  return (
    <div
      className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4', className)}
      data-testid="dashboard-stats-grid"
    >
      {loading ? (
        <StatsSkeleton />
      ) : (
        stats.map((stat, index) => (
          <StatsCard key={stat.id} stat={stat} index={index} />
        ))
      )}
    </div>
  );
});

export default DashboardStatsGrid;