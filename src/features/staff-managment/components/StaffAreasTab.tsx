// features/staff/components/StaffAreasTab.tsx

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AssignedArea } from '../staff.types';
import { cn } from '@/lib/utils';

interface StaffAreasTabProps {
  areas: AssignedArea[];
  loading?: boolean;
}

export const StaffAreasTab = memo(function StaffAreasTab({
  areas,
  loading = false,
}: StaffAreasTabProps) {
  if (loading) {
    return (
      <Card data-testid="staff-areas-skeleton">
        <CardHeader>
          <CardTitle>Assigned Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg animate-pulse"
              >
                <div className="flex items-center gap-3">
                  <div className="h-4 bg-muted rounded w-16" />
                  <div className="h-4 bg-muted rounded w-32" />
                </div>
                <div className="h-6 bg-muted rounded w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (areas.length === 0) {
    return (
      <Card data-testid="staff-areas-empty">
        <CardHeader>
          <CardTitle>Assigned Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            No areas assigned yet
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="staff-areas-content">
      <CardHeader>
        <CardTitle>Assigned Areas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {areas.map((area, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
              data-testid={`assigned-area-${idx}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-sm font-medium w-20"
                  data-testid={`area-type-${idx}`}
                >
                  {area.type}
                </span>
                <span
                  className="text-sm"
                  data-testid={`area-name-${idx}`}
                >
                  {area.name}
                </span>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  area.status === 'Active' &&
                    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                )}
                data-testid={`area-status-${idx}`}
              >
                {area.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
});

export default StaffAreasTab;