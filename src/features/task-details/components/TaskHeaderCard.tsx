import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import dayjs from '@/lib/dayjs';

import { PRIORITY_CONFIG, STATUS_CONFIG, STATUS_ICONS } from '../taskDetail.config';
import type { Task } from '../taskDetail.types';

// ============================================================================
// TYPES
// ============================================================================

interface TaskHeaderCardProps {
  task: Task;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function TaskHeaderCard({ task }: TaskHeaderCardProps) {
  const priority = PRIORITY_CONFIG[task.priority];
  const status = STATUS_CONFIG[task.status];
  const StatusIcon = STATUS_ICONS[status.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      data-testid="task-header-section"
    >
      <Card data-testid="task-header">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Asset */}
            <div>
              <p className="text-sm text-muted-foreground mb-1">Asset</p>
              <p className="font-medium text-foreground" data-testid="task-asset-code">
                {task.assetCode} ({task.assetCapacity})
              </p>
              <p className="text-sm text-muted-foreground">{task.assetName}</p>
            </div>

            {/* Assigned To */}
            <div>
              <p className="text-sm text-muted-foreground mb-1">Assigned To</p>
              <p className="font-medium text-foreground" data-testid="task-assigned-to">
                {task.assignedToName}
              </p>
            </div>

            {/* Priority & Status */}
            <div>
              <p className="text-sm text-muted-foreground mb-1">Priority & Status</p>
              <div className="flex items-center gap-2">
                <Badge className={priority.color} data-testid="task-priority-badge">
                  {priority.label}
                </Badge>
                <Badge className={status.color} data-testid="task-status-badge">
                  <span className="flex items-center gap-1">
                    {StatusIcon && <StatusIcon className="h-4 w-4" />}
                    {status.label}
                  </span>
                </Badge>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <p className="text-sm text-muted-foreground mb-1">Due Date</p>
              <p className="font-medium text-foreground" data-testid="task-due-date">
                {dayjs(task.dueDate).format('DD MMM YYYY')}
              </p>
              {task.completedAt && (
                <p className="text-sm text-green-600 dark:text-green-400" data-testid="task-completed-at">
                  Completed: {dayjs(task.completedAt).format('DD MMM YYYY HH:mm')}
                </p>
              )}
            </div>
          </div>

          {/* Health Score */}
          {task.healthScoreBefore !== undefined && task.healthScoreAfter !== undefined && (
            <div
              className="mt-4 pt-4 border-t border-border flex items-center gap-4"
              data-testid="health-score-section"
            >
              <span className="text-sm text-muted-foreground">Health Score:</span>
              <div className="flex items-center gap-2">
                <span className="text-sm">
                  Before: <strong className="text-orange-600">{task.healthScoreBefore}%</strong>
                </span>
                <span className="text-muted-foreground">→</span>
                <span className="text-sm">
                  After: <strong className="text-green-600">{task.healthScoreAfter}%</strong>
                </span>
              </div>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                +{task.healthScoreAfter - task.healthScoreBefore}% improvement
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default TaskHeaderCard;