// features/stores/components/StoreTable.tsx

import { useCallback, useMemo, useState } from 'react';
import {
  Eye,
  Edit,
  Trash2,
  MapPin,
  Package,
  MoreHorizontal,
  ClipboardList,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { Store } from '../stores.types';
import { STORE_TYPE_COLORS } from '../stores.config';
import { formatStoreType, getStatusColor } from '../stores.utils';
import { PaginationData, SortConfig, ColumnConfig } from '@/types/table.types';
import { CustomTableDefault, generateReusableColumns } from '@/components/ui/custom/custom-table';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';

interface StoreTableProps {
  stores: Store[];
  pagination?: PaginationData;
  onPageChange?: (page: number, items_per_page: number) => void;
  sortConfig?: SortConfig | null;
  onSortChange?: (sortConfig: SortConfig | null) => void;
  loading?: boolean;
  onView: (store: Store) => void;
  onEdit: (store: Store) => void;
  onDelete: (store: Store) => void;
  onViewTasks?: (store: Store) => void;
  onToggleStatus?: (store: Store) => void;
}

// Column headers
const columnHeaders: Record<string, string> = {
  name: 'Store',
  code: 'Code',
  location: 'Location',
  store_type: 'Type',
  capacity_units: 'Capacity',
  zone_name: 'Zone',
  status: 'Status',
};

// Action Dropdown Component
interface ActionDropdownProps {
  store: Store;
  onView: (store: Store) => void;
  onEdit: (store: Store) => void;
  onDelete: (store: Store) => void;
  onViewTasks?: (store: Store) => void;
  onToggleStatus?: (store: Store) => void;
}

function ActionDropdown({
  store,
  onView,
  onEdit,
  onDelete,
  onViewTasks,
  onToggleStatus,
}: ActionDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="p-2 hover:bg-muted rounded-md transition-colors"
          onClick={(e) => e.stopPropagation()}
          data-testid={`store-actions-${store._id}`}
        >
          <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onView(store)}>
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(store)}>
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </DropdownMenuItem>
        {onViewTasks && (
          <DropdownMenuItem onClick={() => onViewTasks(store)}>
            <ClipboardList className="h-4 w-4 mr-2" />
            View Tasks
          </DropdownMenuItem>
        )}
        {onToggleStatus && (
          <DropdownMenuItem onClick={() => onToggleStatus(store)}>
            {store.status == "active" ? (
              <>
                <ToggleLeft className="h-4 w-4 mr-2" />
                Deactivate
              </>
            ) : (
              <>
                <ToggleRight className="h-4 w-4 mr-2" />
                Activate
              </>
            )}
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => onDelete(store)}
          className="text-red-600 focus:text-red-600"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function StoreTable({
  stores,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
  onViewTasks,
  onToggleStatus,
}: StoreTableProps) {
  // Column configuration
  const createColumnConfig = useCallback(
    (): ColumnConfig<Store> => ({
      headers: columnHeaders,
      customRenders: {
        name: (_value: unknown, row: Store) => (
          <div>
            <p className="font-medium text-foreground">{row.name}</p>
            <p className="text-xs text-muted-foreground">
              ID: {row._id.slice(0, 8)}...
            </p>
          </div>
        ),
        code: (_value: unknown, row: Store) => (
          <span className="font-mono text-sm bg-muted px-2 py-1 rounded">
            {row.code}
          </span>
        ),
        location: (_value: unknown, row: Store) => (
          <div className="flex items-center gap-2 max-w-[200px]">
            <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span className="truncate text-sm">{row.location || '-'}</span>
          </div>
        ),
        store_type: (_value: unknown, row: Store) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
              STORE_TYPE_COLORS[row.store_type || ''] || STORE_TYPE_COLORS.backup
            }`}
          >
            {formatStoreType(row.store_type)}
          </span>
        ),
        capacity_units: (_value: unknown, row: Store) => (
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span>{row.capacity_units?.toLocaleString() || '-'}</span>
          </div>
        ),
        zone_name: (_value: unknown, row: Store) => (
          <span className="text-sm">{row.zone_name || '-'}</span>
        ),
        status: (_value: unknown, row: Store) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              row.status == "active"
            )}`}
          >
            {row.status == "active" ? 'Active' : 'Inactive'}
          </span>
        ),
      },
      sortable: {
        name: true,
        code: true,
        location: true,
        store_type: true,
        capacity_units: true,
        status: false,
      },
      widths: {
        name: '200px',
        code: '120px',
        location: '220px',
        store_type: '130px',
        capacity_units: '120px',
        zone_name: '150px',
        status: '100px',
      },
      exclude: [
        '_id',
        'organization_id',
        'latitude',
        'longitude',
        'manager_id',
        'zone_id',
        'circle_id',
        'division_id',
        'sub_division_id',
        'sub_station_id',
        'created_at',
        'updated_at',
        'manager_name',
        'circle_name',
        'division_name',
        'sub_division_name',
        'sub_station_name',
      ],
      order: [
        'name',
        'code',
        'location',
        'store_type',
        'capacity_units',
        'zone_name',
        'status',
      ],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '80px',
          render: (_: unknown, row: Store) => (
            <ActionDropdown
              store={row}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onViewTasks={onViewTasks}
              onToggleStatus={onToggleStatus}
            />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete, onViewTasks, onToggleStatus]
  );

  // Generate columns
  const columns = useMemo(
    () => generateReusableColumns(createColumnConfig()),
    [createColumnConfig]
  );

  return (
    <CustomTableDefault
      data={stores}
      columns={columns}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row: Store) => row._id}
      cy_id="store-management"
      showSerialNumber={true}
      hoverable={true}
      emptyMessage="No stores found"
      emptyDescription="Create a new store or adjust your filters"
      onRowClick={onView}
    />
  );
}

export default StoreTable;