import React from 'react';
import { CustomTable } from './custom-table';
import { TableColumn, PaginationData, SortConfig, TableError } from '../../../types/table.types';
import { AlertCircle, RefreshCw, Database } from 'lucide-react';
import { Button } from '../button';
import { motion } from 'framer-motion';

interface ReportTableProps<T> {
  /** Table data */
  data: {
    data: T[];
    pagination?: PaginationData;
  } | null | undefined;
  /** Column definitions */
  columns: TableColumn<T>[];
  /** Loading state */
  isLoading: boolean;
  /** Pagination change handler */
  onPaginationChange: (page: number, items_per_page: number) => void;
  /** Cypress test ID */
  cy_id: string;
  /** Expandable row content */
  expandableContent?: (row: T) => React.ReactNode;
  /** Key extractor function */
  keyExtractor?: (row: T) => string | number;
  /** Enable row selection */
  isRowSelectionEnabled?: boolean;
  /** Selection change handler */
  onSelectionChange?: (selectedIds: (string | number)[], selectedRows: T[]) => void;
  /** Sort configuration */
  sortConfig?: SortConfig | null;
  /** Sort change handler */
  onSortChange?: (sortConfig: SortConfig | null) => void;
  /** Error state */
  error?: TableError | Error | null;
  /** Retry handler */
  onRetry?: () => void;
  /** Empty state message */
  emptyMessage?: string;
  /** Empty state description */
  emptyDescription?: string;
  /** Custom empty state component */
  emptyComponent?: React.ReactNode;
  /** Row click handler */
  onRowClick?: (row: T) => void;
  /** Show serial numbers */
  showSerialNumber?: boolean;
  /** Table title */
  title?: string;
  /** Table description */
  description?: string;
  /** Actions slot (top right) */
  actions?: React.ReactNode;
  /** Filters slot (below title) */
  filters?: React.ReactNode;
}

/**
 * ReportTable - A wrapper around CustomTable with additional features
 * for displaying report/list data with error handling and empty states
 */
export function ReportTable<T>({
  data,
  columns,
  isLoading,
  onPaginationChange,
  cy_id,
  expandableContent,
  keyExtractor,
  isRowSelectionEnabled = false,
  onSelectionChange,
  sortConfig,
  onSortChange,
  error,
  onRetry,
  emptyMessage = 'No data found',
  emptyDescription = 'Try adjusting your filters or search criteria',
  emptyComponent,
  onRowClick,
  showSerialNumber = true,
  title,
  description,
  actions,
  filters,
}: ReportTableProps<T>) {
  const defaultKeyExtractor = (row: T) => (row as any).id || (row as any)._id;

  // Normalize error to TableError format
  const normalizedError: TableError | null = error
    ? {
        type: (error as TableError).type || 'unknown',
        message: error.message || 'An error occurred while loading data',
        retryable: (error as TableError).retryable !== false,
      }
    : null;

  // Custom empty component with better styling
  const defaultEmptyComponent = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12"
    >
      <Database className="h-16 w-16 text-gray-300 dark:text-gray-600 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">
        {emptyMessage}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm text-center max-w-md">
        {emptyDescription}
      </p>
    </motion.div>
  );

  // Error component
  if (normalizedError && !isLoading) {
    return (
      <div className="space-y-4" data-cy-id={`${cy_id}-container`}>
        {/* Header */}
        {(title || actions) && (
          <div className="flex items-center justify-between">
            <div>
              {title && (
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {description}
                </p>
              )}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
        )}

        {/* Error State */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-12 px-4 bg-white dark:bg-gray-900 rounded-lg border border-red-200 dark:border-red-800"
          data-cy-id={`${cy_id}-error`}
        >
          <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {normalizedError.type === 'network'
              ? 'Connection Error'
              : normalizedError.type === 'permission'
              ? 'Access Denied'
              : 'Error Loading Data'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4 text-center max-w-md">
            {normalizedError.message}
          </p>
          {normalizedError.retryable && onRetry && (
            <Button onClick={onRetry} variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-cy-id={`${cy_id}-container`}>
      {/* Header */}
      {(title || actions) && (
        <div className="flex items-center justify-between">
          <div>
            {title && (
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {description}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}

      {/* Filters */}
      {filters && <div className="flex flex-wrap gap-3">{filters}</div>}

      {/* Table */}
      <CustomTable
        data={data?.data || []}
        columns={columns}
        pagination={data?.pagination}
        onPageChange={onPaginationChange}
        loading={isLoading}
        keyExtractor={keyExtractor || defaultKeyExtractor}
        expandableContent={expandableContent}
        isRowSelectionEnabled={isRowSelectionEnabled}
        onSelectionChange={onSelectionChange}
        sortConfig={sortConfig}
        onSortChange={onSortChange}
        cy_id={cy_id}
        emptyMessage={emptyMessage}
        emptyDescription={emptyDescription}
        emptyComponent={emptyComponent || defaultEmptyComponent}
        onRowClick={onRowClick}
        showSerialNumber={showSerialNumber}
        onRetry={onRetry}
      />
    </div>
  );
}

export default ReportTable;
