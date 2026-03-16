import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { CustomTable } from '../../components/ui/custom/custom-table/CustomTable';
import { useTasksController } from '../../hooks/useTasksController';
import { TaskFilters } from '../../components/tasks/TaskFilters';
import { TaskDialogs } from '../../components/tasks/TaskDialogs';
import { TaskExpandedDetails } from '../../components/tasks/TaskExpandedDetails';

export const TasksPage: React.FC = () => {
  const {
    paginatedData,
    columns,
    taskCounts,
    pagination,
    handlePageChange,
    sortConfig,
    handleSortChange,
    selectedIds,
    handleSelectionChange,
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    activeTab,
    setActiveTab,
    isAddDialogOpen,
    setIsAddDialogOpen,
    isLoading,
  } = useTasksController();

  return (
    <div className="space-y-6">
      {/* Filters */}
      <TaskFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        taskCounts={taskCounts}
        onAddClick={() => setIsAddDialogOpen(true)}
      />

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Tasks Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomTable
            data={paginatedData}
            columns={columns}
            pagination={pagination}
            onPageChange={handlePageChange}
            // isRowSelectionEnabled={true}
            loading={isLoading}
            keyExtractor={(row:any) => row.id}
            // expandableContent={(row) => <TaskExpandedDetails task={row} />}
            onSelectionChange={handleSelectionChange}
            sortConfig={sortConfig}
            onSortChange={handleSortChange}
            cy_id="tasks-management"
          />
        </CardContent>
      </Card>

      {/* Dialogs */}
      <TaskDialogs
        isAddDialogOpen={isAddDialogOpen}
        onAddDialogClose={() => setIsAddDialogOpen(false)}
      />
    </div>
  );
};

export default TasksPage;
