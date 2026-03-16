// features/dashboard/components/RecentActivity.tsx

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { RecentActivityItem } from '../dashboard.types';
import { getActivityStatusConfig, getInitials, formatRelativeTime } from '../dashboard.utils';
import { cn } from '@/lib/utils';

interface RecentActivityProps {
  activities: RecentActivityItem[];
  loading?: boolean;
  className?: string;
}

const ActivitySkeleton = memo(function ActivitySkeleton() {
  return (
    <div className="space-y-4" data-testid="recent-activity-skeleton">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-start gap-3 pb-4 border-b last:border-b-0">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton className="h-6 w-16" />
        </div>
      ))}
    </div>
  );
});

export const RecentActivity = memo(function RecentActivity({
  activities,
  loading = false,
  className,
}: RecentActivityProps) {
  return (
    <Card className={className} data-testid="recent-activity">
      <CardHeader>
        <CardTitle data-testid="recent-activity-title">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ActivitySkeleton />
        ) : activities.length === 0 ? (
          <div
            className="text-center py-8 text-muted-foreground"
            data-testid="recent-activity-empty"
          >
            No recent activities
          </div>
        ) : (
          <div className="space-y-4" data-testid="recent-activity-list">
            {activities.map((activity) => {
              const statusConfig = getActivityStatusConfig(activity.status);
              
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 pb-4 border-b last:border-b-0 last:pb-0"
                  data-testid={`activity-item-${activity.id}`}
                >
                  <Avatar data-testid={`activity-avatar-${activity.id}`}>
                    <AvatarImage src={activity.staffAvatar} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {getInitials(activity.staffName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm font-medium text-foreground"
                          data-testid={`activity-staff-${activity.id}`}
                        >
                          {activity.staffName}
                        </p>
                        <p
                          className="text-sm text-muted-foreground"
                          data-testid={`activity-action-${activity.id}`}
                        >
                          {activity.action}:{' '}
                          <span className="font-medium">{activity.task}</span>
                        </p>
                      </div>
                      <Badge
                        className={cn('shrink-0', statusConfig.className)}
                        data-testid={`activity-status-${activity.id}`}
                      >
                        {statusConfig.label}
                      </Badge>
                    </div>
                    <div
                      className="flex items-center gap-2 mt-1"
                      data-testid={`activity-meta-${activity.id}`}
                    >
                      <span className="text-xs text-muted-foreground">
                        {activity.location}
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">
                        {formatRelativeTime(activity.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
});

export default RecentActivity;