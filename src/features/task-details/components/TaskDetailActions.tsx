import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

// ============================================================================
// TYPES
// ============================================================================

interface TaskDetailActionsProps {
  onUpdateStatus: () => void;
  onReassign: () => void;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function TaskDetailActions({ onUpdateStatus, onReassign }: TaskDetailActionsProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-2 flex-wrap" data-testid="task-detail-actions">
      <Button variant="outline" onClick={() => navigate('/tasks')} data-testid="back-btn">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>
      <Button variant="outline" onClick={onUpdateStatus} data-testid="update-status-btn">
        <RefreshCw className="h-4 w-4 mr-2" />
        Update Status
      </Button>
      <Button variant="outline" onClick={onReassign} data-testid="reassign-btn">
        <UserCheck className="h-4 w-4 mr-2" />
        Reassign
      </Button>
    </div>
  );
}

export default TaskDetailActions;