import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserCheck, RefreshCw, Building, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import type { TaskReassignForm, Engineer } from '../../taskDetail.types';

// ============================================================================
// TYPES
// ============================================================================

interface ReassignTaskModalProps {
  isOpen: boolean;
  taskCode: string;
  currentAssignee: { name: string; code: string };
  availableEngineers: Engineer[];
  onClose: () => void;
  onSave: (data: TaskReassignForm) => Promise<void>;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function ReassignTaskModal({
  isOpen,
  taskCode,
  currentAssignee,
  availableEngineers,
  onClose,
  onSave,
}: ReassignTaskModalProps) {
  const [formData, setFormData] = useState<TaskReassignForm>({
    assignedTo: '',
    reason: '',
    notifyPreviousAssignee: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!formData.assignedTo) {
      alert('Please select an engineer');
      return;
    }
    setIsSubmitting(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Failed to reassign task:', error);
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
          data-testid="reassign-task-modal"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-card border border-border rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Reassign Task - {taskCode}</h2>
              <button onClick={onClose} className="p-1 hover:bg-muted rounded" data-testid="close-reassign-modal-btn">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-4">
              {/* Current Assignee */}
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Currently Assigned To</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                    {currentAssignee.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{currentAssignee.name}</p>
                    <p className="text-sm text-muted-foreground">{currentAssignee.code}</p>
                  </div>
                </div>
              </div>

              {/* Engineer List */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Select New Engineer *</label>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {availableEngineers.map((engineer) => (
                    <div
                      key={engineer._id}
                      onClick={() => setFormData({ ...formData, assignedTo: engineer._id })}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        formData.assignedTo === engineer._id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:bg-muted'
                      }`}
                      data-testid={`engineer-option-${engineer._id}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                              engineer.onlineStatus === 'online'
                                ? 'bg-green-500'
                                : engineer.onlineStatus === 'on_task'
                                  ? 'bg-blue-500'
                                  : 'bg-gray-400'
                            }`}
                          >
                            {engineer.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{engineer.name}</p>
                            <p className="text-sm text-muted-foreground">{engineer.employeeCode}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={
                              engineer.onlineStatus === 'online'
                                ? 'bg-green-100 text-green-800'
                                : engineer.onlineStatus === 'on_task'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-gray-100 text-gray-800'
                            }
                          >
                            {engineer.onlineStatus === 'online'
                              ? '🟢 Online'
                              : engineer.onlineStatus === 'on_task'
                                ? '🔵 On Task'
                                : '⚫ Offline'}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{engineer.pendingTasks} pending tasks</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building className="h-3 w-3" />
                          {engineer.zoneName} / {engineer.circleName}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {engineer.phone}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Reason for Reassignment</label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  data-testid="reassign-reason-input"
                />
              </div>

              {/* Notify */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notifyPreviousAssignee}
                  onChange={(e) => setFormData({ ...formData, notifyPreviousAssignee: e.target.checked })}
                  className="w-4 h-4 rounded border-border"
                  data-testid="notify-previous-checkbox"
                />
                <span className="text-sm text-foreground">Notify previous assignee about the change</span>
              </label>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 p-4 border-t border-border bg-muted/30">
              <Button variant="outline" onClick={onClose} data-testid="cancel-reassign-btn">Cancel</Button>
              <Button onClick={handleSubmit} disabled={isSubmitting || !formData.assignedTo} data-testid="confirm-reassign-btn">
                {isSubmitting ? (
                  <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Reassigning...</>
                ) : (
                  <><UserCheck className="h-4 w-4 mr-2" />Reassign Task</>
                )}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ReassignTaskModal;