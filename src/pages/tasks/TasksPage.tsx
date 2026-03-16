import { useNavigate } from 'react-router-dom';

import { useTasks } from '@/features/tasks/hooks/useTasks';
import { useTaskModals } from '@/features/tasks/hooks/useTaskModals';
import { Task, TaskStatus } from '@/features/tasks/tasks.skip.types';
import { TASKS_ERROR_MESSAGES } from '@/features/tasks';

import { TaskPageHeader } from '@/features/tasks/components/TaskPageHeader';
import { TaskStatsCards } from '@/features/tasks/components/TaskStatsCards';
import { TaskFilters } from '@/features/tasks/components/TaskFilters';
import { TaskTable } from '@/features/tasks/components/TaskTable';
import { TaskEmptyState } from '@/features/tasks/components/TaskEmptyState';
import { UpdateStatusModal } from '@/features/tasks/components/modals/UpdateStatusModal';
import { DeleteTaskModal } from '@/features/tasks/components/modals/DeleteTaskModal';
import { HealthReportModal } from '@/features/tasks/components/modals/HealthReportModal';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';

export function TasksPage() {
  const navigate = useNavigate();

  const {
    tasks, stats, pagination, loading, errors,
    searchQuery, setSearchQuery, activeTab, setActiveTab,
    sortConfig, handlePageChange, handleSortChange,
    updateTaskStatus, deleteTask,
    submitHealthReport, saveDraftHealthReport, getHealthReport,
    refetchTasks,
  } = useTasks();

  const {
    statusModalOpen, healthReportModalOpen, deleteModalOpen,
    selectedTask, currentHealthReport,
    openStatusModal, closeStatusModal,
    openHealthReportModal, closeHealthReportModal,
    openDeleteModal, closeDeleteModal,
  } = useTaskModals();

  const handleView = (task: Task) => navigate(`/tasks/${task._id}`);
  const handleEdit = (task: Task) => navigate(`/tasks/${task._id}/edit`);

  const handleHealthReport = async (task: Task) => {
    const report = await getHealthReport(task._id);
    openHealthReportModal(task, report || undefined);
  };

  return (
    <div className="space-y-6" data-testid="tasks-page">
      <TaskPageHeader />
      <TaskStatsCards stats={stats} />

      <TaskFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <ComponentErrorBoundary
        isLoading={loading.tasks}
        error={errors.tasks}
        onRetry={refetchTasks}
        skeletonType="table"
        skeletonConfig={{ rows: 10, columns: 6 }}
        customErrorMessages={TASKS_ERROR_MESSAGES}
        isEmpty={tasks.length === 0}
        emptyComponent={<TaskEmptyState searchQuery={searchQuery} activeTab={activeTab} />}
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
          onDelete={openDeleteModal}
          onUpdateStatus={openStatusModal}
          onHealthReport={handleHealthReport}
        />
      </ComponentErrorBoundary>

      <UpdateStatusModal
        isOpen={statusModalOpen}
        task={selectedTask}
        onClose={closeStatusModal}
        onConfirm={(status: TaskStatus) => selectedTask && updateTaskStatus(selectedTask._id, status)}
      />

      <DeleteTaskModal
        isOpen={deleteModalOpen}
        task={selectedTask}
        onClose={closeDeleteModal}
        onConfirm={() => selectedTask && deleteTask(selectedTask._id)}
      />

      <HealthReportModal
        isOpen={healthReportModalOpen}
        task={selectedTask}
        initialReport={currentHealthReport}
        onClose={closeHealthReportModal}
        onSave={(report) => selectedTask && submitHealthReport(selectedTask._id, report)}
        onSaveDraft={(report) => selectedTask && saveDraftHealthReport(selectedTask._id, report)}
      />
    </div>
  );
}

export default TasksPage;