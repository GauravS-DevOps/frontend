import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import dayjs from '@/lib/dayjs';

import { Task } from '../../../tasks/tasks.skip.types';
import { formatTaskType } from '@/features/tasks';


// ============================================================================
// TYPES
// ============================================================================

interface TaskInfoTabProps {
  task: Task;
}

// ============================================================================
// TIMELINE ITEM
// ============================================================================

interface TimelineEvent {
  label: string;
  date: string | undefined;
  color: string;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function TaskInfoTab({ task }: TaskInfoTabProps) {
  const timelineEvents: TimelineEvent[] = [
    { label: 'Created', date: task.createdAt, color: 'bg-green-500' },
    { label: 'Started', date: task.startedAt, color: 'bg-blue-500' },
    { label: 'Completed', date: task.completedAt, color: 'bg-green-500' },
  ].filter((e) => !!e.date);

  return (
    <Card data-testid="task-info-tab">
      <CardHeader>
        <CardTitle>Task Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4" data-testid="task-info-grid">
          <InfoField
            label="Task Type"
            value={formatTaskType(task.taskType)}
            testId="task-info-type"
            className="capitalize"
          />
          <InfoField
            label="Estimated Duration"
            value={`${task.estimatedDuration || 'N/A'} hours`}
            testId="task-info-duration"
          />
          <InfoField
            label="Created At"
            value={dayjs(task.createdAt).format('DD MMM YYYY HH:mm')}
            testId="task-info-created"
          />
        </div>

        {/* Description */}
        <div data-testid="task-info-description-section">
          <p className="text-sm text-muted-foreground mb-2">Description</p>
          <p className="text-foreground" data-testid="task-info-description">
            {task.description}
          </p>
        </div>

        {/* Admin Instructions */}
        {task.adminInstructions && (
          <div
            className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
            data-testid="task-info-instructions-section"
          >
            <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-1">
              Admin Instructions
            </p>
            <p
              className="text-blue-700 dark:text-blue-400"
              data-testid="task-info-instructions"
            >
              {task.adminInstructions}
            </p>
          </div>
        )}

        {/* Timeline */}
        <div data-testid="task-info-timeline">
          <p className="text-sm font-medium text-foreground mb-4">Timeline</p>
          <div className="space-y-4">
            {timelineEvents.map((event) => (
              <div
                key={event.label}
                className="flex items-center gap-4"
                data-testid={`timeline-${event.label.toLowerCase()}`}
              >
                <div className={`w-3 h-3 rounded-full ${event.color}`} />
                <div>
                  <p className="font-medium text-foreground">{event.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {dayjs(event.date).format('DD MMM YYYY HH:mm')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================================================
// HELPER COMPONENT
// ============================================================================

function InfoField({
  label,
  value,
  testId,
  className,
}: {
  label: string;
  value: string;
  testId: string;
  className?: string;
}) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`font-medium text-foreground ${className ?? ''}`} data-testid={testId}>
        {value}
      </p>
    </div>
  );
}

export default TaskInfoTab;