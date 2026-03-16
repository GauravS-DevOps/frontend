import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Checkbox } from '../../checkbox';
import { ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import { TableColumn, PaginationData, SortConfig, TableError } from '../../../../types/table.types';
import { TablePagination } from './TablePagination';
import { TableSkeleton } from './TableSkeleton';
import { Button } from '../../button';

interface CustomTableProps<T> {
  /** Table data array */
  data: T[];
  /** Column definitions */
  columns: TableColumn<T>[];
  /** Pagination data from API */
  pagination?: PaginationData;
  /** Callback when page changes */
  onPageChange?: (page: number, items_per_page: number) => void;
  /** Enable row selection */
  isRowSelectionEnabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Function to extract unique key from row */
  keyExtractor: (row: T) => string | number;
  /** Expandable row content */
  expandableContent?: (row: T) => React.ReactNode;
  /** Callback when selection changes */
  onSelectionChange?: (selectedIds: (string | number)[], selectedRows: T[]) => void;
  /** Current sort configuration */
  sortConfig?: SortConfig | null;
  /** Callback when sort changes */
  onSortChange?: (sortConfig: SortConfig | null) => void;
  /** Cypress test ID prefix */
  cy_id: string;
  /** Error state */
  error?: TableError | null;
  /** Retry callback for error state */
  onRetry?: () => void;
  /** Empty state message */
  emptyMessage?: string;
  /** Empty state description */
  emptyDescription?: string;
  /** Custom empty state component */
  emptyComponent?: React.ReactNode;
  /** Show serial number column */
  showSerialNumber?: boolean;
  /** Sticky header */
  stickyHeader?: boolean;
  /** Row click handler */
  onRowClick?: (row: T) => void;
  /** Row class name function */
  rowClassName?: (row: T, index: number) => string;
  /** Striped rows */
  striped?: boolean;
  /** Hover effect */
  hoverable?: boolean;
  /** Compact mode */
  compact?: boolean;
  /** Bordered style */
  bordered?: boolean;
}

export function CustomTable<T>({
  data,
  columns,
  pagination,
  onPageChange,
  isRowSelectionEnabled = false,
  loading = false,
  keyExtractor,
  expandableContent,
  onSelectionChange,
  sortConfig,
  onSortChange,
  cy_id,
  error,
  onRetry,
  emptyMessage = 'No data available',
  emptyDescription,
  emptyComponent,
  showSerialNumber = true,
  stickyHeader = false,
  onRowClick,
  rowClassName,
  striped = false,
  hoverable = true,
  compact = false,
  bordered = false,
}: CustomTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(new Set());
  const [expandedRows, setExpandedRows] = useState<Set<string | number>>(new Set());

  // Visible columns (filter out hidden)
  const visibleColumns = useMemo(
    () => columns.filter((col) => !col.hidden),
    [columns]
  );

  // Selection handlers
  const handleSelectAll = useCallback(
    (checked: boolean) => {
      if (checked) {
        const allIds = new Set(data.map(keyExtractor));
        setSelectedRows(allIds);
        onSelectionChange?.(Array.from(allIds), data);
      } else {
        setSelectedRows(new Set());
        onSelectionChange?.([], []);
      }
    },
    [data, keyExtractor, onSelectionChange]
  );

  const handleSelectRow = useCallback(
    (id: string | number, row: T, checked: boolean) => {
      const newSelected = new Set(selectedRows);
      if (checked) {
        newSelected.add(id);
      } else {
        newSelected.delete(id);
      }
      setSelectedRows(newSelected);

      const selectedRowsData = data.filter((r) => newSelected.has(keyExtractor(r)));
      onSelectionChange?.(Array.from(newSelected), selectedRowsData);
    },
    [selectedRows, data, keyExtractor, onSelectionChange]
  );

  const toggleExpand = useCallback((id: string | number) => {
    setExpandedRows((prev) => {
      const newExpanded = new Set(prev);
      if (newExpanded.has(id)) {
        newExpanded.delete(id);
      } else {
        newExpanded.add(id);
      }
      return newExpanded;
    });
  }, []);

  // Sort handler
  const handleSort = useCallback(
    (columnKey: keyof T | string) => {
      if (!onSortChange) return;

      const currentSortKey = String(sortConfig?.sort || '');
      const newSortKey = String(columnKey);

      if (sortConfig && currentSortKey === newSortKey) {
        if (sortConfig.order === 'asc') {
          onSortChange({ sort: newSortKey, order: 'desc' });
        } else {
          onSortChange(null); // Reset to default
        }
      } else {
        onSortChange({ sort: newSortKey, order: 'asc' });
      }
    },
    [sortConfig, onSortChange]
  );

  const getSortIcon = useCallback(
    (columnKey: keyof T | string) => {
      const currentSortKey = String(sortConfig?.sort || '');
      const checkKey = String(columnKey);
      const isActive = sortConfig && currentSortKey === checkKey;

      if (!isActive) {
        return <ArrowUpDown className="h-4 w-4 ml-1 opacity-40" />;
      }

      return sortConfig.order === 'asc' ? (
        <ArrowUp className="h-4 w-4 ml-1 text-primary" />
      ) : (
        <ArrowDown className="h-4 w-4 ml-1 text-primary" />
      );
    },
    [sortConfig]
  );

  const isAllSelected = data.length > 0 && selectedRows.size === data.length;
  const isSomeSelected = selectedRows.size > 0 && !isAllSelected;

  const getSerialNumber = useCallback(
    (index: number) => {
      if (pagination) {
        return (pagination.page - 1) * pagination.items_per_page + index + 1;
      }
      return index + 1;
    },
    [pagination]
  );

  const totalColumns =
    visibleColumns.length +
    (isRowSelectionEnabled ? 1 : 0) +
    (expandableContent ? 1 : 0) +
    (showSerialNumber ? 1 : 0);

  // Loading state
  if (loading) {
    return (
      <TableSkeleton
        rows={pagination?.items_per_page || 10}
        columns={visibleColumns.length}
        data-cy-id={`${cy_id}-skeleton`}
      />
    );
  }

  // Error state
  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12 px-4 bg-white dark:bg-gray-900 rounded-lg border border-red-200 dark:border-red-800"
        data-cy-id={`${cy_id}-error`}
      >
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {error.type === 'network' ? 'Network Error' : 'Error Loading Data'}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-center max-w-md">
          {error.message}
        </p>
        {error.retryable !== false && onRetry && (
          <Button onClick={onRetry} variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
      </div>
    );
  }

  const cellPadding = compact ? 'px-2 py-1.5' : 'px-3 py-2';
  const headerPadding = compact ? 'px-2 py-2' : 'px-3 py-3';

  return (
    <div className="w-full space-y-4" data-cy-id={`${cy_id}-table`}>
      <div
        className={cn(
          'rounded-lg bg-white dark:bg-gray-900 overflow-hidden shadow-sm',
          bordered ? 'border border-gray-200 dark:border-gray-700' : ''
        )}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead
              className={cn(
                'bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700',
                stickyHeader && 'sticky top-0 z-10'
              )}
            >
              <tr data-cy-id={`${cy_id}-header-row`}>
                {isRowSelectionEnabled && (
                  <th className={cn(headerPadding, 'text-left w-10')}>
                    <Checkbox
                      checked={isAllSelected}
                      onCheckedChange={handleSelectAll}
                      aria-label="Select all"
                      className={cn(isSomeSelected && 'data-[state=checked]:bg-gray-400')}
                      data-cy-id={`${cy_id}-select-all`}
                    />
                  </th>
                )}
                {expandableContent && <th className={cn(headerPadding, 'w-10')} />}
                {showSerialNumber && (
                  <th
                    className={cn(
                      headerPadding,
                      'text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider w-16'
                    )}
                    data-cy-id={`${cy_id}-header-sr`}
                  >
                    Sr.
                  </th>
                )}
                {visibleColumns.map((column) => {
                  const isCurrentSort = sortConfig && String(sortConfig.sort) === String(column.key);

                  return (
                    <th
                      key={String(column.key)}
                      className={cn(
                        headerPadding,
                        'text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider',
                        column.align === 'center' && 'text-center',
                        column.align === 'right' && 'text-right',
                        column.align !== 'center' && column.align !== 'right' && 'text-left',
                        column.sortable && 'cursor-pointer select-none hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
                        isCurrentSort && 'bg-gray-100 dark:bg-gray-700',
                        column.className
                      )}
                      style={{ width: column.width }}
                      onClick={() => column.sortable && handleSort(column.key)}
                      data-cy-id={`${cy_id}-header-${String(column.key)}`}
                    >
                      <div className="flex items-center gap-1">
                        <span>{column.header}</span>
                        {column.sortable && getSortIcon(column.key)}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700" data-cy-id={`${cy_id}-body`}>
              <AnimatePresence mode="wait">
                {data.map((row, index) => {
                  const rowId = keyExtractor(row);
                  const isSelected = selectedRows.has(rowId);
                  const isExpanded = expandedRows.has(rowId);

                  return (
                    <React.Fragment key={rowId}>
                      <motion.tr
                        layout
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className={cn(
                          'transition-colors',
                          hoverable && 'hover:bg-gray-50 dark:hover:bg-gray-800',
                          striped && index % 2 === 1 && 'bg-gray-50/50 dark:bg-gray-800/50',
                          isSelected && 'bg-primary/5 hover:bg-primary/10',
                          onRowClick && 'cursor-pointer',
                          rowClassName?.(row, index)
                        )}
                        onClick={() => onRowClick?.(row)}
                        data-cy-id={`${cy_id}-row-${rowId}`}
                      >
                        {isRowSelectionEnabled && (
                          <td className={cellPadding} onClick={(e) => e.stopPropagation()}>
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={(checked) => handleSelectRow(rowId, row, checked as boolean)}
                              aria-label={`Select row ${rowId}`}
                              data-cy-id={`${cy_id}-select-${rowId}`}
                            />
                          </td>
                        )}
                        {expandableContent && (
                          <td className={cellPadding} onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => toggleExpand(rowId)}
                              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                              data-cy-id={`${cy_id}-expand-${rowId}`}
                            >
                              <motion.div
                                animate={{ rotate: isExpanded ? 90 : 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <ChevronRight className="h-4 w-4" />
                              </motion.div>
                            </button>
                          </td>
                        )}
                        {showSerialNumber && (
                          <td
                            className={cn(cellPadding, 'text-sm text-gray-500 dark:text-gray-400 font-medium')}
                            data-cy-id={`${cy_id}-sr-${rowId}`}
                          >
                            {getSerialNumber(index)}
                          </td>
                        )}
                        {visibleColumns.map((column) => (
                          <td
                            key={String(column.key)}
                            className={cn(
                              cellPadding,
                              'text-sm text-gray-700 dark:text-gray-300',
                              column.align === 'center' && 'text-center',
                              column.align === 'right' && 'text-right',
                              column.className
                            )}
                            data-cy-id={`${cy_id}-cell-${String(column.key)}-${rowId}`}
                          >
                            {column.render
                              ? column.render((row as any)[column.key], row, index)
                              : (row as any)[column.key] ?? '-'}
                          </td>
                        ))}
                      </motion.tr>
                      {expandableContent && isExpanded && (
                        <motion.tr
                          key={`${rowId}-expanded`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          data-cy-id={`${cy_id}-expanded-${rowId}`}
                        >
                          <td colSpan={totalColumns} className="px-6 py-4 bg-gray-50 dark:bg-gray-800">
                            <motion.div initial={{ y: -10 }} animate={{ y: 0 }} transition={{ duration: 0.2 }}>
                              {expandableContent(row)}
                            </motion.div>
                          </td>
                        </motion.tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>

          {/* Empty state */}
          {data.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
              data-cy-id={`${cy_id}-empty`}
            >
              {emptyComponent || (
                <>
                  <p className="text-gray-500 dark:text-gray-400 text-lg">{emptyMessage}</p>
                  {emptyDescription && (
                    <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">{emptyDescription}</p>
                  )}
                </>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {data.length > 0 && pagination && onPageChange && (
        <TablePagination cy_id={cy_id} pagination={pagination} onPageChange={onPageChange} />
      )}
    </div>
  );
}

export default CustomTable;
