import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import {
  CheckSquare, Clock, AlertTriangle, Calendar, ClipboardList,
  LucideIcon,
} from 'lucide-react';
import { TaskStats } from '../tasks.skip.types';
import { STAT_CARD_CONFIGS } from '../tasks.config';

const ICON_MAP: Record<string, LucideIcon> = {
  ClipboardList, Calendar, Clock, CheckSquare, AlertTriangle,
};

interface TaskStatsCardsProps {
  stats: TaskStats;
}

export function TaskStatsCards({ stats }: TaskStatsCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4" data-testid="task-stats-cards">
      {STAT_CARD_CONFIGS.map((stat, index) => {
        const Icon = ICON_MAP[stat.iconName] || ClipboardList;

        return (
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
                  <Icon className={`h-5 w-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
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
        );
      })}
    </div>
  );
}