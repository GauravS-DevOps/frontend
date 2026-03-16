// features/stores/pages/StoresPage.tsx

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, Plus, Warehouse } from 'lucide-react';

// Feature components
import { StoreStatsCards, Store, StoreFormValues, StoreFilters, StoreTable, DeleteStoreModal, CreateStoreModal, useStores, useStoreModals, STORES_ERROR_MESSAGES } from '@/features/store-managment';

// Shared components
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';

// ============================================
// Empty State Component
// ============================================
interface EmptyStateProps {
  searchQuery: string;
  activeTab: string;
  onCreateClick: () => void;
}

function EmptyState({ searchQuery, activeTab, onCreateClick }: EmptyStateProps) {
  const hasFilters = searchQuery || activeTab !== 'all';

  return (
    <div className="flex flex-col items-center justify-center py-12 border rounded-lg bg-card">
      <Warehouse className="h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-semibold">No stores found</h3>
      <p className="mt-2 text-sm text-muted-foreground text-center max-w-sm">
        {hasFilters
          ? 'Try adjusting your search or filters to find what you\'re looking for.'
          : 'Get started by creating your first store.'}
      </p>
      {!hasFilters && (
        <Button className="mt-4" onClick={onCreateClick}>
          <Plus className="h-4 w-4 mr-2" />
          Add Store
        </Button>
      )}
    </div>
  );
}

// ============================================
// Main Page Component
// ============================================
export function StoresPage() {
  const navigate = useNavigate();

  // ============================================
  // Hooks
  // ============================================
  const {
    stores,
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
    createStore,
    updateStore,
    deleteStore,
    toggleStoreStatus,
    refetchAll,
    refetchStores,
    refetchStats,
    clearError
  } = useStores();

  const {
    selectedStore,
    createModalOpen,
    openCreateModal,
    closeCreateModal,
    editModalOpen,
    openEditModal,
    closeEditModal,
    deleteModalOpen,
    openDeleteModal,
    closeDeleteModal,
    tasksModalOpen,
    openTasksModal,
    closeTasksModal,
  } = useStoreModals();

  // ============================================
  // Handlers
  // ============================================
  const handleView = (store: Store) => {
    navigate(`/store-managment/details/${store._id}`);
  };

  const handleEdit = (store: Store) => {
    openEditModal(store);
  };

  const handleDelete = (store: Store) => {
    openDeleteModal(store);
  };

  const handleViewTasks = (store: Store) => {
    openTasksModal(store);
  };

  const handleToggleStatus = async (store: Store) => {
    try {
      store._id && await toggleStoreStatus(store._id);
    } catch (error) {
      console.error('Failed to toggle store status:', error);
    }
  };

  // ============================================
  // Modal Confirmations
  // ============================================
  const handleCreateSubmit = async (data: StoreFormValues) => {
    await createStore(data);
    closeCreateModal();
  };

  const handleRetryCreate = () => {
    // Clear the error to show the form again
    clearError('create');
  };


  const handleEditSubmit = async (data: StoreFormValues) => {
    if (selectedStore && selectedStore._id) {
      await updateStore(selectedStore._id, data);
      closeEditModal();
    }
  };

  const handleDeleteConfirm = async () => {
    if (selectedStore && selectedStore._id) {
      await deleteStore(selectedStore._id);
      closeDeleteModal();
    }
  };

  // ============================================
  // Export Handler
  // ============================================
  const handleExport = () => {
    // TODO: Implement export functionality
    console.log('Export stores');
  };


  // ============================================
  // Render
  // ============================================
  return (
    <div className="space-y-6" data-testid="stores-page">
      {/* ==================== Page Header ==================== */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        data-testid="stores-header"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Store Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage stores, warehouses, and distribution centers
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            data-testid="export-stores-btn"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button
            size="sm"
            onClick={openCreateModal}
            data-testid="create-store-btn"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Store
          </Button>
        </div>
      </motion.div>

      {/* ==================== Stats Cards ==================== */}
      <StoreStatsCards stats={stats} loading={loading.stats} />

      {/* ==================== Filters ==================== */}
      <StoreFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onRefresh={refetchAll}
      />

      {/* ==================== Results Count ==================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm text-muted-foreground">
          Showing {stores.length} of {pagination.total_records} stores
        </p>
      </motion.div>

      {/* ==================== Store Table with Error Boundary ==================== */}
      <ComponentErrorBoundary
        isLoading={loading.stores}
        error={errors.stores}
        onRetry={refetchStores}
        skeletonType="table"
        skeletonConfig={{ rows: 10, columns: 8 }}
        customErrorMessages={STORES_ERROR_MESSAGES}
        isEmpty={stores.length === 0}
        emptyComponent={
          <EmptyState
            searchQuery={searchQuery}
            activeTab={activeTab}
            onCreateClick={openCreateModal}
          />
        }
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StoreTable
            stores={stores}
            pagination={pagination}
            onPageChange={handlePageChange}
            sortConfig={sortConfig}
            onSortChange={handleSortChange}
            loading={loading.stores}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onViewTasks={handleViewTasks}
            onToggleStatus={handleToggleStatus}
          />
        </motion.div>
      </ComponentErrorBoundary>

      {/* ==================== Modals ==================== */}
      {/* Create Store Modal */}
      <CreateStoreModal
        isOpen={createModalOpen}
        store={
          {
            "name": "Central Distribution Hub",
            "code": "WH-CENTRAL-001",
            "contactNumber": "8888888888",
            "address": "mumbai",
            "location": "123 Industrial Avenue, New York, NY 10001",
            "latitude": 40.7128,
            "longitude": -74.0060,
            "manager_id": "69a1de84cdace46eaab7d2b2",
            "zone_id": "69b067e3927b2a05c7cd57a6",
            "circle_id": "69b067e3927b2a05c7cd57a7",
            "division_id": "69b067e3927b2a05c7cd57a8",
            "sub_division_id": "69b067e4927b2a05c7cd57a9",
            "feeder_id": "",
            "store_type": "central",
            "capacity_units": 5000,
            "isVirtualStore": false,
            "is_active": true,
            "status": "active"
          } as any
        }
        onClose={closeCreateModal}
        onSubmit={handleCreateSubmit}
        isLoading={loading.create}
        error={errors.create}
        onRetry={handleRetryCreate}
      />

      {/* Edit Store Modal */}
      <CreateStoreModal
        isOpen={editModalOpen}
        store={selectedStore}
        onClose={closeEditModal}
        onSubmit={handleEditSubmit}
      />

      {/* Delete Store Modal */}
      <DeleteStoreModal
        isOpen={deleteModalOpen}
        store={selectedStore}
        onClose={closeDeleteModal}
        onConfirm={handleDeleteConfirm}
      />

      {/* Tasks Modal */}
      {/* {selectedStore && (
        <TasksModal
          isOpen={tasksModalOpen}
          onClose={closeTasksModal}
          assetId={selectedStore._id}
          assetName={selectedStore.name}
          assetCode={selectedStore.code}
        />
      )} */}
    </div>
  );
}

export default StoresPage;