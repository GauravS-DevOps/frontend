// features/assetTasks/components/AssetTasksList.tsx

import { AnimatePresence } from 'framer-motion';
import { ClipboardList } from 'lucide-react';
import { AssetTask } from '../assetTasks.types';
import { AssetTaskItem } from './AssetTaskItem';

interface AssetTasksListProps {
  tasks: AssetTask[];
  expandedTaskId: string | null;
  onToggleExpand: (taskId: string) => void;
}

export function AssetTasksList({
  tasks,
  expandedTaskId,
  onToggleExpand,
}: AssetTasksListProps) {
  return (
    <div className="space-y-3" data-testid="asset-tasks-list">
      <AnimatePresence mode="popLayout">
        {tasks.map((task, index) => (
          <AssetTaskItem
            key={task._id}
            task={task}
            isExpanded={expandedTaskId === task._id}
            onToggleExpand={() => onToggleExpand(task._id)}
            index={index}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

// ============================================
// Empty State Component
// ============================================
interface AssetTasksEmptyStateProps {
  hasFilter: boolean;
}

export function AssetTasksEmptyState({ hasFilter }: AssetTasksEmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-12"
      data-testid="asset-tasks-empty"
    >
      <ClipboardList className="h-12 w-12 text-muted-foreground mb-3" />
      <p className="text-muted-foreground text-center">
        {hasFilter
          ? 'No tasks match the current filter.'
          : 'No tasks found for this asset.'}
      </p>
    </div>
  );
}

export default AssetTasksList;