import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, FileX, Plus } from 'lucide-react';

import { TaskStatsCards } from '@/features/tasks/components/TaskStatsCards';
import { TaskFilters } from '@/features/tasks/components/TaskFilters';
import { TaskTable } from '@/features/tasks/components/TaskTable';
import { UpdateStatusModal } from '@/features/tasks/components/modals/UpdateStatusModal';
import { DeleteTaskModal } from '@/features/tasks/components/modals/DeleteTaskModal';
import { HealthReportModal } from '@/features/tasks/components/modals/HealthReportModal';

import { useTasks } from '@/features/tasks/hooks/useTasks';
import { useTaskModals } from '@/features/tasks/hooks/useTaskModals';
import { Task, TaskStatus } from '@/features/tasks/tasks.skip.types';
import { AsyncBoundary } from '@/components/AsyncBoundary';
import { TableSkeleton } from '@/components';
import { ErrorFallbackProps } from '@/components/ErrorBoundary/ErrorBoundary';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';
import { TASKS_ERROR_MESSAGES } from '@/features/tasks';


const CustomError = ({ error, retry }: ErrorFallbackProps) => (
  <div className="p-4 bg-red-50 border border-red-200 rounded">
    <h3 className="text-red-800">Oops! Something went wrong</h3>
    <p className="text-red-600">{error.message}</p>
    <button onClick={retry} className="mt-2 px-4 py-2 bg-red-600 text-white rounded">
      Try Again
    </button>
  </div>
);

export function TasksPage() {
  const navigate = useNavigate();

  const {
    tasks,
    stats,
    pagination,
    loading,
    errors,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    sortConfig,
    handlePageChange,
    handleSortChange,
    updateTaskStatus,
    deleteTask,
    submitHealthReport,
    saveDraftHealthReport,
    getHealthReport,
    refetchAll,
    refetchTasks,
    refetchStats,
  } = useTasks();

  const {
    statusModalOpen,
    healthReportModalOpen,
    deleteModalOpen,
    selectedTask,
    currentHealthReport,
    openStatusModal,
    closeStatusModal,
    openHealthReportModal,
    closeHealthReportModal,
    openDeleteModal,
    closeDeleteModal
  } = useTaskModals();

  const handleView = (task: Task) => {
    navigate(`/tasks/${task._id}`);
  };

  const handleEdit = (task: Task) => {
    navigate(`/tasks/${task._id}/edit`);
  };

  const handleUpdateStatus = (task: Task) => {
    openStatusModal(task);
  };

  const handleHealthReport = async (task: Task) => {
    const report = await getHealthReport(task._id);
    openHealthReportModal(task, report || undefined);
  };

  const handleDelete = (task: Task) => {
    openDeleteModal(task);
  };

  const confirmStatusUpdate = async (status: TaskStatus) => {
    if (selectedTask) {
      await updateTaskStatus(selectedTask._id, status);
    }
  };

  const confirmDelete = async () => {
    if (selectedTask) {
      await deleteTask(selectedTask._id);
    }
  };

  const handleSaveHealthReport = async (report: any) => {
    if (selectedTask) {
      await submitHealthReport(selectedTask._id, report);
    }
  };

  const handleSaveDraftHealthReport = async (report: any) => {
    if (selectedTask) {
      await saveDraftHealthReport(selectedTask._id, report);
    }
  };


  return (
    <div className="space-y-6" data-testid="tasks-page">
      {/* Page Header */}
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
          <Button
            variant="outline"
            size="sm"
            data-testid="export-tasks-btn"
          >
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

      {/* Stats Cards */}
      <TaskStatsCards stats={stats} />

      {/* Filters */}
      <TaskFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Task Table */}
      <ComponentErrorBoundary
        isLoading={loading.tasks}
        error={errors.tasks}
        onRetry={refetchTasks}
        skeletonType="table"
        skeletonConfig={{ rows: 10, columns: 6 }}
        customErrorMessages={TASKS_ERROR_MESSAGES}
        isEmpty={tasks.length === 0}
        emptyComponent={
          <div className="flex flex-col items-center justify-center py-12 border rounded-lg">
            <FileX className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No tasks found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {searchQuery || activeTab !== 'all'
                ? 'Try adjusting your filters'
                : 'Get started by creating a new task'}
            </p>
            {!searchQuery && activeTab === 'all' && (
              <Button className="mt-4" onClick={() => navigate('/tasks/create')}>
                <Plus className="h-4 w-4 mr-2" />
                Create Task
              </Button>
            )}
          </div>
        }
      >
        <TaskTable
          tasks={tasks}
          pagination={pagination}
          onPageChange={handlePageChange}
          sortConfig={sortConfig}
          onSortChange={handleSortChange}
          loading={loading.tasks}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onUpdateStatus={handleUpdateStatus}
          onHealthReport={handleHealthReport}
        />
      </ComponentErrorBoundary>

      {/* Modals */}
      <UpdateStatusModal
        isOpen={statusModalOpen}
        task={selectedTask}
        onClose={closeStatusModal}
        onConfirm={confirmStatusUpdate}
      />

      <DeleteTaskModal
        isOpen={deleteModalOpen}
        task={selectedTask}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      <HealthReportModal
        isOpen={healthReportModalOpen}
        task={selectedTask}
        initialReport={currentHealthReport}
        onClose={closeHealthReportModal}
        onSave={handleSaveHealthReport}
        onSaveDraft={handleSaveDraftHealthReport}
      />
    </div>
  );
}

export default TasksPage;