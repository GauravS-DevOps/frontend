// features/transformers/pages/TransformersPage.tsx

import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Download, Upload } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// Components
import {
  TransformerStatsCards,
  HealthDistributionCard,
  CapacityDistributionCard,
  TransformerFilters,
  TransformerTable,
  TransformerForm,
} from '@/features/transformers';
import { 
  TransformersPageSkeleton,
  TransformerStatsCardsSkeleton,
  TransformerTableSkeleton,
} from '@/features/transformers/components/TransformersPageSkeleton';
import { DeleteConfirmModal } from '@/features/transformers/components/modals/DeleteConfirmModal';

// Hooks
import { useTransformers } from '@/features/transformers/hooks/useTransformers';
import { useTransformerModals } from '@/features/transformers/hooks/useTransformerModals';

// Types & Config
import { Transformer, TransformerFormData } from '@/types/transformers.types';
import { TRANSFORMERS_ERROR_MESSAGES } from '@/features/transformers/transformers.config';

export const TransformersPage = () => {
  const navigate = useNavigate();

  // ============================================
  // Hooks
  // ============================================
  const {
    transformers,
    stats,
    pagination,
    feeders,
    discoms,
    warehouses,
    loading,
    errors,
    filters,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    uniqueCapacities,
    sortConfig,
    handlePageChange,
    handleSortChange,
    createTransformer,
    updateTransformer,
    deleteTransformer,
    exportTransformers,
    refetchTransformers,
    refetchStats,
    refetchAll,
  } = useTransformers();

  const {
    selectedTransformer,
    createModalOpen,
    openCreateModal,
    closeCreateModal,
    editModalOpen,
    openEditModal,
    closeEditModal,
    deleteModalOpen,
    openDeleteModal,
    closeDeleteModal,
  } = useTransformerModals();

  // ============================================
  // Handlers
  // ============================================
  const handleView = useCallback((transformer: Transformer) => {
    navigate(`/transfomarce-managment/details/${transformer.id}`);
  }, [navigate]);

  const handleEdit = useCallback((transformer: Transformer) => {
    openEditModal(transformer);
  }, [openEditModal]);

  const handleDelete = useCallback((transformer: Transformer) => {
    openDeleteModal(transformer);
  }, [openDeleteModal]);

  const handleCreateTransformer = async (data: TransformerFormData) => {
    try {
      await createTransformer(data);
      closeCreateModal();
      toast.success('Transformer created successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create transformer');
    }
  };

  const handleUpdateTransformer = async (data: TransformerFormData) => {
    if (!selectedTransformer) return;
    try {
      await updateTransformer(selectedTransformer.id, data);
      closeEditModal();
      toast.success('Transformer updated successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update transformer');
    }
  };

  const confirmDelete = async () => {
    if (!selectedTransformer) return;
    try {
      await deleteTransformer(selectedTransformer.id);
      closeDeleteModal();
      toast.success('Transformer deleted successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete transformer');
    }
  };

  // ============================================
  // Determine Page State
  // ============================================
  const isInitialLoading = loading.transformers && loading.stats && transformers.length === 0;
  const hasError = errors.transformers !== null;
  const isNetworkError = errors.transformers?.code === 'NETWORK_ERROR';

  // ============================================
  // Render - Initial Loading State
  // ============================================
  if (isInitialLoading) {
    return (
      <TransformersPageSkeleton
        showMessage={true}
        messageType="loading"
        enableAnimation={true}
        showSkeletonBehind={true}
      />
    );
  }

  // ============================================
  // Render - Error State (when no data)
  // ============================================
  if (hasError && transformers.length === 0) {
    return (
      <TransformersPageSkeleton
        showMessage={true}
        messageType={isNetworkError ? 'network_error' : 'error'}
        customTitle={isNetworkError ? 'Connection Lost' : 'Failed to Load Transformers'}
        customDescription={errors.transformers?.message || TRANSFORMERS_ERROR_MESSAGES.default}
        onRetry={refetchAll}
        onBack={() => navigate(-1)}
        onHome={() => navigate('/')}
        showSkeletonBehind={true}
        enableAnimation={true}
      />
    );
  }

  // ============================================
  // Render - Normal State
  // ============================================
  return (
    <div className="space-y-6" data-testid="transformers-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Transformer Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor all transformers in the system
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportTransformers()}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" onClick={openCreateModal}>
            <Plus className="h-4 w-4 mr-2" />
            Add Transformer
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards - with inline loading */}
      {loading.stats ? (
        <TransformerStatsCardsSkeleton enableAnimation={true} />
      ) : (
        <TransformerStatsCards stats={stats.stats} />
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <HealthDistributionCard stats={stats.healthDistribution}  />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <CapacityDistributionCard stats={stats.capacityDistribution}  />
        </motion.div>
      </div>

      {/* Filters */}
      <TransformerFilters
        filters={filters}
        onFilterChange={updateFilter}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        uniqueCapacities={uniqueCapacities}
        totalTransformers={pagination.total_records}
        filteredCount={transformers.length}
      />

      {/* Table - with inline loading */}
      {loading.transformers ? (
        <TransformerTableSkeleton rows={10} enableAnimation={true} />
      ) : transformers.length === 0 ? (
        <TransformersPageSkeleton
          showMessage={true}
          messageType="empty"
          onCreate={openCreateModal}
          showSkeletonBehind={false}
          showStatsCards={false}
          showCharts={false}
          showFilters={false}
        />
      ) : (
        <TransformerTable
          data={transformers}
          pagination={pagination}
          onPageChange={handlePageChange}
          sortConfig={sortConfig}
          onSortChange={handleSortChange}
          loading={loading.transformers}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Modals */}
      <Dialog open={createModalOpen} onOpenChange={closeCreateModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Transformer</DialogTitle>
          </DialogHeader>
          <TransformerForm
            onSubmit={handleCreateTransformer}
            onCancel={closeCreateModal}
            feeders={feeders}
            discoms={discoms}
            warehouses={warehouses}
            isLoading={loading.creating}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={editModalOpen} onOpenChange={closeEditModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Transformer</DialogTitle>
          </DialogHeader>
          {selectedTransformer && (
            <TransformerForm
              initialData={selectedTransformer}
              onSubmit={handleUpdateTransformer}
              onCancel={closeEditModal}
              feeders={feeders}
              discoms={discoms}
              warehouses={warehouses}
              isLoading={loading.updating}
            />
          )}
        </DialogContent>
      </Dialog>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Delete Transformer"
        description={
          selectedTransformer
            ? `Are you sure you want to delete transformer "${selectedTransformer.name || selectedTransformer.code}"?`
            : ''
        }
        isLoading={loading.deleting}
      />
    </div>
  );
};

export default TransformersPage;