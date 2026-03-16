import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import dayjs from '@/lib/dayjs';

import { Task } from '../tasks.skip.types';
import { priorityConfig, statusConfig } from '../tasks.config';

// ============================================================================
// ICON MAP
// ============================================================================

const STATUS_ICONS = {
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
} as const;

// ============================================================================
// COMPONENT
// ============================================================================

interface TaskHeaderProps {
  task: Task;
}

export function TaskHeader({ task }: TaskHeaderProps) {
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];
  const StatusIcon = STATUS_ICONS[status.icon as keyof typeof STATUS_ICONS];

  const hasHealthScores =
    task.healthScoreBefore !== undefined && task.healthScoreAfter !== undefined;
  const scoreImprovement =
    hasHealthScores ? (task.healthScoreAfter! - task.healthScoreBefore!) : 0;

  return (
    <Card data-testid="task-header-card">
      <CardContent className="pt-6">
        {/* Summary Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          data-testid="task-header-grid"
        >
          {/* Asset */}
          <div data-testid="task-header-asset">
            <p className="text-sm text-muted-foreground mb-1">Asset</p>
            <p className="font-medium text-foreground" data-testid="task-asset-code">
              {task.assetCode} ({task.assetCapacity})
            </p>
            <p className="text-sm text-muted-foreground">{task.assetName}</p>
          </div>

          {/* Assigned To */}
          <div data-testid="task-header-assigned">
            <p className="text-sm text-muted-foreground mb-1">Assigned To</p>
            <p className="font-medium text-foreground" data-testid="task-assigned-to">
              {task.assignedToName}
            </p>
          </div>

          {/* Priority & Status */}
          <div data-testid="task-header-priority-status">
            <p className="text-sm text-muted-foreground mb-1">Priority & Status</p>
            <div className="flex items-center gap-2 flex-wrap">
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
          <div data-testid="task-header-due-date">
            <p className="text-sm text-muted-foreground mb-1">Due Date</p>
            <p className="font-medium text-foreground" data-testid="task-due-date">
              {dayjs(task.dueDate).format('DD MMM YYYY')}
            </p>
            {task.completedAt && (
              <p
                className="text-sm text-green-600 dark:text-green-400"
                data-testid="task-completed-at"
              >
                Completed: {dayjs(task.completedAt).format('DD MMM YYYY HH:mm')}
              </p>
            )}
          </div>
        </div>

        {/* Health Score */}
        {hasHealthScores && (
          <div
            className="mt-4 pt-4 border-t border-border flex items-center gap-4 flex-wrap"
            data-testid="health-score-section"
          >
            <span className="text-sm text-muted-foreground">Health Score:</span>
            <div className="flex items-center gap-2">
              <span className="text-sm" data-testid="health-score-before">
                Before: <strong className="text-orange-600">{task.healthScoreBefore}%</strong>
              </span>
              <span className="text-muted-foreground">→</span>
              <span className="text-sm" data-testid="health-score-after">
                After: <strong className="text-green-600">{task.healthScoreAfter}%</strong>
              </span>
            </div>
            <Badge
              className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              data-testid="health-score-improvement"
            >
              +{scoreImprovement}% improvement
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default TaskHeader;