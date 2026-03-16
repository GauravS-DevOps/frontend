import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { CustomTable } from '../../components/ui/custom/custom-table/CustomTable';
import { useStaffController, Staff } from '../../hooks/useStaffController';
import {
  StaffFilters,
  StaffExpandedDetails,
  ViewStaffDialog,
  EditStaffDialog,
  DeleteStaffDialog,
  AddStaffDialog,
} from '../../components/staff';

const StaffManagementPage: React.FC = () => {
  const {
    paginatedData,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    filters,
    setFilter,
    pagination,
    handlePageChange,
    sortConfig,
    handleSortChange,
    selectedIds,
    handleSelectionChange,
    selectedItem,
    dialogMode,
    handleView,
    handleEdit,
    handleDelete,
    handleCreate,
    handleCloseDialog,
    handleRefresh,
    columns,
    departments,
    statuses,
  } = useStaffController();

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-destructive">{error}</p>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Staff Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor your team members and more
          </p>
        </div>
      </div>

      {/* Filters */}
      <StaffFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={filters.status || 'all'}
        onStatusChange={(value) => setFilter('status', value)}
        departmentFilter={filters.department || 'all'}
        onDepartmentChange={(value) => setFilter('department', value)}
        departments={departments}
        statuses={statuses}
        onRefresh={handleRefresh}
        onAddNew={handleCreate}
        isLoading={isLoading}
      />

      {/* Selection Actions */}
      {selectedIds.length > 0 && (
        <Card>
          <CardContent className="py-3 px-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {selectedIds.length} item(s) selected
              </span>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-sm bg-muted hover:bg-muted/80 rounded-md transition-colors">
                  Export Selected
                </button>
                <button className="px-3 py-1.5 text-sm bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-md transition-colors">
                  Delete Selected
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Members ({pagination.total_records})</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomTable
            data={paginatedData}
            columns={columns as any}
            pagination={pagination}
            onPageChange={handlePageChange}
            // isRowSelectionEnabled={true}
            loading={isLoading}
            keyExtractor={(row: any) => row.id}
            // expandableContent={(row: Staff) => <StaffExpandedDetails staff={row} />}
            onSelectionChange={handleSelectionChange}
            sortConfig={sortConfig}
            onSortChange={handleSortChange}
            cy_id="staff-management"
          />
        </CardContent>
      </Card>

      {/* Dialogs */}
      <ViewStaffDialog
        staff={selectedItem}
        open={dialogMode === 'view'}
        onClose={handleCloseDialog}
      />

      <EditStaffDialog
        staff={selectedItem}
        open={dialogMode === 'edit'}
        onClose={handleCloseDialog}
        onSave={(staff) => {
          console.log('Saving staff:', staff);
          handleCloseDialog();
        }}
      />

      <DeleteStaffDialog
        staff={selectedItem}
        open={dialogMode === 'delete'}
        onClose={handleCloseDialog}
        onConfirm={() => {
          console.log('Deleting staff:', selectedItem?.id);
          handleCloseDialog();
        }}
      />

      <AddStaffDialog
        open={dialogMode === 'create'}
        onClose={handleCloseDialog}
        onSave={(data) => {
          console.log('Adding staff:', data);
          handleCloseDialog();
        }}
      />
    </div>
  );
};

export default StaffManagementPage;
