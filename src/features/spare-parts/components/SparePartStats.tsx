// features/spare-parts/components/SparePartStats.tsx

import { motion } from 'framer-motion';
import { 
  Package, 
  PackageCheck, 
  AlertTriangle, 
  PackageX,
  IndianRupee,
  Layers
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SparePartStats as SparePartStatsType, SPARE_PART_CATEGORIES } from '@/types/spare-parts.types';
import { formatCompactCurrency, getCategoryColor } from '../spare-parts.utils';

interface SparePartStatsProps {
  stats: SparePartStatsType;
}

export function SparePartStatsComponent({ stats }: SparePartStatsProps) {
  const statCards = [
    {
      title: 'Total Parts',
      value: stats.total_parts,
      icon: Package,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      testId: 'stat-total-parts',
    },
    {
      title: 'Active Parts',
      value: stats.active_parts,
      icon: PackageCheck,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      testId: 'stat-active-parts',
    },
    {
      title: 'Low Stock',
      value: stats.low_stock_parts,
      icon: AlertTriangle,
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
      testId: 'stat-low-stock',
    },
    {
      title: 'Out of Stock',
      value: stats.out_of_stock_parts,
      icon: PackageX,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
      testId: 'stat-out-of-stock',
    },
    {
      title: 'Total Inventory Value',
      value: formatCompactCurrency(stats.total_value),
      icon: IndianRupee,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      testId: 'stat-total-value',
      isText: true,
    },
  ];

  const totalCategories = Object.values(stats.categories_count).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6" data-testid="spare-part-stats">
      {/* Stats Cards */}
      <div 
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4"
        data-testid="stats-cards-container"
      >
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            data-testid={stat.testId}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p 
                      className={`text-xl font-bold text-foreground ${stat.isText ? 'text-lg' : ''}`}
                      data-testid={`${stat.testId}-value`}
                    >
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Category Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        data-testid="category-distribution"
      >
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Category Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 grid grid-cols-3 gap-4">
              {SPARE_PART_CATEGORIES.map((category) => {
                const count = stats.categories_count[category.value] || 0;
                const percentage = totalCategories > 0 ? (count / totalCategories) * 100 : 0;
                
                return (
                  <div 
                    key={category.value} 
                    className="space-y-1"
                    data-testid={`category-${category.value}`}
                  >
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{category.label}</span>
                      <span 
                        className="font-medium text-foreground"
                        data-testid={`category-${category.value}-count`}
                      >
                        {count} parts
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className={`h-full ${getCategoryColor(category.value).split(' ')[0]} rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export default SparePartStatsComponent;