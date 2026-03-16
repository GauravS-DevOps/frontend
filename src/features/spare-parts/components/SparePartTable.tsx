// features/spare-parts/components/SparePartTable.tsx

import { useMemo, useCallback } from 'react';
import { Eye, Edit, Trash2, Package, AlertTriangle } from 'lucide-react';
import { SparePart } from '@/types/spare-parts.types';
import { PaginationData, SortConfig, ColumnConfig } from '@/types/table.types';
import { generateReusableColumns, CustomTableDefault } from '@/components/ui/custom/custom-table';
import {
  getCategoryLabel,
  getUnitLabel,
  getCategoryColor,
  getStockStatus,
  formatCurrency,
} from '../spare-parts.utils';

interface SparePartTableProps {
  spareParts: SparePart[];
  pagination: PaginationData;
  onPageChange: (page: number, items_per_page: number) => void;
  sortConfig: SortConfig | null;
  onSortChange: (sortConfig: SortConfig | null) => void;
  loading?: boolean;
  onView: (part: SparePart) => void;
  onEdit: (part: SparePart) => void;
  onDelete: (part: SparePart) => void;
}

const columnHeaders: Record<string, string> = {
  part_code: 'Part',
  category: 'Category',
  unit: 'Unit',
  unit_price: 'Unit Price',
  stock_status: 'Stock Status',
  supplier_name: 'Supplier',
};

export function SparePartTable({
  spareParts,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: SparePartTableProps) {
  const createColumnConfig = useCallback(
    (
      viewFn: (part: SparePart) => void,
      editFn: (part: SparePart) => void,
      deleteFn: (part: SparePart) => void
    ): ColumnConfig<SparePart> => ({
      headers: columnHeaders,
      customRenders: {
        part_code: (_value: unknown, row: SparePart) => (
          <div data-testid={`spare-part-name-${row.id}`}>
            <p 
              className="font-medium text-foreground truncate max-w-[200px]" 
              title={row.part_name}
              data-testid={`spare-part-title-${row.id}`}
            >
              {row.part_name}
            </p>
            <p 
              className="text-sm text-muted-foreground"
              data-testid={`spare-part-code-${row.id}`}
            >
              {row.part_code}
            </p>
          </div>
        ),
        category: (_value: unknown, row: SparePart) => (
          <span 
            className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getCategoryColor(row.category)}`}
            data-testid={`spare-part-category-${row.id}`}
          >
            {getCategoryLabel(row.category)}
          </span>
        ),
        unit: (_value: unknown, row: SparePart) => (
          <span 
            className="text-sm text-foreground"
            data-testid={`spare-part-unit-${row.id}`}
          >
            {getUnitLabel(row.unit)}
          </span>
        ),
        unit_price: (_value: unknown, row: SparePart) => (
          <span 
            className="font-medium text-foreground"
            data-testid={`spare-part-price-${row.id}`}
          >
            {formatCurrency(row.unit_price)}
          </span>
        ),
        stock_status: (_value: unknown, row: SparePart) => {
          const status = getStockStatus(row.current_stock || 0, row.min_stock_level);
          return (
            <div 
              className="space-y-1"
              data-testid={`spare-part-stock-${row.id}`}
            >
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${status.color}`}>
                {status.icon === 'alert-triangle' ? (
                  <AlertTriangle className="h-3 w-3" />
                ) : (
                  <Package className="h-3 w-3" />
                )}
                {status.label}
              </span>
              <p className="text-xs text-muted-foreground">
                {row.current_stock || 0} / {row.min_stock_level} min
              </p>
            </div>
          );
        },
        supplier_name: (_value: unknown, row: SparePart) => (
          <div className="truncate max-w-[150px]">
            <span 
              className="text-sm text-foreground" 
              title={row.supplier_name}
              data-testid={`spare-part-supplier-${row.id}`}
            >
              {row.supplier_name || '—'}
            </span>
          </div>
        ),
      },
      sortable: {
        part_code: true,
        category: true,
        unit_price: true,
        supplier_name: true,
      },
      widths: {
        part_code: '220px',
        category: '120px',
        unit: '100px',
        unit_price: '120px',
        stock_status: '140px',
        supplier_name: '150px',
      },
      exclude: [
        'id', 'part_name', 'min_stock_level', 'current_stock', 'description',
        'is_active', 'created_at', 'updated_at', 'warehouse_id', 'warehouse_name',
        'last_restocked_at', 'supplier_contact',
      ],
      order: ['part_code', 'category', 'unit', 'unit_price', 'stock_status', 'supplier_name'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: SparePart) => (
            <div 
              className="flex items-center gap-1"
              data-testid={`spare-part-actions-${row.id}`}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  viewFn(row);
                }}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="View Details"
                data-testid={`spare-part-view-btn-${row.id}`}
              >
                <Eye className="h-4 w-4 text-muted-foreground" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  editFn(row);
                }}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="Edit"
                data-testid={`spare-part-edit-btn-${row.id}`}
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
                data-testid={`spare-part-delete-btn-${row.id}`}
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

  const columns = useMemo(
    () => generateReusableColumns(createColumnConfig(onView, onEdit, onDelete)),
    [createColumnConfig, onView, onEdit, onDelete]
  );

  return (
    <CustomTableDefault
      data={spareParts}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row: SparePart) => row.id}
      cy_id="spare-part-table"
      showSerialNumber={true}
      hoverable={true}
      emptyMessage="No spare parts found"
      emptyDescription="Create a new spare part or adjust your filters"
    />
  );
}

export default SparePartTable;