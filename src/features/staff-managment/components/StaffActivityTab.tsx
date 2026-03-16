// features/staff/components/StaffActivityTab.tsx

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ActivityLog } from '../staff.types';
import { formatDateTime } from '../staff.utils';

interface StaffActivityTabProps {
  logs: ActivityLog[];
  loading?: boolean;
}

export const StaffActivityTab = memo(function StaffActivityTab({
  logs,
  loading = false,
}: StaffActivityTabProps) {
  if (loading) {
    return (
      <Card data-testid="staff-activity-skeleton">
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg animate-pulse"
              >
                <div className="flex-1">
                  <div className="h-4 bg-muted rounded w-32 mb-2" />
                  <div className="h-3 bg-muted rounded w-48" />
                </div>
                <div className="h-3 bg-muted rounded w-24" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (logs.length === 0) {
    return (
      <Card data-testid="staff-activity-empty">
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            No activity recorded yet
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="staff-activity-content">
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {logs.map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
              data-testid={`activity-log-${log.id}`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className="font-medium text-sm"
                    data-testid={`log-action-${log.id}`}
                  >
                    {log.action}
                  </span>
                  <Badge
                    variant="outline"
                    className="text-xs"
                    data-testid={`log-module-${log.id}`}
                  >
                    {log.module}
                  </Badge>
                </div>
                <p
                  className="text-sm text-muted-foreground mt-1"
                  data-testid={`log-details-${log.id}`}
                >
                  {log.details}
                </p>
              </div>
              <span
                className="text-xs text-muted-foreground whitespace-nowrap"
                data-testid={`log-timestamp-${log.id}`}
              >
                {formatDateTime(log.timestamp)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
});

export default StaffActivityTab;