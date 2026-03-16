import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, Plus } from 'lucide-react';

export function TaskPageHeader() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      data-testid="tasks-header"
    >
      <div>
        <h1 className="text-2xl font-bold text-foreground">All Tasks</h1>
        <p className="text-muted-foreground mt-1">
          Manage and track all field operation tasks
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" data-testid="export-tasks-btn">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
        <Button
          size="sm"
          onClick={() => navigate('/tasks/create')}
          data-testid="create-task-btn"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Task
        </Button>
      </div>
    </motion.div>
  );
}