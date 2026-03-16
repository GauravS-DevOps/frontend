import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Task, TaskStatus } from '../../tasks.skip.types';
import { getStatusColor, formatTaskStatus } from '../../tasks.utils';

interface UpdateStatusModalProps {
  isOpen: boolean;
  task: Task | null;
  onClose: () => void;
  onConfirm: (status: TaskStatus) => void;
}

const statuses: TaskStatus[] = ['pending', 'in_progress', 'completed', 'overdue', 'cancelled'];

export function UpdateStatusModal({ isOpen, task, onClose, onConfirm }: UpdateStatusModalProps) {
  const [newStatus, setNewStatus] = useState<TaskStatus>(task?.status || 'pending');

  if (!task) return null;

  const handleConfirm = () => {
    onConfirm(newStatus);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={onClose}
          data-testid="update-status-modal"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            className="bg-card rounded-xl shadow-xl max-w-md w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">Update Task Status</h2>
              <button 
                onClick={onClose} 
                className="p-1 hover:bg-muted rounded-md"
                data-testid="close-modal-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                Task: <span className="font-medium text-foreground">{task.taskCode}</span>
              </p>
              <p className="text-sm text-muted-foreground">{task.title}</p>
            </div>

            <div className="space-y-3 mb-6">
              {statuses.map(status => (
                <button
                  key={status}
                  onClick={() => setNewStatus(status)}
                  className={`w-full p-3 rounded-lg border text-left transition-colors ${
                    newStatus === status
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:bg-muted/50'
                  }`}
                  data-testid={`status-option-${status}`}
                >
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
                    {formatTaskStatus(status)}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={onClose}
                data-testid="cancel-status-update-btn"
              >
                Cancel
              </Button>
              <Button 
                className="flex-1" 
                onClick={handleConfirm}
                data-testid="confirm-status-update-btn"
              >
                Update Status
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}