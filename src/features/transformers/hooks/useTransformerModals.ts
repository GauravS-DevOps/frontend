// features/transformers/hooks/useTransformerModals.ts

import { useState, useCallback } from 'react';
import { Transformer } from '@/types/transformers.types';

export function useTransformerModals() {
  // ============================================
  // State
  // ============================================
  const [selectedTransformer, setSelectedTransformer] = useState<Transformer | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);

  // ============================================
  // Create Modal
  // ============================================
  const openCreateModal = useCallback(() => {
    setCreateModalOpen(true);
  }, []);

  const closeCreateModal = useCallback(() => {
    setCreateModalOpen(false);
  }, []);

  // ============================================
  // Edit Modal
  // ============================================
  const openEditModal = useCallback((transformer: Transformer) => {
    setSelectedTransformer(transformer);
    setEditModalOpen(true);
  }, []);

  const closeEditModal = useCallback(() => {
    setEditModalOpen(false);
    setSelectedTransformer(null);
  }, []);

  // ============================================
  // Delete Modal
  // ============================================
  const openDeleteModal = useCallback((transformer: Transformer) => {
    setSelectedTransformer(transformer);
    setDeleteModalOpen(true);
  }, []);

  const closeDeleteModal = useCallback(() => {
    setDeleteModalOpen(false);
    setSelectedTransformer(null);
  }, []);

  // ============================================
  // Status Modal
  // ============================================
  const openStatusModal = useCallback((transformer: Transformer) => {
    setSelectedTransformer(transformer);
    setStatusModalOpen(true);
  }, []);

  const closeStatusModal = useCallback(() => {
    setStatusModalOpen(false);
    setSelectedTransformer(null);
  }, []);

  // ============================================
  // Import Modal
  // ============================================
  const openImportModal = useCallback(() => {
    setImportModalOpen(true);
  }, []);

  const closeImportModal = useCallback(() => {
    setImportModalOpen(false);
  }, []);

  // ============================================
  // Details Modal
  // ============================================
  const openDetailsModal = useCallback((transformer: Transformer) => {
    setSelectedTransformer(transformer);
    setDetailsModalOpen(true);
  }, []);

  const closeDetailsModal = useCallback(() => {
    setDetailsModalOpen(false);
    setSelectedTransformer(null);
  }, []);

  // ============================================
  // Close All Modals
  // ============================================
  const closeAllModals = useCallback(() => {
    setCreateModalOpen(false);
    setEditModalOpen(false);
    setDeleteModalOpen(false);
    setStatusModalOpen(false);
    setImportModalOpen(false);
    setDetailsModalOpen(false);
    setSelectedTransformer(null);
  }, []);

  // ============================================
  // Return
  // ============================================
  return {
    // Selected transformer
    selectedTransformer,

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

    // Status modal
    statusModalOpen,
    openStatusModal,
    closeStatusModal,

    // Import modal
    importModalOpen,
    openImportModal,
    closeImportModal,

    // Details modal
    detailsModalOpen,
    openDetailsModal,
    closeDetailsModal,

    // Utility
    closeAllModals,
  };
}