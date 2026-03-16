import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import {
  CheckSquare,
  Clock,
  AlertTriangle,
  Calendar,
  ClipboardList
} from 'lucide-react';
import { TaskStats } from '../tasks.types';

interface TaskStatsCardsProps {
  stats: TaskStats;
}

const statConfigs = [
  { key: 'all' as const, label: 'All Tasks', icon: ClipboardList, color: 'blue' },
  { key: 'today' as const, label: 'Today', icon: Calendar, color: 'purple' },
  { key: 'pending' as const, label: 'Pending', icon: Clock, color: 'slate' },
  { key: 'inProgress' as const, label: 'In Progress', icon: Clock, color: 'blue' },
  { key: 'completed' as const, label: 'Completed', icon: CheckSquare, color: 'emerald' },
  { key: 'overdue' as const, label: 'Overdue', icon: AlertTriangle, color: 'red' }
];

export function TaskStatsCards({ stats }: TaskStatsCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4" data-testid="task-stats-cards">
      {statConfigs.map((stat, index) => (
        <motion.div
          key={stat.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          data-testid={`task-stat-${stat.key}`}
        >
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 bg-${stat.color}-500/10 rounded-lg`}>
                <stat.icon className={`h-5 w-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold text-foreground" data-testid={`stat-value-${stat.key}`}>
                  {stats[stat.key]}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}