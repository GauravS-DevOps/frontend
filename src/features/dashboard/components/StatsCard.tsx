// features/dashboard/components/StatsCard.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Users,
  ClipboardList,
  CheckCircle,
  Clock,
  AlertTriangle,
  Activity,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardStat, StatIconType } from '../dashboard.types';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  stat: DashboardStat;
  index?: number;
  className?: string;
}

const iconMap: Record<StatIconType, React.ComponentType<{ className?: string }>> = {
  Users,
  ClipboardList,
  CheckCircle,
  Clock,
  AlertTriangle,
  Activity,
};

export const StatsCard = memo(function StatsCard({
  stat,
  index = 0,
  className,
}: StatsCardProps) {
  const Icon = iconMap[stat.icon] || Users;
  const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
  const trendColorClass = stat.trend === 'up' ? 'text-green-600' : 'text-red-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Card
        className={cn('hover:shadow-md transition-shadow', className)}
        data-testid={`stats-card-${stat.id}`}
      >
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p
                className="text-sm font-medium text-muted-foreground"
                data-testid={`stats-card-title-${stat.id}`}
              >
                {stat.title}
              </p>
              <p
                className="text-3xl font-bold text-foreground mt-2"
                data-testid={`stats-card-value-${stat.id}`}
              >
                {stat.value}
              </p>
              <div
                className="flex items-center gap-1 mt-2"
                data-testid={`stats-card-trend-${stat.id}`}
              >
                <TrendIcon className={cn('h-4 w-4', trendColorClass)} />
                <span className={cn('text-sm font-medium', trendColorClass)}>
                  {stat.change}
                </span>
                <span className="text-sm text-muted-foreground">vs last week</span>
              </div>
            </div>
            <div
              className={cn('p-3 rounded-lg', stat.bgColor)}
              data-testid={`stats-card-icon-${stat.id}`}
            >
              <Icon className={cn('h-6 w-6', stat.color)} />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

export default StatsCard;