# Table Components Documentation

This document provides comprehensive examples and documentation for using the table components in this project.

## Table of Contents

1. [Overview](#overview)
2. [Components](#components)
3. [Column Generator](#column-generator)
4. [CustomTable Usage](#customtable-usage)
5. [ReportTable Wrapper](#reporttable-wrapper)
6. [Complete Examples](#complete-examples)
7. [Best Practices](#best-practices)

---

## Overview

The table system consists of several components designed to work together:

```
src/components/ui/custom/custom-table/
├── CustomTable.tsx      # Main table component with all features
├── TablePagination.tsx  # Pagination component
├── TableSkeleton.tsx    # Loading skeleton
├── column-generator.ts  # Column generation utility
└── index.ts            # Exports

src/components/ui/custom/
└── ReportTable.tsx      # Simplified wrapper component

src/types/
├── table.types.ts           # Table type definitions
└── column-generator.type.ts # Column generator types
```

---

## Components

### 1. CustomTable

The main table component with full features:

```typescript
interface CustomTableProps<T> {
  data: T[];                                          // Array of data objects
  columns: TableColumn<T>[];                          // Column definitions
  pagination: PaginationData | undefined;             // Pagination data
  onPageChange: (page: number, items_per_page: number) => void;
  isRowSelectionEnabled?: boolean;                    // Enable row checkboxes
  loading?: boolean;                                  // Show loading skeleton
  keyExtractor: (row: T) => string | number;         // Unique key for each row
  expandableContent?: (row: T) => React.ReactNode;   // Expandable row content
  onSelectionChange?: (selectedIds: (string | number)[]) => void;
  sortConfig?: SortConfig | null;                    // Current sort state
  onSortChange?: (sortConfig: SortConfig | null) => void;
  cy_id: string;                                     // Cypress test ID prefix
}
```

### 2. ReportTable

A simplified wrapper for common use cases:

```typescript
interface ReportTableProps {
  data: {
    data: any[];
    pagination: PaginationData;
  };
  column: TableColumn<any>[];
  isLoading: boolean;
  onPaginationChange: (page: number, items_per_page: number) => void;
  cy_id: string;
  expandableContent?: (row: any) => React.ReactNode;
  keyExtractor?: (row: any) => string | number;
}
```

### 3. TablePagination

Standalone pagination component:

```typescript
interface TablePaginationProps {
  pagination: PaginationData;
  onPageChange: (page: number, items_per_page: number) => void;
  cy_id: string;
  itemsPerPageOptions?: number[];  // Default: [10, 20, 50, 100]
}
```

---

## Column Generator

The `generateReusableColumns` function creates column definitions from a configuration object.

### Types

```typescript
// Column definition for a single column
interface ColumnDefinition<T> {
  key: keyof T | string;
  header: string;
  render?: (value: any, row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

// Configuration for generating columns
interface ColumnConfig<T> {
  headers: Partial<{ [K in keyof T]: string }>;
  customRenders?: Partial<{ [K in keyof T]: (value: any, row: T) => React.ReactNode }>;
  sortable?: Partial<{ [K in keyof T]: boolean }>;
  widths?: Partial<{ [K in keyof T]: string }>;
  prepend?: ColumnDefinition<T>[];
  append?: ColumnDefinition<T>[];
  exclude?: (keyof T)[];
}
```

### Basic Usage

```typescript
import { generateReusableColumns } from '@/components/ui/custom/custom-table/column-generator';
import { ColumnConfig } from '@/types/column-generator.type';

// Define your data type
interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

// Create column configuration
const columnConfig: ColumnConfig<User> = {
  // Map data keys to header labels
  headers: {
    name: 'Full Name',
    email: 'Email Address',
    status: 'Status',
    createdAt: 'Created Date',
  },
  
  // Custom render functions for specific columns
  customRenders: {
    status: (value, row) => (
      <span className={`badge ${value === 'active' ? 'bg-green-100' : 'bg-gray-100'}`}>
        {value}
      </span>
    ),
    createdAt: (value) => new Date(value).toLocaleDateString(),
  },
  
  // Enable sorting for specific columns
  sortable: {
    name: true,
    email: true,
    createdAt: true,
  },
  
  // Set column widths
  widths: {
    name: '200px',
    email: '250px',
    status: '100px',
  },
  
  // Exclude columns from display
  exclude: ['id'],
};

// Generate columns
const columns = generateReusableColumns(columnConfig);
```

---

## CustomTable Usage

### Basic Example

```tsx
import { CustomTable } from '@/components/ui/custom/custom-table';
import { generateReusableColumns } from '@/components/ui/custom/custom-table/column-generator';

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

const ProductsTable: React.FC = () => {
  const [data, setData] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    items_per_page: 10,
    total_records: 0,
    total_pages: 0,
  });

  const columns = generateReusableColumns<Product>({
    headers: {
      name: 'Product Name',
      price: 'Price',
      stock: 'Stock',
    },
    customRenders: {
      price: (value) => `$${value.toFixed(2)}`,
      stock: (value) => (
        <span className={value < 10 ? 'text-red-600' : 'text-green-600'}>
          {value} units
        </span>
      ),
    },
  });

  const handlePageChange = (page: number, items_per_page: number) => {
    setPagination(prev => ({ ...prev, page, items_per_page }));
    // Fetch data for new page
  };

  return (
    <CustomTable
      data={data}
      columns={columns}
      pagination={pagination}
      onPageChange={handlePageChange}
      loading={isLoading}
      keyExtractor={(row) => row.id}
      cy_id="products-table"
    />
  );
};
```

### With Row Selection

```tsx
const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);

<CustomTable
  data={data}
  columns={columns}
  pagination={pagination}
  onPageChange={handlePageChange}
  isRowSelectionEnabled={true}
  onSelectionChange={setSelectedIds}
  keyExtractor={(row) => row.id}
  cy_id="products-table"
/>

{/* Display selection info */}
{selectedIds.length > 0 && (
  <div className="p-4 bg-blue-50 rounded">
    {selectedIds.length} items selected
    <Button onClick={() => handleBulkDelete(selectedIds)}>
      Delete Selected
    </Button>
  </div>
)}
```

### With Expandable Rows

```tsx
<CustomTable
  data={data}
  columns={columns}
  pagination={pagination}
  onPageChange={handlePageChange}
  keyExtractor={(row) => row.id}
  expandableContent={(row) => (
    <div className="p-4 bg-gray-50">
      <h4 className="font-semibold">Product Details</h4>
      <p>Description: {row.description}</p>
      <p>SKU: {row.sku}</p>
      <p>Category: {row.category}</p>
    </div>
  )}
  cy_id="products-table"
/>
```

### With Sorting

```tsx
const [sortConfig, setSortConfig] = useState<SortConfig | null>({
  sort: 'createdAt',
  order: 'desc',
});

const columns = generateReusableColumns<Product>({
  headers: {
    name: 'Product Name',
    price: 'Price',
    createdAt: 'Created',
  },
  sortable: {
    name: true,
    price: true,
    createdAt: true,
  },
});

<CustomTable
  data={data}
  columns={columns}
  pagination={pagination}
  onPageChange={handlePageChange}
  sortConfig={sortConfig}
  onSortChange={setSortConfig}
  keyExtractor={(row) => row.id}
  cy_id="products-table"
/>
```

---

## ReportTable Wrapper

The `ReportTable` component simplifies common table patterns:

```tsx
import ReportTable from '@/components/ui/custom/ReportTable';

const MyPage: React.FC = () => {
  const [data, setData] = useState<{ data: any[]; pagination: PaginationData } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [params, setParams] = useState({ page: 1, items_per_page: 10 });

  const columns = generateReusableColumns({
    headers: {
      name: 'Name',
      status: 'Status',
      date: 'Date',
    },
    customRenders: {
      status: (value) => <StatusBadge status={value} />,
      date: (value) => formatDate(value),
    },
    append: [
      {
        key: 'actions',
        header: 'Actions',
        render: (_, row) => <ActionMenu row={row} />,
      },
    ],
  });

  return (
    <ReportTable
      data={data || { data: [], pagination: { page: 1, items_per_page: 10, total_records: 0, total_pages: 0 } }}
      column={columns}
      isLoading={isLoading}
      cy_id="my-report"
      onPaginationChange={(page, items_per_page) => setParams({ page, items_per_page })}
    />
  );
};
```

---

## Complete Examples

### Example 1: Staff Management Table

See `src/pages/protected/StaffManagementPage.tsx` for a complete implementation including:

- Column generation with custom renders
- Status and role badges
- Avatar component
- Action dropdown menu
- Expandable row details
- Row selection with bulk actions
- Search and filtering
- Sorting
- View/Edit/Delete dialogs

### Example 2: Reports Table

See `src/pages/protected/ReportsPage.tsx` for:

- ReportTable wrapper usage
- API data fetching simulation
- Error handling with retry
- Filter controls
- Loading states
- Summary statistics

### Example 3: Column Configuration Patterns

```typescript
// Pattern 1: Status Badge
status: (value, row) => (
  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(value)}`}>
    {value}
  </span>
)

// Pattern 2: User Avatar with Name
name: (value, row) => (
  <div className="flex items-center gap-3">
    <Avatar src={row.avatar} fallback={row.initials} />
    <div>
      <p className="font-medium">{value}</p>
      <p className="text-xs text-gray-500">{row.email}</p>
    </div>
  </div>
)

// Pattern 3: Action Dropdown
append: [{
  key: 'actions',
  header: 'Actions',
  render: (_, row) => (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => onView(row)}>View</DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(row)}>Edit</DropdownMenuItem>
        <DropdownMenuItem onClick={() => onDelete(row)}>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}]

// Pattern 4: Link Column
email: (value) => (
  <a href={`mailto:${value}`} className="text-blue-600 hover:underline">
    {value}
  </a>
)

// Pattern 5: Currency Formatting
price: (value) => (
  <span className="font-mono">
    {new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)}
  </span>
)

// Pattern 6: Date Formatting
createdAt: (value) => (
  <time dateTime={value}>
    {new Date(value).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })}
  </time>
)

// Pattern 7: Progress Bar
progress: (value) => (
  <div className="w-full bg-gray-200 rounded-full h-2">
    <div
      className="bg-blue-600 h-2 rounded-full"
      style={{ width: `${value}%` }}
    />
  </div>
)

// Pattern 8: Boolean Toggle
isActive: (value, row) => (
  <Switch
    checked={value}
    onCheckedChange={(checked) => handleToggle(row.id, checked)}
  />
)
```

---

## Best Practices

### 1. Type Safety

Always define your data type and use it consistently:

```typescript
interface MyData {
  id: string;
  name: string;
  // ... other fields
}

const config: ColumnConfig<MyData> = { ... };
const columns = generateReusableColumns<MyData>(config);
```

### 2. Memoize Columns

Use `useMemo` for column generation to prevent unnecessary re-renders:

```typescript
const columns = useMemo(
  () => generateReusableColumns(createColumnConfig(onView, onEdit, onDelete)),
  [onView, onEdit, onDelete]
);
```

### 3. Handle Loading and Error States

Always show appropriate UI for loading and error states:

```tsx
{error && <ErrorMessage error={error} onRetry={refetch} />}
{isLoading && <TableSkeleton rows={10} columns={5} />}
{!error && !isLoading && data && (
  <CustomTable data={data} columns={columns} ... />
)}
```

### 4. Use Cypress Test IDs

Always provide meaningful `cy_id` for testing:

```tsx
<CustomTable cy_id="staff-management" ... />
// Generates: data-cy-id="staff-management-table"
//            data-cy-id="staff-management-table-header-row"
//            data-cy-id="staff-management-table-row-{id}"
//            data-cy-id="staff-management-pagination-page-button-1"
```

### 5. Optimize Large Datasets

For large datasets, implement server-side pagination:

```typescript
const fetchData = async (page: number, itemsPerPage: number) => {
  const response = await api.get('/data', {
    params: { page, items_per_page: itemsPerPage }
  });
  return response.data;
};
```

### 6. Consistent Column Widths

Define column widths to prevent layout shifts:

```typescript
widths: {
  name: '200px',
  email: '250px',
  status: '100px',
  actions: '80px',
}
```

---

## API Reference

### PaginationData

```typescript
interface PaginationData {
  page: number;
  items_per_page: number;
  total_records: number;
  total_pages: number;
}
```

### SortConfig

```typescript
interface SortConfig {
  sort: string;
  order: 'asc' | 'desc';
}
```

### TableColumn

```typescript
interface TableColumn<T> {
  key: keyof T | string;
  header: string;
  render?: (value: any, row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}
```
