import { useCallback, useMemo } from 'react';
import { Eye, Edit, Trash2, MapPin, Package } from 'lucide-react';
import { Store, getStoreTypeLabel } from '@/types/store.types';
import { PaginationData, SortConfig, ColumnConfig } from '@/types/common.types';
import { CustomTableDefault, generateReusableColumns } from '@/components/ui/custom/custom-table';
import { getStatusColor, getStoreTypeColor, formatText } from '../stores.utils';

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
}

// Column headers
const columnHeaders: Record<string, string> = {
  name: 'Store',
  code: 'Code',
  location: 'Location',
  store_type: 'Type',
  capacity_units: 'Capacity',
  zone_name: 'Zone',
  is_active: 'Status',
};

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
}: StoreTableProps) {
  // Column configuration
  const createColumnConfig = useCallback(
    (
      viewFn: (store: Store) => void,
      editFn: (store: Store) => void,
      deleteFn: (store: Store) => void
    ): ColumnConfig<Store> => ({
      headers: columnHeaders,
      customRenders: {
        name: (_value: unknown, row: Store) => (
          <div data-testid={`store-row-${row.id}`}>
            <p className="font-medium text-[hsl(var(--foreground))]">{row.name}</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">
              ID: {row.id.slice(0, 8)}...
            </p>
          </div>
        ),
        code: (_value: unknown, row: Store) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code}
          </span>
        ),
        location: (_value: unknown, row: Store) => (
          <div className="flex items-center gap-2 max-w-[200px]">
            <MapPin className="h-4 w-4 text-[hsl(var(--muted-foreground))] flex-shrink-0" />
            <span className="truncate text-sm">{row.location || '-'}</span>
          </div>
        ),
        store_type: (_value: unknown, row: Store) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStoreTypeColor(row.store_type || '')}`}
            data-testid={`store-type-${row.id}`}
          >
            {formatText(row.store_type || '')}
          </span>
        ),
        capacity_units: (_value: unknown, row: Store) => (
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
            <span>{row.capacity_units?.toLocaleString() || '-'}</span>
          </div>
        ),
        zone_name: (_value: unknown, row: Store) => (
          <span className="text-sm">{row.zone_name || '-'}</span>
        ),
        is_active: (_value: unknown, row: Store) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.is_active)}`}
            data-testid={`store-status-${row.id}`}
          >
            {row.is_active ? 'Active' : 'Inactive'}
          </span>
        ),
      },
      sortable: {
        name: true,
        code: true,
        location: true,
        store_type: true,
        capacity_units: true,
        is_active: true,
      },
      widths: {
        name: '200px',
        code: '120px',
        location: '220px',
        store_type: '130px',
        capacity_units: '120px',
        zone_name: '150px',
        is_active: '100px',
      },
      exclude: [
        'id',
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
        'is_active',
      ],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '140px',
          render: (_: unknown, row: Store) => (
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  viewFn(row);
                }}
                className="p-1.5 hover:bg-[hsl(var(--muted))] rounded-md transition-colors"
                title="View Details"
                data-testid={`store-view-btn-${row.id}`}
              >
                <Eye className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  editFn(row);
                }}
                className="p-1.5 hover:bg-[hsl(var(--muted))] rounded-md transition-colors"
                title="Edit"
                data-testid={`store-edit-btn-${row.id}`}
              >
                <Edit className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteFn(row);
                }}
                className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md transition-colors"
                title="Delete"
                data-testid={`store-delete-btn-${row.id}`}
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
    () => generateReusableColumns(createColumnConfig(onView, onEdit, onDelete)),
    [createColumnConfig, onView, onEdit, onDelete]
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
      keyExtractor={(row: Store) => row.id}
      cy_id="store-table"
      showSerialNumber={true}
      hoverable={true}
      emptyMessage="No stores found"
      emptyDescription="Create a new store or adjust your filters"
      onRowClick={onView}
    />
  );
}

export default StoreTable;