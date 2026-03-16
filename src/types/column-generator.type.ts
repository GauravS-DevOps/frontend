import React from 'react';

/**
 * A generic definition for a table column.
 * - `T` represents the data type for a single row (e.g., Generator, User, Product).
 */
export interface ColumnDefinition<T> {
  /** A unique key for the column. Can be a key of T or a custom string like 'actions'. */
  key: keyof T | string;
  /** The text to display in the table header. */
  header: string;
  /** An optional custom render function for the cell's content. */
  render?: (value: any, row: T) => React.ReactNode;
  /** Whether this column is sortable */
  sortable?: boolean;
  /** Optional width for the column */
  width?: string;
  /** Optional CSS class for the column */
  className?: string;
  /** Whether the column is hidden */
  hidden?: boolean;
  /** Column alignment */
  align?: 'left' | 'center' | 'right';
}

/**
 * The configuration object for our reusable column generator function.
 */
export interface ColumnConfig<T> {
  /** 
   * Maps data keys to their desired header titles.
   * You only need to include the keys you want to display as columns.
   */
  headers: Partial<{ [K in keyof T]: string }>;

  /** 
   * An optional object mapping data keys to custom render functions.
   * Use this for special formatting, badges, buttons, etc.
   */
  customRenders?: Partial<{ [K in keyof T]: (value: any, row: T) => React.ReactNode }>;

  /** 
   * An optional object mapping data keys to sortable configuration.
   * Set to true to enable sorting for that column.
   */
  sortable?: Partial<{ [K in keyof T]: boolean }>;

  /** 
   * An optional object mapping data keys to column widths.
   */
  widths?: Partial<{ [K in keyof T]: string }>;

  /** 
   * An optional object mapping data keys to column alignment.
   */
  alignments?: Partial<{ [K in keyof T]: 'left' | 'center' | 'right' }>;

  /** 
   * An optional object mapping data keys to CSS classes.
   */
  classNames?: Partial<{ [K in keyof T]: string }>;

  /** An optional array of columns to add to the beginning of the table (e.g., a checkbox column). */
  prepend?: ColumnDefinition<T>[];

  /** An optional array of columns to add to the end of the table (e.g., an actions column). */
  append?: ColumnDefinition<T>[];

  /** An optional array of data keys to explicitly exclude from the generated columns. */
  exclude?: (keyof T)[];

  /** An optional array to define column order */
  order?: (keyof T)[];
}

/**
 * Badge configuration for status columns
 */
export interface BadgeConfig {
  [key: string]: {
    className: string;
    label?: string;
  };
}

/**
 * Action button configuration
 */
export interface ActionConfig<T> {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (row: T) => void;
  className?: string;
  show?: (row: T) => boolean;
  disabled?: (row: T) => boolean;
}
