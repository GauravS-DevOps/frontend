import { motion } from 'framer-motion';
import { 
  Zap, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Warehouse, 
  MapPin,
  Wrench,
  Power,
  PowerOff
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { TransformerStatsResponse } from '@/types/transformers.types';
import { getHealthColor } from '../transformers.utils';

interface TransformerStatsCardsProps {
  stats: TransformerStatsResponse;
}

export const TransformerStatsCards = ({ stats }: TransformerStatsCardsProps) => {
  const getPercentage = (value: number): string => {
    return stats.total > 0 ? `${Math.round((value / stats.total) * 100)}%` : '0%';
  };

  const getHealthBgColor = (health: number): string => {
    if (health >= 80) return 'bg-green-100 dark:bg-green-900/30';
    if (health >= 50) return 'bg-yellow-100 dark:bg-yellow-900/30';
    return 'bg-red-100 dark:bg-red-900/30';
  };

  const statCards = [
    { 
      title: 'Total Transformers', 
      value: stats.total, 
      icon: Zap, 
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      testId: 'stat-total'
    },
    { 
      title: 'Average Health', 
      value: `${stats.averageHealth}%`, 
      icon: CheckCircle, 
      color: getHealthColor(stats.averageHealth),
      bgColor: getHealthBgColor(stats.averageHealth),
      testId: 'stat-avg-health'
    },
    { 
      title: 'Operational', 
      value: stats.operational, 
      icon: Power, 
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      subtitle: getPercentage(stats.operational),
      testId: 'stat-operational'
    },
    { 
      title: 'Maintenance', 
      value: stats.maintenance, 
      icon: Wrench, 
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
      subtitle: getPercentage(stats.maintenance),
      testId: 'stat-maintenance'
    },
    { 
      title: 'Faulty', 
      value: stats.faulty, 
      icon: AlertTriangle, 
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
      subtitle: getPercentage(stats.faulty),
      testId: 'stat-faulty'
    },
    { 
      title: 'Decommissioned', 
      value: stats.decommissioned, 
      icon: PowerOff, 
      color: 'text-gray-600 dark:text-gray-400',
      bgColor: 'bg-gray-100 dark:bg-gray-900/30',
      subtitle: getPercentage(stats.decommissioned),
      testId: 'stat-decommissioned'
    },
    { 
      title: 'Healthy', 
      value: stats.healthyCount, 
      icon: CheckCircle, 
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      subtitle: getPercentage(stats.healthyCount),
      testId: 'stat-healthy'
    },
    { 
      title: 'Warning', 
      value: stats.warningCount, 
      icon: AlertTriangle, 
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
      subtitle: getPercentage(stats.warningCount),
      testId: 'stat-warning'
    },
    { 
      title: 'Critical', 
      value: stats.criticalCount, 
      icon: XCircle, 
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
      subtitle: getPercentage(stats.criticalCount),
      testId: 'stat-critical'
    },
    { 
      title: 'In Warehouse', 
      value: stats.inWarehouse, 
      icon: Warehouse, 
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      subtitle: getPercentage(stats.inWarehouse),
      testId: 'stat-warehouse'
    },
    { 
      title: 'In Field', 
      value: stats.inField, 
      icon: MapPin, 
      color: 'text-indigo-600 dark:text-indigo-400',
      bgColor: 'bg-indigo-100 dark:bg-indigo-900/30',
      subtitle: getPercentage(stats.inField),
      testId: 'stat-field'
    },
  ];

  return (
    <div 
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 gap-4" 
      data-testid="transformer-stats"
    >
      {statCards.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          data-testid={stat.testId}
        >
          <Card className="hover:shadow-md transition-shadow h-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.bgColor} shrink-0`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground truncate">{stat.title}</p>
                  <p className="text-xl font-bold">{stat.value}</p>
                  {stat.subtitle && (
                    <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};