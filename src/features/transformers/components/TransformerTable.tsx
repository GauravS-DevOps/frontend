import { ColumnConfig, CustomTableDefault, generateReusableColumns } from '@/components/ui/custom/custom-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import AssetTasksModal from '@/features/assetTasks/components/AssetTasksModal';
import { PaginationData, SortConfig } from '@/types/table.types';
import { Transformer } from '@/types/transformers.types';
import { ClipboardList, Edit, Eye, MoreHorizontal, Warehouse } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { getHealthColor } from '../transformers.utils';

interface TransformerTableProps {
  data: Transformer[];
  pagination?: PaginationData;
  onPageChange?: (page: number, itemsPerPage: number) => void;
  sortConfig?: SortConfig | null;
  onSortChange?: (sortConfig: SortConfig | null) => void;
  loading?: boolean;
  onView: (item: Transformer) => void;
  onEdit: (item: Transformer) => void;
  onDelete: (item: Transformer) => void;
  onAssignToWarehouse?: (item: Transformer) => void;
}

const columnHeaders: Record<string, string> = {
  name: 'Transformer',
  capacity: 'Capacity',
  health: 'Health',
  primaryVoltage: 'Primary V',
  secondaryVoltage: 'Secondary V',
  coolingType: 'Cooling',
  warehouseId: 'Location',
};


// Action Dropdown Component
interface ActionDropdownProps {
  transformer: Transformer;
  onView: (item: Transformer) => void;
  onEdit: (item: Transformer) => void;
  onDelete: (item: Transformer) => void;
  onAssignToWarehouse?: (item: Transformer) => void;
  onViewTasks: (item: Transformer) => void;
}

function ActionDropdown({
  transformer,
  onView,
  onEdit,
  onDelete,
  onAssignToWarehouse,
  onViewTasks,
}: ActionDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="p-2 hover:bg-muted rounded-md transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onView(transformer)}>
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(transformer)}>
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onViewTasks(transformer)}>
          <ClipboardList className="h-4 w-4 mr-2" />
          View Tasks
        </DropdownMenuItem>
        {onAssignToWarehouse && (
          <DropdownMenuItem onClick={() => onAssignToWarehouse(transformer)}>
            <Warehouse className="h-4 w-4 mr-2" />
            Assign to Warehouse
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


export const TransformerTable = ({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
  onAssignToWarehouse,
}: TransformerTableProps) => {


  // State for Tasks Modal
  const [tasksModalOpen, setTasksModalOpen] = useState(false);
  const [selectedTransformer, setSelectedTransformer] = useState<Transformer | null>(null);

  const handleViewTasks = (transformer: Transformer) => {
    setSelectedTransformer(transformer);
    setTasksModalOpen(true);
  };

  const handleCloseTasksModal = () => {
    setTasksModalOpen(false);
    setSelectedTransformer(null);
  };

  const createColumnConfig: any = useCallback(
    (
      viewFn: (item: Transformer) => void,
      editFn: (item: Transformer) => void,
      deleteFn: (item: Transformer) => void,
      assignFn?: (item: Transformer) => void,
      viewTasksFn?: (item: Transformer) => void
    ): ColumnConfig<Transformer> => ({
      headers: columnHeaders,
      customRenders: {
        name: (_value: unknown, row: Transformer) => (
          <div data-testid={`transformer-name-${row.id}`}>
            <p className="font-medium text-foreground">{row.name || '-'}</p>
            <p className="text-xs text-muted-foreground">{row.systemCode}</p>
            {row.serialNumber && (
              <p className="text-xs text-muted-foreground">SN: {row.serialNumber}</p>
            )}
          </div>
        ),
        capacity: (_value: unknown, row: Transformer) => (
          <div>
            <p className="text-sm text-foreground">{row.capacity || '-'}</p>
            {row.ratedCapacity && row.ratedCapacity !== row.capacity && (
              <p className="text-xs text-muted-foreground">Rated: {row.ratedCapacity}</p>
            )}
          </div>
        ),
        health: (_value: unknown, row: Transformer) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getHealthColor(row.health)} bg-opacity-10`}
            data-testid={`health-${row.id}`}
          >
            {row.health !== null ? `${row.health}%` : 'N/A'}
          </span>
        ),
        primaryVoltage: (_value: unknown, row: Transformer) => (
          <span className="text-sm">{row.primaryVoltage || '-'}</span>
        ),
        secondaryVoltage: (_value: unknown, row: Transformer) => (
          <span className="text-sm">{row.secondaryVoltage || '-'}</span>
        ),
        coolingType: (_value: unknown, row: Transformer) => (
          <span className="text-sm">{row.coolingType || '-'}</span>
        ),
        warehouseId: (_value: unknown, row: Transformer) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${row.warehouseId
              ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
              : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
              }`}
            data-testid={`location-${row.id}`}
          >
            {row.warehouseId ? 'In Warehouse' : 'In Field'}
          </span>
        ),
      },
      sortable: {
        name: true,
        capacity: true,
        health: true,
        primaryVoltage: true,
      },
      widths: {
        name: '200px',
        capacity: '120px',
        health: '100px',
        primaryVoltage: '100px',
        secondaryVoltage: '110px',
        coolingType: '100px',
        warehouseId: '120px',
      },
      exclude: [
        'id', 'code', 'systemCode', 'discomId', 'feederId', 'serialNumber',
        'modelNumber', 'warrantyExpiry', 'ratedCapacity', 'frequency',
        'insulationClass', 'vectorGroup', 'blockchainId', 'discom', 'feeder',
        'createdAt', 'updatedAt'
      ],
      order: ['name', 'capacity', 'health', 'primaryVoltage', 'secondaryVoltage', 'coolingType', 'warehouseId'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '150px',
          render: (_: unknown, row: Transformer) => (
            <ActionDropdown
              transformer={row}
              onView={viewFn}
              onEdit={editFn}
              onDelete={deleteFn}
              onAssignToWarehouse={assignFn}
              onViewTasks={viewTasksFn || (() => { })}
            />
          ),
        },
      ],
    }),
    []
  );

  const columns = useMemo(
    () => generateReusableColumns(createColumnConfig(onView, onEdit, onDelete, onAssignToWarehouse,handleViewTasks)),
    [createColumnConfig, onView, onEdit, onDelete, onAssignToWarehouse]
  );

  const defaultPagination: PaginationData = pagination || {
    page: 1,
    items_per_page: 10,
    total_records: data.length,
    total_pages: Math.ceil(data.length / 10),
  };

  return (
    <>

      <CustomTableDefault
        data={data}
        columns={columns as any}
        pagination={defaultPagination}
        onPageChange={onPageChange || (() => { })}
        sortConfig={sortConfig || null}
        onSortChange={onSortChange || (() => { })}
        loading={loading}
        keyExtractor={(row: Transformer) => row.id}
        cy_id="transformer-table"
        showSerialNumber={true}
        hoverable={true}
        emptyMessage="No transformers found"
        emptyDescription="Create a new transformer or adjust your filters"
      />

      {/* Tasks Modal */}
      {selectedTransformer && (
        <AssetTasksModal
          isOpen={tasksModalOpen}
          onClose={handleCloseTasksModal}
          assetId={selectedTransformer.id}
          assetName={selectedTransformer.name || 'Transformer'}
          assetCode={selectedTransformer.systemCode}
        />
      )}

    </>
  );
};