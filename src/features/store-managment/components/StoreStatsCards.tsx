// features/stores/components/StoreStatsCards.tsx

import { motion } from 'framer-motion';
import { Warehouse, CheckCircle, XCircle, Package } from 'lucide-react';
import { StoreStats } from '../stores.types';
import { Skeleton } from '@/components/ui/skeleton';

interface StoreStatsCardsProps {
  stats: StoreStats;
  loading?: boolean;
}

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  iconBgClass: string;
  valueClass?: string;
  delay?: number;
  loading?: boolean;
}

function StatCard({
  title,
  value,
  icon,
  iconBgClass,
  valueClass = 'text-foreground',
  delay = 0,
  loading = false,
}: StatCardProps) {
  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
          </div>
          <Skeleton className="h-12 w-12 rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card border border-border rounded-lg p-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className={`text-3xl font-bold ${valueClass}`}>
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
        </div>
        <div
          className={`h-12 w-12 rounded-full ${iconBgClass} flex items-center justify-center`}
        >
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

export function StoreStatsCards({ stats, loading = false }: StoreStatsCardsProps) {
  const statCards = [
    {
      title: 'Total Stores',
      value: stats.total,
      icon: <Warehouse className="h-6 w-6 text-primary" />,
      iconBgClass: 'bg-primary/10',
      valueClass: 'text-foreground',
    },
    {
      title: 'Active Stores',
      value: stats.active,
      icon: <CheckCircle className="h-6 w-6 text-green-600" />,
      iconBgClass: 'bg-green-100 dark:bg-green-900/30',
      valueClass: 'text-green-600 dark:text-green-400',
    },
    {
      title: 'Inactive Stores',
      value: stats.inactive,
      icon: <XCircle className="h-6 w-6 text-red-600" />,
      iconBgClass: 'bg-red-100 dark:bg-red-900/30',
      valueClass: 'text-red-600 dark:text-red-400',
    },
    {
      title: 'Total Capacity',
      value: stats.capacity,
      icon: <Package className="h-6 w-6 text-blue-600" />,
      iconBgClass: 'bg-blue-100 dark:bg-blue-900/30',
      valueClass: 'text-foreground',
    },
  ];

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      data-testid="store-stats-cards"
    >
      {statCards.map((card, index) => (
        <StatCard
          key={card.title}
          {...card}
          delay={index * 0.1}
          loading={loading}
        />
      ))}
    </div>
  );
}

export default StoreStatsCards;