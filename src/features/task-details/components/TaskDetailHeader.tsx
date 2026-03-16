import { PageHeader } from '@/components/shared/PageHeader';
import dayjs from '@/lib/dayjs';
import { TaskDetailActions } from './TaskDetailActions';

import type { Task } from '../taskDetail.types';

// ============================================================================
// TYPES
// ============================================================================

interface TaskDetailHeaderProps {
  task: Task;
  onUpdateStatus: () => void;
  onReassign: () => void;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function TaskDetailHeader({ task, onUpdateStatus, onReassign }: TaskDetailHeaderProps) {
  return (
    <PageHeader
      title={`${task.taskCode} — "${task.title}"`}
      subtitle={`Created on ${dayjs(task.createdAt).format('DD MMM YYYY')}`}
      actions={
        <TaskDetailActions
          onUpdateStatus={onUpdateStatus}
          onReassign={onReassign}
        />
      }
    />
  );
}

export default TaskDetailHeader;