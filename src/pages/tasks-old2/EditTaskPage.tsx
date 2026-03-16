import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Feature components
import { TaskBasicsSection } from '@/features/tasks/components/form-sections/TaskBasicsSection';
import { AssetSelectionSection } from '@/features/tasks/components/form-sections/AssetSelectionSection';
import { AssignmentSection } from '@/features/tasks/components/form-sections/AssignmentSection';
import { InstructionsSection } from '@/features/tasks/components/form-sections/InstructionsSection';

// Hooks & Services
import { useTaskForm } from '@/features/tasks/hooks/useTaskForm';
import { taskService } from '@/api/services/task.service';

// Types
import { Task, AssetSearchResult, Engineer } from '@/features/tasks/tasks.skip.types';

export function EditTaskPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [task, setTask] = useState<Task | null>(null);
  const [assets, setAssets] = useState<AssetSearchResult[]>([]);
  const [staff, setStaff] = useState<Engineer[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Load task, assets, and staff data
  useEffect(() => {
    const loadData = async () => {
      if (!id) {
        setLoadError('No task ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setLoadError(null);

        const [taskData, assetsData, staffData] = await Promise.all([
          taskService.getTaskById(id),
          taskService.getAssets(),
          taskService.getAvailableEngineers(),
        ]);

        if (!taskData) {
          setLoadError('Task not found');
          return;
        }

        setTask(taskData);
        setAssets(assetsData);
        setStaff(staffData);
      } catch (err) {
        setLoadError('Failed to load task data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  // Initialize form with task data
  const {
    formData,
    selectedDate,
    isSubmitting,
    error,
    updateFormField,
    handleDateChange,
    handleSubmit,
  } = useTaskForm({
    initialData: task ? {
      title: task.title,
      taskType: task.taskType,
      priority: task.priority,
      description: task.description,
      assetId: task.assetId || '',
      assignedTo: task.assignedTo || '',
      dueDate: task.dueDate,
      dueTime: task.dueTime || '',
      estimatedDuration: task.estimatedDuration?.toString() || '',
      adminInstructions: task.adminInstructions || '',
    } : undefined,
    isEdit: true,
    taskId: id,
  });

  // Loading state
  if (loading) {
    return (
      <div 
        className="flex items-center justify-center h-[60vh]"
        data-testid="edit-task-loading"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading task...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (loadError || !task) {
    return (
      <div 
        className="flex flex-col items-center justify-center h-[60vh]"
        data-testid="edit-task-error"
      >
        <AlertTriangle className="h-16 w-16 text-yellow-500 mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">
          {loadError === 'Task not found' ? 'Task Not Found' : 'Error Loading Task'}
        </h1>
        <p className="text-muted-foreground mb-4">
          {loadError || "The task you're trying to edit doesn't exist."}
        </p>
        <Button onClick={() => navigate('/tasks')} data-testid="back-to-tasks-btn">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Tasks
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto" data-testid="edit-task-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate('/tasks')}
          data-testid="back-btn"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Edit Task - {task.taskCode}
          </h1>
          <p className="text-muted-foreground">Update task details and assignment</p>
        </div>
      </motion.div>

      {/* Error Alert */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Alert variant="destructive" data-testid="form-error-alert">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </motion.div>
      )}

      <form 
        onSubmit={(e) => { 
          e.preventDefault(); 
          handleSubmit(false); 
        }} 
        className="space-y-6"
      >
        {/* Section 1: Task Basics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <TaskBasicsSection 
            formData={formData}
            onChange={updateFormField}
          />
        </motion.div>

        {/* Section 2: Asset Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AssetSelectionSection
            selectedAssetId={formData.assetId}
            assets={assets}
            onSelect={(assetId) => updateFormField('assetId', assetId)}
          />
        </motion.div>

        {/* Section 3: Assignment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <AssignmentSection
            formData={formData}
            staff={staff}
            onChange={updateFormField}
            onDateChange={handleDateChange}
            selectedDate={selectedDate}
          />
        </motion.div>

        {/* Section 4: Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <InstructionsSection
            adminInstructions={formData.adminInstructions}
            onChange={(value) => updateFormField('adminInstructions', value)}
          />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-end gap-4 pt-4 pb-8"
        >
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => navigate('/tasks')}
            disabled={isSubmitting}
            data-testid="cancel-edit-btn"
          >
            Cancel
          </Button>
          <Button 
            type="submit"
            disabled={isSubmitting}
            data-testid="update-task-btn"
          >
            {isSubmitting ? 'Updating...' : '💾 Update Task'}
          </Button>
        </motion.div>
      </form>
    </div>
  );
}

export default EditTaskPage;