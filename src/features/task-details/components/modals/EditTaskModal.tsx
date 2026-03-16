import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

import type { TaskDetailEditForm, TaskType, TaskPriority } from '../../taskDetail.types';
import { TASK_TYPE_OPTIONS, PRIORITY_LIST, PRIORITY_CONFIG } from '../../taskDetail.config';

// ============================================================================
// TYPES
// ============================================================================

interface EditTaskModalProps {
  isOpen: boolean;
  taskCode: string;
  initialData: TaskDetailEditForm;
  onClose: () => void;
  onSave: (data: TaskDetailEditForm) => Promise<void>;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function EditTaskModal({ isOpen, taskCode, initialData, onClose, onSave }: EditTaskModalProps) {
  const [formData, setFormData] = useState<TaskDetailEditForm>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Failed to update task:', error);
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
          data-testid="edit-task-modal"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-card border border-border rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Edit Task - {taskCode}</h2>
              <button onClick={onClose} className="p-1 hover:bg-muted rounded" data-testid="close-edit-modal-btn">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Task Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  data-testid="edit-task-title-input"
                />
              </div>

              {/* Type & Priority */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Task Type *</label>
                  <select
                    value={formData.taskType}
                    onChange={(e) => setFormData({ ...formData, taskType: e.target.value as TaskType })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    data-testid="edit-task-type-select"
                  >
                    {TASK_TYPE_OPTIONS.map((type) => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Priority *</label>
                  <div className="flex gap-2">
                    {PRIORITY_LIST.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setFormData({ ...formData, priority: p })}
                        className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium capitalize transition-all ${
                          formData.priority === p ? PRIORITY_CONFIG[p].color : 'bg-muted border-border text-muted-foreground hover:bg-accent'
                        }`}
                        data-testid={`edit-priority-btn-${p}`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  data-testid="edit-task-description-input"
                />
              </div>

              {/* Date / Time / Duration */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Due Date *</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    data-testid="edit-task-due-date-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Due Time</label>
                  <input
                    type="time"
                    value={formData.dueTime}
                    onChange={(e) => setFormData({ ...formData, dueTime: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    data-testid="edit-task-due-time-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Est. Duration (hrs)</label>
                  <input
                    type="number"
                    value={formData.estimatedDuration}
                    onChange={(e) => setFormData({ ...formData, estimatedDuration: Number(e.target.value) })}
                    min="0.5"
                    step="0.5"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    data-testid="edit-task-duration-input"
                  />
                </div>
              </div>

              {/* Admin Instructions */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Admin Instructions</label>
                <textarea
                  value={formData.adminInstructions}
                  onChange={(e) => setFormData({ ...formData, adminInstructions: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  data-testid="edit-task-instructions-input"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 p-4 border-t border-border bg-muted/30">
              <Button variant="outline" onClick={onClose} data-testid="cancel-edit-btn">Cancel</Button>
              <Button onClick={handleSubmit} disabled={isSubmitting} data-testid="save-edit-btn">
                {isSubmitting ? (
                  <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Saving...</>
                ) : (
                  <><Save className="h-4 w-4 mr-2" />Save Changes</>
                )}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EditTaskModal;