// components/tasks/TaskTable.tsx
import { useCallback, useMemo } from 'react';
import { Eye, RefreshCw, FileText, Edit, Trash2 } from 'lucide-react';

import { Task } from '../tasks.types';
import { PaginationData, SortConfig } from '@/types/table.types';
import { ColumnConfig } from '@/types/column-generator.type';
import { CustomTableDefault, generateReusableColumns } from '@/components/ui/custom/custom-table';

interface TaskTableProps {
  tasks: Task[];
  pagination: PaginationData;
  onPageChange: (page: number, items_per_page: number) => void;
  sortConfig: SortConfig | null;
  onSortChange: (sortConfig: SortConfig | null) => void;
  loading?: boolean;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onUpdateStatus: (task: Task) => void;
  onHealthReport: (task: Task) => void;
}

// Helper functions
const getTaskTypeColor = (type: string): string => {
  const colors: Record<string, string> = {
    visual_inspection: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    routine_inspection: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    preventive: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    corrective: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    emergency: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  };
  return colors[type.toLowerCase()] || colors.default;
};

const getPriorityColor = (priority: string): string => {
  const colors: Record<string, string> = {
    critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  };
  return colors[priority.toLowerCase()] || colors.default;
};

const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    open: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    in_progress: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  };
  return colors[status.toLowerCase()] || colors.default;
};

const formatText = (text: string): string => {
  return text
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

// Column headers
const columnHeaders: Record<string, string> = {
  taskCode: 'Task',
  assetCode: 'Asset',
  taskType: 'Type',
  priority: 'Priority',
  status: 'Status',
  assignedToName: 'Assigned',
  hasHealthReport: 'Health Report',
};

export function TaskTable({
  tasks,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
  onUpdateStatus,
  onHealthReport,
}: TaskTableProps) {

  // Column configuration
  const createColumnConfig: any = useCallback(
    (
      viewFn: (task: Task) => void,
      editFn: (task: Task) => void,
      deleteFn: (task: Task) => void,
      updateStatusFn: (task: Task) => void,
      healthReportFn: (task: Task) => void
    ): ColumnConfig<Task> => ({
      headers: columnHeaders,
      customRenders: {
        taskCode: (_value: unknown, row: Task) => (
          <div>
            <p className="text-sm text-foreground truncate max-w-[200px]" title={row.title}>
              {row.title}
            </p>
            <p className="font-medium text-muted-foreground " data-testid={`task-code-${row._id}`}>
              {row.taskCode}
            </p>

          </div>
        ),
        assetCode: (_value: unknown, row: Task) => (
          <div>
            <p className="font-medium text-foreground">{row.assetCode}</p>
            {row.assetCapacity && row.assetCapacity !== 'N/A' && (
              <p className="text-sm text-muted-foreground">{row.assetCapacity} KVA</p>
            )}
          </div>
        ),
        taskType: (_value: unknown, row: Task) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getTaskTypeColor(row.taskType || '')}`}
            data-testid={`task-type-${row._id}`}
          >
            {formatText(row.taskType || 'N/A')}
          </span>
        ),
        priority: (_value: unknown, row: Task) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getPriorityColor(row.priority)}`}
            data-testid={`task-priority-${row._id}`}
          >
            {row.priority}
          </span>
        ),
        status: (_value: unknown, row: Task) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}
            data-testid={`task-status-${row._id}`}
          >
            {formatText(row.status)}
          </span>
        ),
        hasHealthReport: (_value: unknown, row: Task) => (
          row.hasHealthReport ? (
            <span
              className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm"
              data-testid={`health-report-status-${row._id}`}
            >
              ✅ Submitted
            </span>
          ) : (
            <span
              className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400 text-sm"
              data-testid={`health-report-status-${row._id}`}
            >
              ⏳ Pending
            </span>
          )
        ),
      },
      sortable: {
        taskCode: true,
        assetCode: true,
        taskType: true,
        priority: true,
        status: true,
        assignedToName: true,
      },
      widths: {
        taskCode: '220px',
        assetCode: '150px',
        taskType: '140px',
        priority: '100px',
        status: '120px',
        assignedToName: '130px',
        hasHealthReport: '130px',
      },
      exclude: [
        '_id', 'title', 'description', 'assetId', 'assetName', 'assetCapacity',
        'assetManufacturer', 'assignedTo', 'assignedToCode', 'assignedBy',
        'assignedByName', 'dueDate', 'createdAt', 'completedAt', 'estimatedDuration',
        'adminInstructions', 'healthScoreBefore'
      ],
      order: ['taskCode', 'assetCode', 'taskType', 'priority', 'status', 'assignedToName', 'hasHealthReport'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '180px',
          render: (_: unknown, row: Task) => (
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  viewFn(row);
                }}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="View Details"
                data-testid={`task-view-btn-${row._id}`}
              >
                <Eye className="h-4 w-4 text-muted-foreground" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  updateStatusFn(row);
                }}
                className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-md transition-colors"
                title="Update Status"
                data-testid={`task-status-btn-${row._id}`}
              >
                <RefreshCw className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  healthReportFn(row);
                }}
                className="p-1.5 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-md transition-colors"
                title="Health Report"
                data-testid={`task-health-btn-${row._id}`}
              >
                <FileText className="h-4 w-4 text-green-600 dark:text-green-400" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  editFn(row);
                }}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="Edit"
                data-testid={`task-edit-btn-${row._id}`}
              >
                <Edit className="h-4 w-4 text-muted-foreground" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteFn(row);
                }}
                className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md transition-colors"
                title="Delete"
                data-testid={`task-delete-btn-${row._id}`}
              >
                <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
              </button>
            </div>
          ),
        },
      ],
    }),
    []
  );

  // Generate columns
  const columns = useMemo(
    () =>
      generateReusableColumns(
        createColumnConfig(onView, onEdit, onDelete, onUpdateStatus, onHealthReport)
      ),
    [createColumnConfig, onView, onEdit, onDelete, onUpdateStatus, onHealthReport]
  );

  return (
    <CustomTableDefault
      data={tasks}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row: Task) => row._id}
      cy_id="task-management"
      showSerialNumber={true}
      hoverable={true}
      emptyMessage="No tasks found"
      emptyDescription="Create a new task or adjust your filters"
    />
  );
}

export default TaskTable;