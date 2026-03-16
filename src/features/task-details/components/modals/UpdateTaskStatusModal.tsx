import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import type { TaskStatusUpdateForm } from '@/features/task-details';
import { STATUS_CONFIG, STATUS_ICONS, STATUS_LIST } from '@/features/task-details';
import { TaskStatus } from '@/features/tasks';

// ============================================================================
// TYPES
// ============================================================================

interface UpdateTaskStatusModalProps {
  isOpen: boolean;
  taskCode: string;
  currentStatus: TaskStatus;
  onClose: () => void;
  onSave: (data: TaskStatusUpdateForm) => Promise<void>;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function UpdateTaskStatusModal({
  isOpen,
  taskCode,
  currentStatus,
  onClose,
  onSave,
}: UpdateTaskStatusModalProps) {
  const [formData, setFormData] = useState<TaskStatusUpdateForm>({
    newStatus: currentStatus,
    remarks: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentConfig = STATUS_CONFIG[currentStatus];
  const CurrentStatusIcon = STATUS_ICONS[currentConfig.icon];

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Failed to update status:', error);
    } finally {
      setIsSubmitting(false);
    }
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
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-card border border-border rounded-lg shadow-xl max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Update Status - {taskCode}</h2>
              <button onClick={onClose} className="p-1 hover:bg-muted rounded" data-testid="close-status-modal-btn">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-4">
              {/* Current Status */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Current Status:</span>
                <Badge className={currentConfig.color}>
                  <span className="flex items-center gap-1">
                    {CurrentStatusIcon && <CurrentStatusIcon className="h-4 w-4" />}
                    {currentConfig.label}
                  </span>
                </Badge>
              </div>

              {/* Select New Status */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Select New Status *</label>
                <div className="grid grid-cols-2 gap-2">
                  {STATUS_LIST.map((s) => {
                    const config = STATUS_CONFIG[s];
                    const StatusIcon = STATUS_ICONS[config.icon];

                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setFormData({ ...formData, newStatus: s })}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          formData.newStatus === s
                            ? `${config.color} border-current`
                            : 'bg-muted border-border hover:bg-accent'
                        }`}
                        data-testid={`status-option-${s}`}
                      >
                        <div className="flex items-center gap-2">
                          {StatusIcon && <StatusIcon className="h-4 w-4" />}
                          <span className="font-medium capitalize">{config.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Remarks</label>
                <textarea
                  value={formData.remarks}
                  onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  data-testid="status-remarks-input"
                />
              </div>

              {/* Cancel Warning */}
              {formData.newStatus === 'cancelled' && (
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
                  <p className="text-sm text-red-800 dark:text-red-300">
                    ⚠️ Cancelling this task will notify the assigned engineer and mark the task as inactive.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 p-4 border-t border-border bg-muted/30">
              <Button variant="outline" onClick={onClose} data-testid="cancel-status-update-btn">Cancel</Button>
              <Button onClick={handleSubmit} disabled={isSubmitting} data-testid="confirm-status-update-btn">
                {isSubmitting ? (
                  <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Updating...</>
                ) : (
                  <><RefreshCw className="h-4 w-4 mr-2" />Update Status</>
                )}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default UpdateTaskStatusModal;