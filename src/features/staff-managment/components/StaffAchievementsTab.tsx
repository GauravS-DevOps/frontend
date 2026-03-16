// features/staff/components/StaffAchievementsTab.tsx

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Achievement, Staff } from '../staff.types';
import { calculateLevel } from '../staff.utils';
import { cn } from '@/lib/utils';

interface StaffAchievementsTabProps {
  achievements: Achievement[];
  staff: Staff;
  loading?: boolean;
}

export const StaffAchievementsTab = memo(function StaffAchievementsTab({
  achievements,
  staff,
  loading = false,
}: StaffAchievementsTabProps) {
  const level = calculateLevel(staff.points);

  if (loading) {
    return (
      <Card data-testid="staff-achievements-skeleton">
        <CardHeader>
          <CardTitle>Achievements & Badges</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="p-4 rounded-lg border text-center animate-pulse"
              >
                <div className="w-12 h-12 bg-muted rounded-full mx-auto mb-2" />
                <div className="h-4 bg-muted rounded w-20 mx-auto mb-2" />
                <div className="h-3 bg-muted rounded w-32 mx-auto mb-2" />
                <div className="h-6 bg-muted rounded w-16 mx-auto" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="staff-achievements-content">
      <CardHeader>
        <CardTitle>Achievements & Badges</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((badge) => (
            <div
              key={badge.id}
              className={cn(
                'p-4 rounded-lg border text-center transition-all',
                badge.status === 'unlocked'
                  ? 'bg-white dark:bg-gray-800 hover:shadow-md'
                  : 'bg-gray-100 dark:bg-gray-900 opacity-60'
              )}
              data-testid={`achievement-${badge.id}`}
            >
              <span
                className="text-3xl"
                data-testid={`achievement-icon-${badge.id}`}
              >
                {badge.icon}
              </span>
              <h4
                className="font-semibold mt-2"
                data-testid={`achievement-name-${badge.id}`}
              >
                {badge.name}
              </h4>
              <p
                className="text-xs text-muted-foreground mt-1"
                data-testid={`achievement-desc-${badge.id}`}
              >
                {badge.description}
              </p>
              <Badge
                className="mt-2"
                variant={badge.status === 'unlocked' ? 'default' : 'secondary'}
                data-testid={`achievement-status-${badge.id}`}
              >
                {badge.status === 'unlocked' ? 'Unlocked' : 'Locked'}
              </Badge>
              {badge.points && badge.status === 'unlocked' && (
                <p
                  className="text-xs text-primary mt-1 font-medium"
                  data-testid={`achievement-points-${badge.id}`}
                >
                  +{badge.points} pts
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div
          className="mt-6 p-4 bg-muted/50 rounded-lg flex items-center justify-around"
          data-testid="achievements-summary"
        >
          <div className="text-center" data-testid="summary-points">
            <p className="text-sm text-muted-foreground">Total Points</p>
            <p className="text-2xl font-bold text-primary">
              {staff.points.toLocaleString()}
            </p>
          </div>
          <div className="text-center" data-testid="summary-level">
            <p className="text-sm text-muted-foreground">Level</p>
            <p className="text-2xl font-bold">{level}</p>
          </div>
          <div className="text-center" data-testid="summary-rank">
            <p className="text-sm text-muted-foreground">Rank</p>
            <p className="text-2xl font-bold">#{staff.rank || '-'} Overall</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

export default StaffAchievementsTab;