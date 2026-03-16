import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Task } from '../../tasks.types';
import { formatTaskType } from '../../tasks.utils';
import dayjs from '@/lib/dayjs';

interface TaskInfoTabProps {
  task: Task;
}

export function TaskInfoTab({ task }: TaskInfoTabProps) {
  return (
    <Card data-testid="task-info-tab">
      <CardHeader>
        <CardTitle>Task Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Task Type</p>
            <p className="font-medium text-foreground capitalize">
              {formatTaskType(task.taskType)}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Estimated Duration</p>
            <p className="font-medium text-foreground">{task.estimatedDuration || 'N/A'} hours</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Created At</p>
            <p className="font-medium text-foreground">
              {dayjs(task.createdAt).format('DD MMM YYYY HH:mm')}
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-2">Description</p>
          <p className="text-foreground">{task.description}</p>
        </div>

        {/* Timeline */}
        <div>
          <p className="text-sm font-medium text-foreground mb-4">Timeline</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div>
                <p className="font-medium text-foreground">Created</p>
                <p className="text-sm text-muted-foreground">
                  {dayjs(task.createdAt).format('DD MMM YYYY HH:mm')}
                </p>
              </div>
            </div>
            {task.completedAt && (
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div>
                  <p className="font-medium text-foreground">Completed</p>
                  <p className="text-sm text-muted-foreground">
                    {dayjs(task.completedAt).format('DD MMM YYYY HH:mm')}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}