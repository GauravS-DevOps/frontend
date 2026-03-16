import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Task } from '../tasks.types';
import { priorityConfig, statusConfig } from '../tasks.config';
import dayjs from '@/lib/dayjs';
import { 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  XCircle 
} from 'lucide-react';

interface TaskHeaderProps {
  task: Task;
}

const statusIcons = {
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle
};

export function TaskHeader({ task }: TaskHeaderProps) {
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];
  const StatusIcon = statusIcons[status.icon as keyof typeof statusIcons];

  return (
    <Card data-testid="task-header">
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Asset</p>
            <p className="font-medium text-foreground" data-testid="task-asset-code">
              {task.assetCode} ({task.assetCapacity})
            </p>
            <p className="text-sm text-muted-foreground">{task.assetName}</p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground mb-1">Assigned To</p>
            <p className="font-medium text-foreground" data-testid="task-assigned-to">
              {task.assignedToName}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground mb-1">Priority & Status</p>
            <div className="flex items-center gap-2">
              <Badge className={priority.color} data-testid="task-priority-badge">
                {priority.label}
              </Badge>
              <Badge className={status.color} data-testid="task-status-badge">
                <span className="flex items-center gap-1">
                  <StatusIcon className="h-4 w-4" />
                  {status.label}
                </span>
              </Badge>
            </div>
          </div>
          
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
  );
}