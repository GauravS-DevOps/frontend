// features/users/hooks/useUserModals.ts

import { useState, useCallback } from 'react';
import { User } from '../users.types';

interface UseUserModalsReturn {
  // Create/Edit Modal
  createEditModalOpen: boolean;
  editingUser: User | null;
  openCreateModal: () => void;
  openEditModal: (user: User) => void;
  closeCreateEditModal: () => void;

  // Delete Modal
  deleteModalOpen: boolean;
  userToDelete: User | null;
  openDeleteModal: (user: User) => void;
  closeDeleteModal: () => void;

  // Reset Password Modal
  resetPasswordModalOpen: boolean;
  userToResetPassword: User | null;
  openResetPasswordModal: (user: User) => void;
  closeResetPasswordModal: () => void;
}

export function useUserModals(): UseUserModalsReturn {
  // Create/Edit Modal state
  const [createEditModalOpen, setCreateEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Delete Modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // Reset Password Modal state
  const [resetPasswordModalOpen, setResetPasswordModalOpen] = useState(false);
  const [userToResetPassword, setUserToResetPassword] = useState<User | null>(null);

  // Create/Edit Modal handlers
  const openCreateModal = useCallback(() => {
    setEditingUser(null);
    setCreateEditModalOpen(true);
  }, []);

  const openEditModal = useCallback((user: User) => {
    setEditingUser(user);
    setCreateEditModalOpen(true);
  }, []);

  const closeCreateEditModal = useCallback(() => {
    setCreateEditModalOpen(false);
    // Delay clearing the user to allow modal animation to complete
    setTimeout(() => setEditingUser(null), 300);
  }, []);

  // Delete Modal handlers
  const openDeleteModal = useCallback((user: User) => {
    setUserToDelete(user);
    setDeleteModalOpen(true);
  }, []);

  const closeDeleteModal = useCallback(() => {
    setDeleteModalOpen(false);
    setTimeout(() => setUserToDelete(null), 300);
  }, []);

  // Reset Password Modal handlers
  const openResetPasswordModal = useCallback((user: User) => {
    setUserToResetPassword(user);
    setResetPasswordModalOpen(true);
  }, []);

  const closeResetPasswordModal = useCallback(() => {
    setResetPasswordModalOpen(false);
    setTimeout(() => setUserToResetPassword(null), 300);
  }, []);

  return {
    // Create/Edit Modal
    createEditModalOpen,
    editingUser,
    openCreateModal,
    openEditModal,
    closeCreateEditModal,

    // Delete Modal
    deleteModalOpen,
    userToDelete,
    openDeleteModal,
    closeDeleteModal,

    // Reset Password Modal
    resetPasswordModalOpen,
    userToResetPassword,
    openResetPasswordModal,
    closeResetPasswordModal,
  };
}

export default useUserModals;