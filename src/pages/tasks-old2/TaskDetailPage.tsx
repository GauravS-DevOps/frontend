import { useParams } from 'react-router-dom';

import {
  useTaskDetail,
  useTaskDetailTabs,
  useTaskDetailModals,
  useTaskDetailMessages,
  TaskDetailHeader,
  TaskHeaderCard,
  TaskDetailTabRouter,
  EditTaskModal,
  ReassignTaskModal,
  UpdateTaskStatusModal,
  TaskDetailSkeleton,
} from '@/features/task-details';

import { buildEditFormData } from '@/features/task-details/taskDetail.utils';

// ============================================================================
// PAGE — Thin orchestrator (~70 lines)
// ============================================================================

export function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();

  // ── Hooks ─────────────────────────────────────────────────────────────────
  const { data, isLoading, isError, error, updateTask, reassignTask, updateStatus, refetch } =
    useTaskDetail(id);

  const { activeTab, setActiveTab, tabs } = useTaskDetailTabs();

  const {
    showEditModal, openEditModal, closeEditModal,
    showReassignModal, openReassignModal, closeReassignModal,
    showStatusModal, openStatusModal, closeStatusModal,
  } = useTaskDetailModals();

  const messageState = useTaskDetailMessages({
    isLoading,
    isError,
    error,
    hasData: !!data,
    refetch,
  });

  // ── Loading / Error → Skeleton ────────────────────────────────────────────
  if (messageState.showMessage) {
    return (
      <TaskDetailSkeleton
        enableAnimation={messageState.enableAnimation}
        animationSpeed={messageState.animationSpeed}
        showSkeletonBehind={messageState.showSkeletonBehind}
        messageModalProps={{
          showMessage: messageState.showMessage,
          messageType: messageState.messageType,
          messageConfig: messageState.messageConfig,
          onBack: messageState.onBack,
          onRetry: messageState.onRetry,
          onHome: messageState.onHome,
        }}
      />
    );
  }

  // Safety (TypeScript narrowing — data is guaranteed non-null after messageState check)
  if (!data) return null;

  const { task, availableEngineers } = data;

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6" data-testid="task-detail-page">
      <TaskDetailHeader task={task} onUpdateStatus={openStatusModal} onReassign={openReassignModal} />
      <TaskHeaderCard task={task} />
      <TaskDetailTabRouter data={data} tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Modals */}
      <EditTaskModal
        isOpen={showEditModal}
        taskCode={task.taskCode}
        initialData={buildEditFormData(task)}
        onClose={closeEditModal}
        onSave={updateTask}
      />
      <ReassignTaskModal
        isOpen={showReassignModal}
        taskCode={task.taskCode}
        currentAssignee={{ name: task.assignedToName, code: task.assignedToCode || '' }}
        availableEngineers={availableEngineers}
        onClose={closeReassignModal}
        onSave={reassignTask}
      />
      <UpdateTaskStatusModal
        isOpen={showStatusModal}
        taskCode={task.taskCode}
        currentStatus={task.status}
        onClose={closeStatusModal}
        onSave={updateStatus}
      />
    </div>
  );
}

export default TaskDetailPage;