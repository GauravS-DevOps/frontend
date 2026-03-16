// features/users/components/UserStatsCards.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, UserX, UserMinus } from 'lucide-react';
import { UserStats } from '../users.types';
import { cn } from '@/lib/utils';

interface UserStatsCardsProps {
  stats: UserStats;
  loading?: boolean;
  className?: string;
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  colorClass: string;
  delay: number;
  testId: string;
}

const StatCard = memo(function StatCard({
  title,
  value,
  icon,
  colorClass,
  delay,
  testId,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow"
      data-testid={testId}
    >
      <div className="flex items-center justify-between">
        <div>
          <div
            className={cn('text-3xl font-bold', colorClass)}
            data-testid={`${testId}-value`}
          >
            {value}
          </div>
          <div
            className="text-sm text-muted-foreground mt-1"
            data-testid={`${testId}-label`}
          >
            {title}
          </div>
        </div>
        <div className={cn('p-3 rounded-lg', colorClass.replace('text-', 'bg-') + '/10')}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
});

export const UserStatsCards = memo(function UserStatsCards({
  stats,
  loading = false,
  className,
}: UserStatsCardsProps) {
  if (loading) {
    return (
      <div
        className={cn('grid grid-cols-2 md:grid-cols-4 gap-4', className)}
        data-testid="user-stats-skeleton"
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-xl p-4 animate-pulse"
          >
            <div className="h-8 bg-muted rounded w-16 mb-2" />
            <div className="h-4 bg-muted rounded w-24" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn('grid grid-cols-2 md:grid-cols-4 gap-4', className)}
      data-testid="user-stats-cards"
    >
      <StatCard
        title="Total Users"
        value={stats.total}
        icon={<Users className="h-6 w-6 text-foreground" />}
        colorClass="text-foreground"
        delay={0}
        testId="stat-total-users"
      />
      <StatCard
        title="Active"
        value={stats.active}
        icon={<UserCheck className="h-6 w-6 text-green-600" />}
        colorClass="text-green-600"
        delay={0.1}
        testId="stat-active-users"
      />
      <StatCard
        title="Inactive"
        value={stats.inactive}
        icon={<UserMinus className="h-6 w-6 text-gray-600" />}
        colorClass="text-gray-600"
        delay={0.2}
        testId="stat-inactive-users"
      />
      <StatCard
        title="Suspended"
        value={stats.suspended}
        icon={<UserX className="h-6 w-6 text-red-600" />}
        colorClass="text-red-600"
        delay={0.3}
        testId="stat-suspended-users"
      />
    </div>
  );
});

export default UserStatsCards;