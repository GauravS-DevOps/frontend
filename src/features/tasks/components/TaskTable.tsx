import { useCallback, useMemo } from 'react';
import { Eye, RefreshCw, FileText, Edit, Trash2 } from 'lucide-react';

import { Task } from '../tasks.skip.types';
import { formatSnakeCase } from '../tasks.utils';
import {
  TASK_TABLE_COLUMN_HEADERS,
  TASK_TABLE_COLUMN_WIDTHS,
  TASK_TABLE_COLUMN_ORDER,
  TASK_TABLE_SORTABLE_COLUMNS,
  TASK_TABLE_EXCLUDED_FIELDS,
  TABLE_STATUS_COLORS,
  TABLE_PRIORITY_COLORS,
  TABLE_TASK_TYPE_COLORS,
  DEFAULT_BADGE_COLOR,
} from '../tasks.config';
import { PaginationData, SortConfig } from '@/types/table.types';
import { ColumnConfig } from '@/types/column-generator.type';
import { CustomTableDefault, generateReusableColumns } from '@/components/ui/custom/custom-table';

// ============================================================================
// Props
// ============================================================================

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

// ============================================================================
// Color helpers (simple lookups into config maps)
// ============================================================================

const badgeColor = (map: Record<string, string>, value: string) =>
  map[value.toLowerCase()] || DEFAULT_BADGE_COLOR;

// ============================================================================
// Component
// ============================================================================

export function TaskTable({
  tasks, pagination, onPageChange, sortConfig, onSortChange,
  loading = false, onView, onEdit, onDelete, onUpdateStatus, onHealthReport,
}: TaskTableProps) {

  const createColumnConfig = useCallback(
    (): ColumnConfig<Task> => ({
      headers: TASK_TABLE_COLUMN_HEADERS,
      widths: TASK_TABLE_COLUMN_WIDTHS,
      sortable: TASK_TABLE_SORTABLE_COLUMNS,
      exclude: TASK_TABLE_EXCLUDED_FIELDS as (keyof Task)[],
      order: TASK_TABLE_COLUMN_ORDER as (keyof Task)[],

      customRenders: {
        taskCode: (_v: unknown, row: Task) => (
          <div>
            <p className="text-sm text-foreground truncate max-w-[200px]" title={row.title}>
              {row.title}
            </p>
            <p className="font-medium text-muted-foreground" data-testid={`task-code-${row._id}`}>
              {row.taskCode}
            </p>
          </div>
        ),
        assetCode: (_v: unknown, row: Task) => (
          <div>
            <p className="font-medium text-foreground">{row.assetCode}</p>
            {row.assetCapacity && row.assetCapacity !== 'N/A' && (
              <p className="text-sm text-muted-foreground">{row.assetCapacity} KVA</p>
            )}
          </div>
        ),
        taskType: (_v: unknown, row: Task) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${badgeColor(TABLE_TASK_TYPE_COLORS, row.taskType || '')}`}
            data-testid={`task-type-${row._id}`}
          >
            {formatSnakeCase(row.taskType || 'N/A')}
          </span>
        ),
        priority: (_v: unknown, row: Task) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${badgeColor(TABLE_PRIORITY_COLORS, row.priority)}`}
            data-testid={`task-priority-${row._id}`}
          >
            {row.priority}
          </span>
        ),
        status: (_v: unknown, row: Task) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${badgeColor(TABLE_STATUS_COLORS, row.status)}`}
            data-testid={`task-status-${row._id}`}
          >
            {formatSnakeCase(row.status)}
          </span>
        ),
        hasHealthReport: (_v: unknown, row: Task) => (
          <span
            className={`flex items-center gap-1 text-sm ${
              row.hasHealthReport
                ? 'text-green-600 dark:text-green-400'
                : 'text-yellow-600 dark:text-yellow-400'
            }`}
            data-testid={`health-report-status-${row._id}`}
          >
            {row.hasHealthReport ? '✅ Submitted' : '⏳ Pending'}
          </span>
        ),
      },

      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '180px',
          render: (_: unknown, row: Task) => (
            <div className="flex items-center gap-1">
              <ActionBtn icon={Eye} title="View Details" onClick={() => onView(row)} testId={`task-view-btn-${row._id}`} />
              <ActionBtn icon={RefreshCw} title="Update Status" onClick={() => onUpdateStatus(row)} testId={`task-status-btn-${row._id}`} hoverClass="hover:bg-blue-100 dark:hover:bg-blue-900/30" iconClass="text-blue-600 dark:text-blue-400" />
              <ActionBtn icon={FileText} title="Health Report" onClick={() => onHealthReport(row)} testId={`task-health-btn-${row._id}`} hoverClass="hover:bg-green-100 dark:hover:bg-green-900/30" iconClass="text-green-600 dark:text-green-400" />
              <ActionBtn icon={Edit} title="Edit" onClick={() => onEdit(row)} testId={`task-edit-btn-${row._id}`} />
              <ActionBtn icon={Trash2} title="Delete" onClick={() => onDelete(row)} testId={`task-delete-btn-${row._id}`} hoverClass="hover:bg-red-100 dark:hover:bg-red-900/30" iconClass="text-red-600 dark:text-red-400" />
            </div>
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete, onUpdateStatus, onHealthReport]
  );

  const columns = useMemo(
    () => generateReusableColumns(createColumnConfig()),
    [createColumnConfig]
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
      showSerialNumber
      hoverable
      emptyMessage="No tasks found"
      emptyDescription="Create a new task or adjust your filters"
    />
  );
}

// ============================================================================
// Tiny action button helper (keeps render column DRY)
// ============================================================================

function ActionBtn({
  icon: Icon, title, onClick, testId,
  hoverClass = 'hover:bg-muted',
  iconClass = 'text-muted-foreground',
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  onClick: () => void;
  testId: string;
  hoverClass?: string;
  iconClass?: string;
}) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`p-1.5 ${hoverClass} rounded-md transition-colors`}
      title={title}
      data-testid={testId}
    >
      <Icon className={`h-4 w-4 ${iconClass}`} />
    </button>
  );
}

export default TaskTable;