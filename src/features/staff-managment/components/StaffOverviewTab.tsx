// features/staff/components/StaffOverviewTab.tsx

import { memo } from 'react';
import { CheckSquare, Clock, AlertTriangle, FileText } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { StaffOverview } from '../staff.types';
import { cn } from '@/lib/utils';

interface StaffOverviewTabProps {
  overview: StaffOverview | null;
  loading?: boolean;
}

interface KPICardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconBgClass: string;
  testId: string;
}

const KPICard = memo(function KPICard({
  title,
  value,
  icon,
  iconBgClass,
  testId,
}: KPICardProps) {
  return (
    <Card data-testid={testId}>
      <CardContent className="p-4 flex items-center gap-3">
        <div className={cn('p-2 rounded-lg', iconBgClass)}>{icon}</div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
});

export const StaffOverviewTab = memo(function StaffOverviewTab({
  overview,
  loading = false,
}: StaffOverviewTabProps) {
  if (loading) {
    return (
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
        data-testid="staff-overview-skeleton"
      >
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-muted rounded-lg" />
                <div>
                  <div className="h-4 bg-muted rounded w-24 mb-2" />
                  <div className="h-6 bg-muted rounded w-12" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!overview) {
    return (
      <div
        className="text-center py-8 text-muted-foreground"
        data-testid="staff-overview-empty"
      >
        No overview data available
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-4 gap-4"
      data-testid="staff-overview-content"
    >
      <KPICard
        title="Tasks This Month"
        value={overview.tasksThisMonth}
        icon={<CheckSquare className="h-5 w-5 text-blue-600" />}
        iconBgClass="bg-blue-100 dark:bg-blue-900/30"
        testId="kpi-tasks-month"
      />
      <KPICard
        title="Avg Completion Time"
        value={`${overview.avgCompletionTime} hrs`}
        icon={<Clock className="h-5 w-5 text-green-600" />}
        iconBgClass="bg-green-100 dark:bg-green-900/30"
        testId="kpi-avg-time"
      />
      <KPICard
        title="Overdue Rate"
        value={`${overview.overdueRate}%`}
        icon={<AlertTriangle className="h-5 w-5 text-red-600" />}
        iconBgClass="bg-red-100 dark:bg-red-900/30"
        testId="kpi-overdue-rate"
      />
      <KPICard
        title="Incident Reports"
        value={overview.incidentReports}
        icon={<FileText className="h-5 w-5 text-orange-600" />}
        iconBgClass="bg-orange-100 dark:bg-orange-900/30"
        testId="kpi-incidents"
      />
    </div>
  );
});

export default StaffOverviewTab;