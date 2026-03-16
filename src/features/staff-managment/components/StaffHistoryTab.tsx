// features/staff/components/StaffHistoryTab.tsx

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StaffTask } from '../staff.types';
import { TASK_STATUS_CONFIG } from '../staff.config';
import { cn } from '@/lib/utils';

interface StaffHistoryTabProps {
  tasks: StaffTask[];
  loading?: boolean;
}

export const StaffHistoryTab = memo(function StaffHistoryTab({
  tasks,
  loading = false,
}: StaffHistoryTabProps) {
  if (loading) {
    return (
      <Card data-testid="staff-history-skeleton">
        <CardHeader>
          <CardTitle>Task History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="h-4 bg-muted rounded w-24" />
                  <div className="h-4 bg-muted rounded w-32" />
                  <div className="h-4 bg-muted rounded w-20" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 bg-muted rounded w-16" />
                  <div className="h-4 bg-muted rounded w-24" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (tasks.length === 0) {
    return (
      <Card data-testid="staff-history-empty">
        <CardHeader>
          <CardTitle>Task History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            No task history available
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="staff-history-content">
      <CardHeader>
        <CardTitle>Task History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {tasks.map((task) => {
            const statusConfig = TASK_STATUS_CONFIG[task.status];
            return (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                data-testid={`task-history-${task.id}`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="text-sm font-medium"
                    data-testid={`task-title-${task.id}`}
                  >
                    {task.title}
                  </span>
                  <span
                    className="text-sm text-muted-foreground"
                    data-testid={`task-asset-${task.id}`}
                  >
                    {task.asset}
                  </span>
                  <span
                    className="text-sm text-muted-foreground"
                    data-testid={`task-type-${task.id}`}
                  >
                    {task.type}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={cn(statusConfig.className)}
                    data-testid={`task-status-${task.id}`}
                  >
                    {statusConfig.icon} {statusConfig.label}
                  </Badge>
                  <span
                    className="text-sm text-muted-foreground"
                    data-testid={`task-date-${task.id}`}
                  >
                    {task.date}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
});

export default StaffHistoryTab;