// features/stores/hooks/useStoreModals.ts

import { useState, useCallback } from 'react';
import { Store } from '../stores.types';

export function useStoreModals() {
  // ============================================
  // State
  // ============================================
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [tasksModalOpen, setTasksModalOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);

  // ============================================
  // Create Modal
  // ============================================
  const openCreateModal = useCallback(() => {
    setSelectedStore(null);
    setCreateModalOpen(true);
  }, []);

  const closeCreateModal = useCallback(() => {
    setCreateModalOpen(false);
  }, []);

  // ============================================
  // Edit Modal
  // ============================================
  const openEditModal = useCallback((store: Store) => {
    setSelectedStore(store);
    setEditModalOpen(true);
  }, []);

  const closeEditModal = useCallback(() => {
    setEditModalOpen(false);
    setSelectedStore(null);
  }, []);

  // ============================================
  // Delete Modal
  // ============================================
  const openDeleteModal = useCallback((store: Store) => {
    setSelectedStore(store);
    setDeleteModalOpen(true);
  }, []);

  const closeDeleteModal = useCallback(() => {
    setDeleteModalOpen(false);
    setSelectedStore(null);
  }, []);

  // ============================================
  // Tasks Modal
  // ============================================
  const openTasksModal = useCallback((store: Store) => {
    setSelectedStore(store);
    setTasksModalOpen(true);
  }, []);

  const closeTasksModal = useCallback(() => {
    setTasksModalOpen(false);
    setSelectedStore(null);
  }, []);

  // ============================================
  // Status Modal
  // ============================================
  const openStatusModal = useCallback((store: Store) => {
    setSelectedStore(store);
    setStatusModalOpen(true);
  }, []);

  const closeStatusModal = useCallback(() => {
    setStatusModalOpen(false);
    setSelectedStore(null);
  }, []);

  // ============================================
  // Return
  // ============================================
  return {
    // Selected store
    selectedStore,

    // Create modal
    createModalOpen,
    openCreateModal,
    closeCreateModal,

    // Edit modal
    editModalOpen,
    openEditModal,
    closeEditModal,

    // Delete modal
    deleteModalOpen,
    openDeleteModal,
    closeDeleteModal,

    // Tasks modal
    tasksModalOpen,
    openTasksModal,
    closeTasksModal,

    // Status modal
    statusModalOpen,
    openStatusModal,
    closeStatusModal,
  };
}