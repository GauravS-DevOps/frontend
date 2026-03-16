// features/assetTasks/components/AssetTaskStatsCards.tsx

import { motion } from 'framer-motion';
import {
  ClipboardList,
  AlertCircle,
  PlayCircle,
  CheckCircle,
  FileText,
  Clock,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { AssetTaskStats } from '../assetTasks.types';

interface AssetTaskStatsCardsProps {
  stats: AssetTaskStats;
  loading?: boolean;
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: number;
  colorClasses: {
    bg: string;
    border: string;
    icon: string;
    value: string;
  };
}

const StatCard = ({ icon: Icon, label, value, colorClasses }: StatCardProps) => (
  <div className={`p-3 ${colorClasses.bg} border ${colorClasses.border} rounded-lg`}>
    <div className={`flex items-center gap-2 ${colorClasses.icon} mb-1`}>
      <Icon className="h-4 w-4" />
      <span className="text-xs">{label}</span>
    </div>
    <p className={`text-2xl font-bold ${colorClasses.value}`}>{value}</p>
  </div>
);

const StatCardSkeleton = () => (
  <div className="p-3 bg-card border border-border rounded-lg">
    <div className="flex items-center gap-2 mb-1">
      <Skeleton className="h-4 w-4 rounded" />
      <Skeleton className="h-3 w-12" />
    </div>
    <Skeleton className="h-8 w-8 mt-1" />
  </div>
);

export function AssetTaskStatsCards({ stats, loading = false }: AssetTaskStatsCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const statsConfig = [
    {
      icon: ClipboardList,
      label: 'Total',
      value: stats.total,
      colorClasses: {
        bg: 'bg-card',
        border: 'border-border',
        icon: 'text-muted-foreground',
        value: 'text-foreground',
      },
    },
    {
      icon: AlertCircle,
      label: 'Open',
      value: stats.open,
      colorClasses: {
        bg: 'bg-blue-50 dark:bg-blue-900/20',
        border: 'border-blue-200 dark:border-blue-800',
        icon: 'text-blue-600 dark:text-blue-400',
        value: 'text-blue-700 dark:text-blue-300',
      },
    },
    {
      icon: PlayCircle,
      label: 'In Progress',
      value: stats.inProgress,
      colorClasses: {
        bg: 'bg-indigo-50 dark:bg-indigo-900/20',
        border: 'border-indigo-200 dark:border-indigo-800',
        icon: 'text-indigo-600 dark:text-indigo-400',
        value: 'text-indigo-700 dark:text-indigo-300',
      },
    },
    {
      icon: CheckCircle,
      label: 'Completed',
      value: stats.completed,
      colorClasses: {
        bg: 'bg-green-50 dark:bg-green-900/20',
        border: 'border-green-200 dark:border-green-800',
        icon: 'text-green-600 dark:text-green-400',
        value: 'text-green-700 dark:text-green-300',
      },
    },
    {
      icon: AlertCircle,
      label: 'Critical',
      value: stats.critical,
      colorClasses: {
        bg: 'bg-red-50 dark:bg-red-900/20',
        border: 'border-red-200 dark:border-red-800',
        icon: 'text-red-600 dark:text-red-400',
        value: 'text-red-700 dark:text-red-300',
      },
    },
    {
      icon: FileText,
      label: 'Health Reports',
      value: stats.withHealthReport,
      colorClasses: {
        bg: 'bg-purple-50 dark:bg-purple-900/20',
        border: 'border-purple-200 dark:border-purple-800',
        icon: 'text-purple-600 dark:text-purple-400',
        value: 'text-purple-700 dark:text-purple-300',
      },
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3"
      data-testid="asset-task-stats"
    >
      {statsConfig.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </motion.div>
  );
}

export default AssetTaskStatsCards;