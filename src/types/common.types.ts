import React from 'react';

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationData;
}

// Pagination
export interface PaginationData {
  page: number;
  items_per_page: number;
  total_records: number;
  total_pages: number;
}

// Sort Configuration
export interface SortConfig {
  sort: string;
  order: 'asc' | 'desc';
}

// Table Column Definition
export interface ColumnDef<T> {
  key: string;
  header: string;
  width?: string;
  sortable?: boolean;
  render?: (value: unknown, row: T, index: number) => React.ReactNode;
}

// Table Column Configuration
export interface ColumnConfig<T> {
  headers: Record<string, string>;
  customRenders?: Record<string, (value: unknown, row: T) => React.ReactNode>;
  sortable?: Record<string, boolean>;
  widths?: Record<string, string>;
  exclude?: string[];
  order?: string[];
  append?: Array<{
    key: string;
    header: string;
    width?: string;
    render: (value: unknown, row: T) => React.ReactNode;
  }>;
}

// API Error
export interface ApiError {
  code?: number;
  message: string;
}

// Tab Configuration
export interface TabConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}


export interface SelectOption {
  label: string;
  value: string;
}

