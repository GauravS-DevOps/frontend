// features/staff/components/StaffStatsCards.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Users, Wifi, Clock, WifiOff } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { StaffStats } from '../staff.types';
import { cn } from '@/lib/utils';

interface StaffStatsCardsProps {
  stats: StaffStats;
  loading?: boolean;
  className?: string;
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  iconBgClass: string;
  valueClass?: string;
  delay: number;
  testId: string;
}

const StatCard = memo(function StatCard({
  title,
  value,
  icon,
  iconBgClass,
  valueClass = 'text-foreground',
  delay,
  testId,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card data-testid={testId}>
        <CardContent className="p-4 flex items-center gap-3">
          <div className={cn('p-2 rounded-lg', iconBgClass)}>{icon}</div>
          <div>
            <p
              className="text-sm text-muted-foreground"
              data-testid={`${testId}-label`}
            >
              {title}
            </p>
            <p
              className={cn('text-xl font-bold', valueClass)}
              data-testid={`${testId}-value`}
            >
              {value}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

export const StaffStatsCards = memo(function StaffStatsCards({
  stats,
  loading = false,
  className,
}: StaffStatsCardsProps) {
  if (loading) {
    return (
      <div
        className={cn('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4', className)}
        data-testid="staff-stats-skeleton"
      >
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-muted rounded-lg" />
                <div>
                  <div className="h-4 bg-muted rounded w-16 mb-2" />
                  <div className="h-6 bg-muted rounded w-10" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4', className)}
      data-testid="staff-stats-cards"
    >
      <StatCard
        title="Total Staff"
        value={stats.total}
        icon={<Users className="h-5 w-5 text-blue-600" />}
        iconBgClass="bg-blue-100 dark:bg-blue-900/30"
        delay={0}
        testId="stat-total-staff"
      />
      <StatCard
        title="Online"
        value={stats.online}
        icon={<Wifi className="h-5 w-5 text-green-600" />}
        iconBgClass="bg-green-100 dark:bg-green-900/30"
        valueClass="text-green-600"
        delay={0.1}
        testId="stat-online-staff"
      />
      <StatCard
        title="On Task"
        value={stats.onTask}
        icon={<Clock className="h-5 w-5 text-yellow-600" />}
        iconBgClass="bg-yellow-100 dark:bg-yellow-900/30"
        valueClass="text-yellow-600"
        delay={0.2}
        testId="stat-on-task-staff"
      />
      <StatCard
        title="Offline"
        value={stats.offline}
        icon={<WifiOff className="h-5 w-5 text-gray-600" />}
        iconBgClass="bg-gray-100 dark:bg-gray-700"
        valueClass="text-gray-600"
        delay={0.3}
        testId="stat-offline-staff"
      />
    </div>
  );
});

export default StaffStatsCards;