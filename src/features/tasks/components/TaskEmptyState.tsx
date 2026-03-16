import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileX, Plus } from 'lucide-react';
import { TaskFilterTab } from '../tasks.skip.types';

interface TaskEmptyStateProps {
  searchQuery: string;
  activeTab: TaskFilterTab;
}

export function TaskEmptyState({ searchQuery, activeTab }: TaskEmptyStateProps) {
  const navigate = useNavigate();
  const hasFilters = searchQuery || activeTab !== 'all';

  return (
    <div className="flex flex-col items-center justify-center py-12 border rounded-lg">
      <FileX className="h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-semibold">No tasks found</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {hasFilters ? 'Try adjusting your filters' : 'Get started by creating a new task'}
      </p>
      {!hasFilters && (
        <Button className="mt-4" onClick={() => navigate('/tasks/create')}>
          <Plus className="h-4 w-4 mr-2" />
          Create Task
        </Button>
      )}
    </div>
  );
}