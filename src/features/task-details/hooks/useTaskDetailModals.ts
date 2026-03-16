import { useState, useCallback } from 'react';
import type { TaskDetailModalsState, UseTaskDetailModalsReturn } from '../taskDetail.types';

// ============================================================================
// HOOK
// ============================================================================

export function useTaskDetailModals(): UseTaskDetailModalsReturn {
  const [modals, setModals] = useState<TaskDetailModalsState>({
    edit: false,
    reassign: false,
    status: false,
  });

  const openModal = useCallback((modal: keyof TaskDetailModalsState) => {
    setModals((prev) => ({ ...prev, [modal]: true }));
  }, []);

  const closeModal = useCallback((modal: keyof TaskDetailModalsState) => {
    setModals((prev) => ({ ...prev, [modal]: false }));
  }, []);

  const closeAllModals = useCallback(() => {
    setModals({ edit: false, reassign: false, status: false });
  }, []);

  return {
    modals,
    showEditModal: modals.edit,
    openEditModal: useCallback(() => openModal('edit'), [openModal]),
    closeEditModal: useCallback(() => closeModal('edit'), [closeModal]),
    showReassignModal: modals.reassign,
    openReassignModal: useCallback(() => openModal('reassign'), [openModal]),
    closeReassignModal: useCallback(() => closeModal('reassign'), [closeModal]),
    showStatusModal: modals.status,
    openStatusModal: useCallback(() => openModal('status'), [openModal]),
    closeStatusModal: useCallback(() => closeModal('status'), [closeModal]),
    closeAllModals,
  };
}

export default useTaskDetailModals;