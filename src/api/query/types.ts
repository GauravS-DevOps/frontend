// src/api/query/types.ts

export type ID = undefined | null | number | string;

// Pagination State
export type PaginationState = {
  page: number;
  items_per_page: 10 | 30 | 50 | 100 | number;
  links?: Array<{
    label: string;
    active: boolean;
    url: string | null;
    page: number | null;
  }>;
  total?: number;
  from?: string;
  to?: string;
  total_records?: number;
  total_pages?:number
  last_page?: string;
};

// Sort State
export type SortState = {
  sort?: string;
  order?: 'asc' | 'desc';
};

// Filter State - Generic filter object
export type FilterState = {
  filter?: Record<string, any>;
};

// Foreign Key State
export type FKeyState = {
  _fkey?: string | number;
};

// Level State
export type LevelState = {
  _level?: string | number;
};

// Name State
export type NameState = {
  name?: string;
};

// Other arbitrary state
export type OtherState = {
  other?: Record<string, any>;
};

// F State - For colon-separated key:value pairs (field filters)
export type FState = {
  f?: Record<string, any>;
};

// Q State - For colon-separated key:value pairs (query params)
export type QState = {
  q?: Record<string, any>;
};

// Search State
export type SearchState = {
  search?: string;
};

// Date Range State
export type DateRangeState = {
  start_date?: string;
  end_date?: string;
};

// Status State
export type StatusState = {
  status?: string | number | boolean;
};

// Combined Query State
export type QueryState = PaginationState &
  SortState &
  FilterState &
  NameState &
  FKeyState &
  LevelState &
  SearchState &
  OtherState &
  FState &
  QState &
  DateRangeState &
  StatusState;

// API Response wrapper
export type QueryResponse<T> = {
  data?: T;
  payload?: {
    message?: string;
    errors?: Record<string, Array<string>>;
    pagination?: PaginationState;
  };
};

// Query Request Context for React
export type QueryRequestContextProps = {
  state: QueryState;
  updateState: (updates: Partial<QueryState>) => void;
  resetState: () => void;
};

// Query Response Context for React
export type QueryResponseContextProps<T> = {
  response?: QueryResponse<Array<T>> | undefined;
  refetch: () => void;
  isLoading: boolean;
  query: string;
  error?: any | undefined;
  isError?: boolean | undefined;
  isRefetchError?: boolean | undefined;
  status?: 'idle' | 'loading' | 'success' | 'error';
};

// Initial states
export const initialPaginationState: PaginationState = {
  page: 1,
  items_per_page: 30,
};

export const initialQueryState: QueryState = {
  ...initialPaginationState,
};

export const initialQueryRequest: QueryRequestContextProps = {
  state: initialQueryState,
  updateState: () => {},
  resetState: () => {},
};

// Query Builder Options
export interface QueryBuilderOptions {
  // Include empty values in the query string
  includeEmpty?: boolean;
  // Custom separator for f and q params (default: ";")
  paramSeparator?: string;
  // Custom key-value separator for f and q params (default: ":")
  keyValueSeparator?: string;
  // Encode URI components
  encode?: boolean;
  // Array format: 'brackets' | 'indices' | 'repeat' | 'comma'
  arrayFormat?: 'brackets' | 'indices' | 'repeat' | 'comma';
  // Skip null values
  skipNulls?: boolean;
  // Custom field mapping
  fieldMapping?: Record<string, string>;
}

// Table Query State - Extended for data tables
export interface TableQueryState extends QueryState {
  // Selection
  selected?: ID[];
  selectAll?: boolean;
  // Expansion
  expanded?: ID[];
  expandAll?: boolean;
  // Column visibility
  hiddenColumns?: string[];
  // Column order
  columnOrder?: string[];
  // Row density
  density?: 'compact' | 'normal' | 'comfortable';
}

// Filter Operator Types
export type FilterOperator =
  | 'eq' // equals
  | 'neq' // not equals
  | 'gt' // greater than
  | 'gte' // greater than or equals
  | 'lt' // less than
  | 'lte' // less than or equals
  | 'like' // contains
  | 'nlike' // not contains
  | 'in' // in array
  | 'nin' // not in array
  | 'between' // between two values
  | 'null' // is null
  | 'nnull'; // is not null

// Advanced Filter Item
export interface AdvancedFilter {
  field: string;
  operator: FilterOperator;
  value: any;
  logic?: 'and' | 'or';
}

// Advanced Query State with operators
export interface AdvancedQueryState extends QueryState {
  filters?: AdvancedFilter[];
}
