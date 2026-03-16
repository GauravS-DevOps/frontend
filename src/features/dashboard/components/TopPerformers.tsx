// features/dashboard/components/TopPerformers.tsx

import { memo } from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { TopPerformer } from '../dashboard.types';
import { getInitials } from '../dashboard.utils';
import { cn } from '@/lib/utils';

interface TopPerformersProps {
  performers: TopPerformer[];
  loading?: boolean;
  className?: string;
}

const PerformersSkeleton = memo(function PerformersSkeleton() {
  return (
    <div className="space-y-4" data-testid="top-performers-skeleton">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-4 w-12" />
        </div>
      ))}
    </div>
  );
});

const RankBadge = memo(function RankBadge({ rank }: { rank: number }) {
  const bgColors: Record<number, string> = {
    1: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    2: 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    3: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  };

  return (
    <div
      className={cn(
        'flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm shrink-0',
        bgColors[rank] || 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
      )}
    >
      {rank}
    </div>
  );
});

export const TopPerformers = memo(function TopPerformers({
  performers,
  loading = false,
  className,
}: TopPerformersProps) {
  return (
    <Card className={className} data-testid="top-performers">
      <CardHeader>
        <CardTitle data-testid="top-performers-title">
          Top Performers This Week
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <PerformersSkeleton />
        ) : performers.length === 0 ? (
          <div
            className="text-center py-8 text-muted-foreground"
            data-testid="top-performers-empty"
          >
            No performers data available
          </div>
        ) : (
          <div className="space-y-4" data-testid="top-performers-list">
            {performers.map((performer) => (
              <div
                key={performer.id}
                className="flex items-center gap-4"
                data-testid={`performer-item-${performer.id}`}
              >
                <RankBadge rank={performer.rank} />
                <Avatar data-testid={`performer-avatar-${performer.id}`}>
                  <AvatarImage src={performer.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {getInitials(performer.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium text-foreground"
                    data-testid={`performer-name-${performer.id}`}
                  >
                    {performer.name}
                  </p>
                  <p
                    className="text-xs text-muted-foreground"
                    data-testid={`performer-tasks-${performer.id}`}
                  >
                    {performer.tasksCompleted} tasks completed
                  </p>
                </div>
                <div
                  className="flex items-center gap-1 shrink-0"
                  data-testid={`performer-rating-${performer.id}`}
                >
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-foreground">
                    {performer.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
});

export default TopPerformers;