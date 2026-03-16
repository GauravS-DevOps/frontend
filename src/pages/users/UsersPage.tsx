// pages/UsersPage.tsx

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Plus, UserX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';

import {
  useUsers,
  useUserModals,
  UserTable,
  UserStatsCards,
  UserFilters,
  CreateEditUserModal,
  DeleteUserModal,
  ResetPasswordModal,
  User,
  USERS_ERROR_MESSAGES,
} from '@/features/users';

export function UsersPage() {
  const navigate = useNavigate();

  // Users data and actions
  const {
    users,
    stats,
    pagination,
    loading,
    errors,
    searchQuery,
    setSearchQuery,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,
    sortConfig,
    handlePageChange,
    handleSortChange,
    resetFilters,
    createUser,
    updateUser,
    toggleUserStatus,
    deleteUser,
    resetPassword,
    refetchUsers,
    refetchStats,
  } = useUsers();

  // Modal states
  const {
    createEditModalOpen,
    editingUser,
    openCreateModal,
    openEditModal,
    closeCreateEditModal,
    deleteModalOpen,
    userToDelete,
    openDeleteModal,
    closeDeleteModal,
    resetPasswordModalOpen,
    userToResetPassword,
    openResetPasswordModal,
    closeResetPasswordModal,
  } = useUserModals();

  // Handlers
  const handleView = (user: User) => {
    navigate(`/admin/users/${user._id}`);
  };

  const handleEdit = (user: User) => {
    openEditModal(user);
  };

  const handleDelete = (user: User) => {
    openDeleteModal(user);
  };

  const handleToggleStatus = async (user: User) => {
    try {
      await toggleUserStatus(user);
    } catch (error) {
      console.error('Failed to toggle status:', error);
    }
  };

  const handleResetPassword = (user: User) => {
    openResetPasswordModal(user);
  };

  const handleSaveUser = async (data: any) => {
    if (editingUser) {
      await updateUser(editingUser._id, data);
    } else {
      await createUser(data);
    }
  };

  const handleConfirmDelete = async () => {
    if (userToDelete) {
      await deleteUser(userToDelete._id);
    }
  };

  const handleConfirmResetPassword = async () => {
    if (userToResetPassword) {
      return await resetPassword(userToResetPassword._id);
    }
    return { success: false };
  };

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log('Export users');
  };

  return (
    <div className="p-6 space-y-6" data-testid="users-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        data-testid="users-header"
      >
        <div>
          <h1
            className="text-2xl font-bold text-foreground flex items-center gap-2"
            data-testid="users-page-title"
          >
            👥 User Management
          </h1>
          <p className="text-muted-foreground" data-testid="users-page-subtitle">
            Manage all system users
          </p>
        </div>
        <div className="flex gap-2">
          {/* <Button
            variant="outline"
            onClick={handleExport}
            data-testid="export-users-btn"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button> */}
          <Button
            onClick={openCreateModal}
            data-testid="create-user-btn"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create User
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <UserStatsCards stats={stats} loading={loading.stats} />

      {/* Filters */}
      <UserFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        roleFilter={roleFilter}
        onRoleFilterChange={setRoleFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onReset={resetFilters}
      />

      {/* User Table */}
      <ComponentErrorBoundary
        isLoading={loading.users}
        error={errors.users}
        onRetry={refetchUsers}
        skeletonType="table"
        skeletonConfig={{ rows: 10, columns: 7 }}
        customErrorMessages={USERS_ERROR_MESSAGES}
        isEmpty={users.length === 0}
        emptyComponent={
          <div
            className="flex flex-col items-center justify-center py-12 border rounded-lg bg-card"
            data-testid="users-empty-state"
          >
            <UserX className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No users found</h3>
            <p className="mt-2 text-sm text-muted-foreground text-center">
              {searchQuery || roleFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Get started by creating a new user'}
            </p>
            {!searchQuery && roleFilter === 'all' && statusFilter === 'all' && (
              <Button
                className="mt-4"
                onClick={openCreateModal}
                data-testid="empty-state-create-user-btn"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create User
              </Button>
            )}
          </div>
        }
      >
        <UserTable
          users={users}
          pagination={pagination}
          onPageChange={handlePageChange}
          sortConfig={sortConfig}
          onSortChange={handleSortChange}
          loading={loading.users}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
          onResetPassword={handleResetPassword}
        />
      </ComponentErrorBoundary>

      {/* Modals */}
      <CreateEditUserModal
        isOpen={createEditModalOpen}
        user={editingUser}
        onClose={closeCreateEditModal}
        onSave={handleSaveUser}
        loading={loading.action}
      />

      <DeleteUserModal
        isOpen={deleteModalOpen}
        user={userToDelete}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
        loading={loading.action}
      />

      <ResetPasswordModal
        isOpen={resetPasswordModalOpen}
        user={userToResetPassword}
        onClose={closeResetPasswordModal}
        onConfirm={handleConfirmResetPassword}
        loading={loading.action}
      />
    </div>
  );
}

export default UsersPage;