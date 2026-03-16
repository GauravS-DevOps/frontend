import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Task } from '../../tasks.skip.types';

interface DeleteTaskModalProps {
  isOpen: boolean;
  task: Task | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteTaskModal({ isOpen, task, onClose, onConfirm }: DeleteTaskModalProps) {
  if (!task) return null;

  const handleConfirm = () => {
    onConfirm();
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
          data-testid="delete-task-modal"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            className="bg-card rounded-xl shadow-xl max-w-md w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">Delete Task</h2>
              <button 
                onClick={onClose} 
                className="p-1 hover:bg-muted rounded-md"
                data-testid="close-delete-modal-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-muted-foreground mb-6">
              Are you sure you want to delete task{' '}
              <span className="font-medium text-foreground" data-testid="delete-task-code">
                {task.taskCode}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={onClose}
                data-testid="cancel-delete-btn"
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                className="flex-1" 
                onClick={handleConfirm}
                data-testid="confirm-delete-btn"
              >
                Delete
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}