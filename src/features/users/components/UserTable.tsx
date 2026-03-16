// features/users/components/UserTable.tsx

import { useCallback, useMemo } from 'react';
import { Eye, Edit, Lock, Unlock, KeyRound, Trash2 } from 'lucide-react';
import { User } from '../users.types';
import { PaginationData, SortConfig } from '@/types/table.types';
import { ColumnConfig } from '@/types/column-generator.type';
import { CustomTable, generateReusableColumns } from '@/components/ui/custom/custom-table';
import { UserAvatar } from './UserAvatar';
import { getRoleBadgeColor, getStatusBadge, formatLastLogin } from '../users.utils';
import { cn } from '@/lib/utils';

interface UserTableProps {
  users: User[];
  pagination: PaginationData;
  onPageChange: (page: number, items_per_page: number) => void;
  sortConfig: SortConfig | null;
  onSortChange: (sortConfig: SortConfig | null) => void;
  loading?: boolean;
  onView: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onToggleStatus: (user: User) => void;
  onResetPassword: (user: User) => void;
}

// Column headers
const columnHeaders: Record<string, string> = {
  name: 'User',
  contact: 'Contact',
  role: 'Role',
  location: 'Zone/Circle',
  status: 'Status',
  lastLogin: 'Last Login',
};

export function UserTable({
  users,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
  onToggleStatus,
  onResetPassword,
}: UserTableProps) {
  // Column configuration
  const createColumnConfig = useCallback(
    (
      viewFn: (user: User) => void,
      editFn: (user: User) => void,
      deleteFn: (user: User) => void,
      toggleStatusFn: (user: User) => void,
      resetPasswordFn: (user: User) => void
    ): ColumnConfig<User> => ({
      headers: columnHeaders,
      customRenders: {
        name: (_value: unknown, row: User) => (
          <div
            className="flex items-center gap-3"
            data-testid={`user-name-cell-${row._id}`}
          >
            <UserAvatar
              name={row.name}
              avatar={row.avatar}
              size="md"
              testId={`user-avatar-${row._id}`}
            />
            <div>
              <p
                className="font-medium text-foreground"
                data-testid={`user-fullname-${row._id}`}
              >
                {row.name}
              </p>
              <p
                className="text-xs text-muted-foreground font-mono"
                data-testid={`user-code-${row._id}`}
              >
                {row.code}
              </p>
            </div>
          </div>
        ),
        contact: (_value: unknown, row: User) => (
          <div data-testid={`user-contact-cell-${row._id}`}>
            <p className="text-sm text-foreground">{row.email}</p>
            <p className="text-xs text-muted-foreground">{row.phone}</p>
          </div>
        ),
        role: (_value: unknown, row: User) => (
          <span
            className={cn(
              'px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap',
              getRoleBadgeColor(row.role)
            )}
            data-testid={`user-role-${row._id}`}
          >
            {row.roleLabel}
          </span>
        ),
        location: (_value: unknown, row: User) => (
          <div data-testid={`user-location-cell-${row._id}`}>
            <p className="text-sm text-foreground">{row.zoneName || '-'}</p>
            <p className="text-xs text-muted-foreground">{row.circleName || '-'}</p>
          </div>
        ),
        status: (_value: unknown, row: User) => {
          const badge = getStatusBadge(row.status);
          return (
            <span
              className={cn(
                'px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1',
                badge.className
              )}
              data-testid={`user-status-${row._id}`}
            >
              <span>{badge.icon}</span>
              <span>{badge.text}</span>
            </span>
          );
        },
        lastLogin: (_value: unknown, row: User) => (
          <span
            className="text-sm text-muted-foreground"
            data-testid={`user-last-login-${row._id}`}
          >
            {row.lastLogin || 'Never'}
          </span>
        ),
      },
      sortable: {
        name: true,
        role: true,
        status: true,
        lastLogin: true,
      },
      widths: {
        name: '200px',
        contact: '200px',
        role: '150px',
        location: '150px',
        status: '130px',
        lastLogin: '120px',
      },
      exclude: [
        '_id',
        'email',
        'phone',
        'code',
        'roleLabel',
        'zoneName',
        'circleName',
        'createdAt',
        'updatedAt',
        'avatar',
      ],
      order: ['name', 'contact', 'role', 'location', 'status', 'lastLogin'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '180px',
          render: (_: unknown, row: User) => (
            <div
              className="flex items-center gap-1"
              data-testid={`user-actions-${row._id}`}
            >
              {/* View */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  viewFn(row);
                }}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="View Details"
                data-testid={`user-view-btn-${row._id}`}
              >
                <Eye className="h-4 w-4 text-muted-foreground" />
              </button>

              {/* Edit */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  editFn(row);
                }}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="Edit"
                data-testid={`user-edit-btn-${row._id}`}
              >
                <Edit className="h-4 w-4 text-muted-foreground" />
              </button>

              {/* Toggle Status */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStatusFn(row);
                }}
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  row.status === 'active'
                    ? 'hover:bg-orange-100 dark:hover:bg-orange-900/30'
                    : 'hover:bg-green-100 dark:hover:bg-green-900/30'
                )}
                title={row.status === 'active' ? 'Deactivate' : 'Activate'}
                data-testid={`user-toggle-status-btn-${row._id}`}
              >
                {row.status === 'active' ? (
                  <Lock className="h-4 w-4 text-orange-600" />
                ) : (
                  <Unlock className="h-4 w-4 text-green-600" />
                )}
              </button>

              {/* Reset Password */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  resetPasswordFn(row);
                }}
                className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-md transition-colors"
                title="Reset Password"
                data-testid={`user-reset-password-btn-${row._id}`}
              >
                <KeyRound className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </button>

              {/* Delete */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteFn(row);
                }}
                className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md transition-colors"
                title="Delete"
                data-testid={`user-delete-btn-${row._id}`}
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
        createColumnConfig(onView, onEdit, onDelete, onToggleStatus, onResetPassword)
      ),
    [createColumnConfig, onView, onEdit, onDelete, onToggleStatus, onResetPassword]
  );

  return (
    <CustomTable
      data={users}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row: User) => row._id}
      cy_id="user-management"
      showSerialNumber={true}
      hoverable={true}
      emptyMessage="No users found"
      emptyDescription="Create a new user or adjust your filters"
    />
  );
}

export default UserTable;