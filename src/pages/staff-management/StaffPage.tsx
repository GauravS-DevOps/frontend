// pages/StaffPage.tsx

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserX } from 'lucide-react';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';

import {
  useStaff,
  StaffStatsCards,
  StaffFilters,
  StaffTable,
  StaffCard,
  Staff,
  STAFF_ERROR_MESSAGES,
} from '@/features/staff-managment';

export function StaffPage() {
  const navigate = useNavigate();

  const {
    staff,
    stats,
    zones,
    pagination,
    loading,
    errors,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    selectedZone,
    setSelectedZone,
    selectedStatus,
    setSelectedStatus,
    sortConfig,
    handlePageChange,
    handleSortChange,
    resetFilters,
    assignTask,
    contactStaff,
    refetchStaff,
  } = useStaff();

  // Handlers
  const handleView = (staffMember: Staff) => {
    navigate(`/staff-managment/details/${staffMember._id}`);
  };

  const handleAssignTask = async (staffMember: Staff) => {
    // TODO: Open assign task modal
    console.log('Assign task to:', staffMember._id);
  };

  const handleContact = async (staffMember: Staff) => {
    // TODO: Open contact modal or initiate call
    console.log('Contact:', staffMember._id);
  };

  return (
    <div className="space-y-6" data-testid="staff-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        data-testid="staff-header"
      >
        <h1 className="text-2xl font-bold text-foreground">All Staff</h1>
        <p className="text-muted-foreground mt-1">
          Manage field engineers and view their performance
        </p>
      </motion.div>

      {/* Stats Cards */}
      <StaffStatsCards stats={stats} loading={loading.stats} />

      {/* Filters */}
      <StaffFilters
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedZone={selectedZone}
        onZoneChange={setSelectedZone}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        zones={zones}
        onReset={resetFilters}
      />

      {/* Content */}
      <ComponentErrorBoundary
        isLoading={loading.staff}
        error={errors.staff}
        onRetry={refetchStaff}
        skeletonType="table"
        skeletonConfig={{ rows: 10, columns: 6 }}
        customErrorMessages={STAFF_ERROR_MESSAGES}
        isEmpty={staff.length === 0}
        emptyComponent={
          <div
            className="flex flex-col items-center justify-center py-12 border rounded-lg bg-card"
            data-testid="staff-empty-state"
          >
            <UserX className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No staff found</h3>
            <p className="mt-2 text-sm text-muted-foreground text-center">
              {searchQuery || selectedZone !== 'all' || selectedStatus !== 'all'
                ? 'Try adjusting your filters'
                : 'No staff members available'}
            </p>
          </div>
        }
      >
        {viewMode === 'table' ? (
          <StaffTable
            staff={staff}
            pagination={pagination}
            onPageChange={handlePageChange}
            sortConfig={sortConfig}
            onSortChange={handleSortChange}
            loading={loading.staff}
            onView={handleView}
            onAssignTask={handleAssignTask}
            onContact={handleContact}
          />
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            data-testid="staff-cards-grid"
          >
            {staff.map((staffMember, index) => (
              <StaffCard
                key={staffMember._id}
                staff={staffMember}
                index={index}
                onView={handleView}
                onAssignTask={handleAssignTask}
                onContact={handleContact}
              />
            ))}
          </div>
        )}
      </ComponentErrorBoundary>
    </div>
  );
}

export default StaffPage;