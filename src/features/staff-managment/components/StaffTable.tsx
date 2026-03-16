// features/staff/components/StaffTable.tsx

import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, ClipboardList, Phone, Star } from 'lucide-react';
import { Staff } from '../staff.types';
import { PaginationData, SortConfig } from '@/types/table.types';
import { ColumnConfig } from '@/types/column-generator.type';
import { CustomTable, generateReusableColumns } from '@/components/ui/custom/custom-table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getOnlineStatusConfig, getInitials, calculateLevel } from '../staff.utils';
import { cn } from '@/lib/utils';

interface StaffTableProps {
  staff: Staff[];
  pagination: PaginationData;
  onPageChange: (page: number, items_per_page: number) => void;
  sortConfig: SortConfig | null;
  onSortChange: (sortConfig: SortConfig | null) => void;
  loading?: boolean;
  onView: (staff: Staff) => void;
  onAssignTask: (staff: Staff) => void;
  onContact: (staff: Staff) => void;
}

// Column headers
const columnHeaders: Record<string, string> = {
  name: 'Staff',
  zoneName: 'Zone',
  onlineStatus: 'Status',
  rating: 'Rating',
  tasksDoneThisMonth: 'Tasks (Month)',
  points: 'Points',
};

export function StaffTable({
  staff,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onAssignTask,
  onContact,
}: StaffTableProps) {
  const navigate = useNavigate();

  // Column configuration
  const createColumnConfig = useCallback(
    (
      viewFn: (staff: Staff) => void,
      assignTaskFn: (staff: Staff) => void,
      contactFn: (staff: Staff) => void
    ): ColumnConfig<Staff> => ({
      headers: columnHeaders,
      customRenders: {
        name: (_value: unknown, row: Staff) => (
          <div
            className="flex items-center gap-3"
            data-testid={`staff-name-cell-${row._id}`}
          >
            <Avatar className="h-10 w-10">
              <AvatarImage src={row.avatar} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {getInitials(row.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p
                className="font-medium text-foreground"
                data-testid={`staff-fullname-${row._id}`}
              >
                {row.name}
              </p>
              <p
                className="text-xs text-muted-foreground font-mono"
                data-testid={`staff-code-${row._id}`}
              >
                {row.employeeCode}
              </p>
            </div>
          </div>
        ),
        zoneName: (_value: unknown, row: Staff) => (
          <div data-testid={`staff-zone-cell-${row._id}`}>
            <p className="text-sm text-foreground">{row.zoneName}</p>
            <p className="text-xs text-muted-foreground">{row.circleName}</p>
          </div>
        ),
        onlineStatus: (_value: unknown, row: Staff) => {
          const config = getOnlineStatusConfig(row.onlineStatus);
          return (
            <span
              className={cn(
                'px-2 py-1 rounded-full text-xs font-medium border inline-flex items-center gap-1',
                config.className
              )}
              data-testid={`staff-status-${row._id}`}
            >
              <span>{config.icon}</span>
              <span>{config.label}</span>
            </span>
          );
        },
        rating: (_value: unknown, row: Staff) => (
          <div
            className="flex items-center gap-1"
            data-testid={`staff-rating-${row._id}`}
          >
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{row.rating}</span>
          </div>
        ),
        tasksDoneThisMonth: (_value: unknown, row: Staff) => (
          <span
            className="font-medium"
            data-testid={`staff-tasks-${row._id}`}
          >
            {row.tasksDoneThisMonth}
          </span>
        ),
        points: (_value: unknown, row: Staff) => (
          <div data-testid={`staff-points-cell-${row._id}`}>
            <p className="font-semibold text-primary">
              {row.points.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">
              Level {calculateLevel(row.points)}
            </p>
          </div>
        ),
      },
      sortable: {
        name: true,
        zoneName: true,
        rating: true,
        tasksDoneThisMonth: true,
        points: true,
      },
      widths: {
        name: '200px',
        zoneName: '150px',
        onlineStatus: '120px',
        rating: '100px',
        tasksDoneThisMonth: '120px',
        points: '120px',
      },
      exclude: [
        '_id',
        'employeeCode',
        'phone',
        'email',
        'avatar',
        'role',
        'zoneId',
        'circleId',
        'circleName',
        'tasksDoneLifetime',
        'lastSeen',
        'joinedAt',
        'level',
        'rank',
      ],
      order: ['name', 'zoneName', 'onlineStatus', 'rating', 'tasksDoneThisMonth', 'points'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '140px',
          render: (_: unknown, row: Staff) => (
            <div
              className="flex items-center gap-1"
              data-testid={`staff-actions-${row._id}`}
            >
              {/* View */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  viewFn(row);
                }}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="View Details"
                data-testid={`staff-view-btn-${row._id}`}
              >
                <Eye className="h-4 w-4 text-muted-foreground" />
              </button>

              {/* Assign Task */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  assignTaskFn(row);
                }}
                className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-md transition-colors"
                title="Assign Task"
                data-testid={`staff-assign-btn-${row._id}`}
              >
                <ClipboardList className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </button>

              {/* Contact */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  contactFn(row);
                }}
                className="p-1.5 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-md transition-colors"
                title="Contact"
                data-testid={`staff-contact-btn-${row._id}`}
              >
                <Phone className="h-4 w-4 text-green-600 dark:text-green-400" />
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
        createColumnConfig(onView, onAssignTask, onContact)
      ),
    [createColumnConfig, onView, onAssignTask, onContact]
  );

  return (
    <CustomTable
      data={staff}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row: Staff) => row._id}
      cy_id="staff-management"
      showSerialNumber={true}
      hoverable={true}
      emptyMessage="No staff found"
      emptyDescription="Try adjusting your filters"
      onRowClick={(row) => navigate(`/staff/${row._id}`)}
    />
  );
}

export default StaffTable;