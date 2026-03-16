import React from 'react';

/**
 * Table Column interface
 */
export interface TableColumn<T> {
  /** Unique key for the column */
  key: keyof T | string;
  /** Header text */
  header: string;
  /** Custom render function */
  render?: (value: any, row: T, index: number) => React.ReactNode;
  /** Whether the column is sortable */
  sortable?: boolean;
  /** Column width */
  width?: string;
  /** Column alignment */
  align?: 'left' | 'center' | 'right';
  /** CSS class for the column */
  className?: string;
  /** Whether the column is hidden */
  hidden?: boolean;
}

/**
 * Pagination data from API
 */
export interface PaginationData {
  page: number;
  items_per_page: number;
  total_records?: number;
  total_pages?: number;
  from?: number;
  to?: number;
  has_next?: boolean;
  has_prev?: boolean;
}

/**
 * Sort configuration
 */
export interface SortConfig {
  sort: string;
  order: 'asc' | 'desc';
}

/**
 * Table state for managing pagination, sorting, and filtering
 */
export interface TableState {
  page: number;
  items_per_page: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  filters?: Record<string, unknown>;
}

/**
 * Table response from API
 */
export interface TableResponse<T> {
  data: T[];
  pagination: PaginationData;
}

/**
 * Selection state
 */
export interface SelectionState<T> {
  selectedIds: Set<string | number>;
  selectedRows: T[];
  isAllSelected: boolean;
  isSomeSelected: boolean;
}

/**
 * Table error types
 */
export type TableErrorType = 
  | 'network'
  | 'server'
  | 'validation'
  | 'permission'
  | 'not_found'
  | 'unknown';

/**
 * Table error interface
 */
export interface TableError {
  type: TableErrorType;
  message: string;
  code?: number;
  details?: Record<string, unknown>;
  retryable?: boolean;
}

/**
 * Row action configuration
 */
export interface RowAction<T> {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (row: T) => void;
  className?: string;
  variant?: 'default' | 'destructive' | 'outline' | 'ghost';
  show?: (row: T) => boolean;
  disabled?: (row: T) => boolean;
  loading?: (row: T) => boolean;
}

/**
 * Bulk action configuration
 */
export interface BulkAction<T> {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (selectedRows: T[]) => void;
  className?: string;
  variant?: 'default' | 'destructive' | 'outline';
  disabled?: boolean;
  requiresConfirmation?: boolean;
  confirmationMessage?: string;
}

/**
 * Filter option
 */
export interface FilterOption {
  label: string;
  value: string | number | boolean;
}

/**
 * Filter configuration
 */
export interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'multi-select' | 'date' | 'date-range' | 'text' | 'number';
  options?: FilterOption[];
  placeholder?: string;
  defaultValue?: unknown;
}

/**
 * Empty state configuration
 */
export interface EmptyStateConfig {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * Loading state configuration
 */
export interface LoadingStateConfig {
  rows?: number;
  columns?: number;
  showPagination?: boolean;
}
