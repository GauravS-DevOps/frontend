import { useCallback, useMemo } from 'react';
import { Eye, Edit, Trash2 } from 'lucide-react';
import {
  Discom,
  Zone,
  Circle,
  Division,
  SubDivision,
  Feeder,
  Transformer,
} from '@/types/hierarchy.types';
import { PaginationData, SortConfig } from '@/types/table.types';
import { CustomTableDefault, generateReusableColumns } from '@/components/ui/custom/custom-table';
import { ColumnConfig } from '@/types/column-generator.type';

// Helper functions
const getStatusColor = (isActive: boolean): string => {
  return isActive
    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
};

const getHealthColor = (health: number | null): string => {
  if (health === null) return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
  if (health >= 80) return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
  if (health >= 50) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
  return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
};

// Format date utility (kept for future use)
// const formatDate = (date: Date | null): string => {
//   if (!date) return '-';
//   return new Date(date).toLocaleDateString('en-US', {
//     year: 'numeric',
//     month: 'short',
//     day: 'numeric',
//   });
// };

// Generic action buttons component
const ActionButtons = <T extends { id: string }>({
  row,
  onView,
  onEdit,
  onDelete,
}: {
  row: T;
  onView: (item: T) => void;
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
}) => (
  <div className="flex items-center gap-1">
    <button
      onClick={(e) => {
        e.stopPropagation();
        onView(row);
      }}
      className="p-1.5 hover:bg-[hsl(var(--muted))] rounded-md transition-colors"
      title="View Details"
    >
      <Eye className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
    </button>
    <button
      onClick={(e) => {
        e.stopPropagation();
        onEdit(row);
      }}
      className="p-1.5 hover:bg-[hsl(var(--muted))] rounded-md transition-colors"
      title="Edit"
    >
      <Edit className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
    </button>
    <button
      onClick={(e) => {
        e.stopPropagation();
        onDelete(row);
      }}
      className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md transition-colors"
      title="Delete"
    >
      <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
    </button>
  </div>
);

// Base Props Interface
interface BaseTableProps<T> {
  data: T[];
  pagination?: PaginationData;
  onPageChange?: (page: number, items_per_page: number) => void;
  sortConfig?: SortConfig | null;
  onSortChange?: (sortConfig: SortConfig | null) => void;
  loading?: boolean;
  onView: (item: T) => void;
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
}

// ============================================
// DISCOM TABLE
// ============================================
export function DiscomTable({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: BaseTableProps<Discom>) {
  const createColumnConfig = useCallback(
    (): ColumnConfig<Discom> => ({
      headers: {
        name: 'Name',
        code: 'Code',
        systemCode: 'System Code',
        address: 'Address',
        isActive: 'Status',
      },
      customRenders: {
        name: (_value: unknown, row: Discom) => (
          <span className="font-medium text-[hsl(var(--foreground))]">{row.name}</span>
        ),
        code: (_value: unknown, row: Discom) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code || '-'}
          </span>
        ),
        systemCode: (_value: unknown, row: Discom) => (
          <span className="font-mono text-sm">{row.systemCode}</span>
        ),
        address: (_value: unknown, row: Discom) => (
          <span className="text-sm truncate max-w-[200px] block">{row.address || '-'}</span>
        ),
        isActive: (_value: unknown, row: Discom) => (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.isActive)}`}>
            {row.isActive ? 'Active' : 'Inactive'}
          </span>
        ),
      },
      sortable: { name: true, code: true, systemCode: true, isActive: true },
      widths: { name: '180px', code: '100px', systemCode: '130px', address: '220px', isActive: '100px' },
      exclude: ['id', 'createdAt', 'updatedAt'],
      order: ['name', 'code', 'systemCode', 'address', 'isActive'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: Discom) => (
            <ActionButtons row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete]
  );

  const columns = useMemo(() => generateReusableColumns(createColumnConfig() as any), [createColumnConfig]);

  return (
    <CustomTableDefault
      data={data}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row:any) => row.id}
      cy_id="discom-table"
      showSerialNumber={true}
      emptyMessage="No discoms found"
      emptyDescription="Create a new discom to get started"
    />
  );
}

// ============================================
// ZONE TABLE
// ============================================
export function ZoneTable({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: BaseTableProps<Zone>) {
  const createColumnConfig = useCallback(
    (): ColumnConfig<Zone> => ({
      headers: {
        name: 'Name',
        code: 'Code',
        systemCode: 'System Code',
        discomId: 'Discom',
      },
      customRenders: {
        name: (_value: unknown, row: Zone) => (
          <span className="font-medium text-[hsl(var(--foreground))]">{row.name || '-'}</span>
        ),
        code: (_value: unknown, row: Zone) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code || '-'}
          </span>
        ),
        systemCode: (_value: unknown, row: Zone) => (
          <span className="font-mono text-sm">{row.systemCode}</span>
        ),
        discomId: (_value: unknown, row: Zone) => (
          <span className="text-sm">{row.discom?.name || row.discomId}</span>
        ),
      },
      sortable: { name: true, code: true, systemCode: true },
      widths: { name: '180px', code: '100px', systemCode: '130px', discomId: '150px' },
      exclude: ['id', 'createdAt', 'updatedAt', 'discom'],
      order: ['name', 'code', 'systemCode', 'discomId'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: Zone) => (
            <ActionButtons row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete]
  );

  const columns = useMemo(() => generateReusableColumns(createColumnConfig() as any), [createColumnConfig]);

  return (
    <CustomTableDefault
      data={data}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row:any) => row.id}
      cy_id="zone-table"
      showSerialNumber={true}
      emptyMessage="No zones found"
      emptyDescription="Create a new zone to get started"
    />
  );
}

// ============================================
// CIRCLE TABLE
// ============================================
export function CircleTable({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: BaseTableProps<Circle>) {
  const createColumnConfig = useCallback(
    (): ColumnConfig<Circle> => ({
      headers: {
        name: 'Name',
        code: 'Code',
        systemCode: 'System Code',
        zoneId: 'Zone',
      },
      customRenders: {
        name: (_value: unknown, row: Circle) => (
          <span className="font-medium text-[hsl(var(--foreground))]">{row.name || '-'}</span>
        ),
        code: (_value: unknown, row: Circle) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code || '-'}
          </span>
        ),
        systemCode: (_value: unknown, row: Circle) => (
          <span className="font-mono text-sm">{row.systemCode}</span>
        ),
        zoneId: (_value: unknown, row: Circle) => (
          <span className="text-sm">{row.zone?.name || row.zoneId}</span>
        ),
      },
      sortable: { name: true, code: true, systemCode: true },
      widths: { name: '180px', code: '100px', systemCode: '130px', zoneId: '150px' },
      exclude: ['id', 'createdAt', 'updatedAt', 'discom', 'discomId', 'zone'],
      order: ['name', 'code', 'systemCode', 'zoneId'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: Circle) => (
            <ActionButtons row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete]
  );

  const columns = useMemo(() => generateReusableColumns(createColumnConfig() as any), [createColumnConfig]);

  return (
    <CustomTableDefault
      data={data}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row:any) => row.id}
      cy_id="circle-table"
      showSerialNumber={true}
      emptyMessage="No circles found"
      emptyDescription="Create a new circle to get started"
    />
  );
}

// ============================================
// DIVISION TABLE
// ============================================
export function DivisionTable({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: BaseTableProps<Division>) {
  const createColumnConfig = useCallback(
    (): ColumnConfig<Division> => ({
      headers: {
        name: 'Name',
        code: 'Code',
        systemCode: 'System Code',
        circleId: 'Circle',
      },
      customRenders: {
        name: (_value: unknown, row: Division) => (
          <span className="font-medium text-[hsl(var(--foreground))]">{row.name || '-'}</span>
        ),
        code: (_value: unknown, row: Division) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code || '-'}
          </span>
        ),
        systemCode: (_value: unknown, row: Division) => (
          <span className="font-mono text-sm">{row.systemCode}</span>
        ),
        circleId: (_value: unknown, row: Division) => (
          <span className="text-sm">{row.circle?.name || row.circleId}</span>
        ),
      },
      sortable: { name: true, code: true, systemCode: true },
      widths: { name: '180px', code: '100px', systemCode: '130px', circleId: '150px' },
      exclude: ['id', 'createdAt', 'updatedAt', 'discom', 'discomId', 'circle'],
      order: ['name', 'code', 'systemCode', 'circleId'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: Division) => (
            <ActionButtons row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete]
  );

  const columns = useMemo(() => generateReusableColumns(createColumnConfig() as any), [createColumnConfig]);

  return (
    <CustomTableDefault
      data={data}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row:any) => row.id}
      cy_id="division-table"
      showSerialNumber={true}
      emptyMessage="No divisions found"
      emptyDescription="Create a new division to get started"
    />
  );
}

// ============================================
// SUB-DIVISION TABLE
// ============================================
export function SubDivisionTable({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: BaseTableProps<SubDivision>) {
  const createColumnConfig = useCallback(
    (): ColumnConfig<SubDivision> => ({
      headers: {
        name: 'Name',
        code: 'Code',
        systemCode: 'System Code',
        divisionId: 'Division',
      },
      customRenders: {
        name: (_value: unknown, row: SubDivision) => (
          <span className="font-medium text-[hsl(var(--foreground))]">{row.name || '-'}</span>
        ),
        code: (_value: unknown, row: SubDivision) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code || '-'}
          </span>
        ),
        systemCode: (_value: unknown, row: SubDivision) => (
          <span className="font-mono text-sm">{row.systemCode}</span>
        ),
        divisionId: (_value: unknown, row: SubDivision) => (
          <span className="text-sm">{row.division?.name || row.divisionId}</span>
        ),
      },
      sortable: { name: true, code: true, systemCode: true },
      widths: { name: '180px', code: '100px', systemCode: '130px', divisionId: '150px' },
      exclude: ['id', 'createdAt', 'updatedAt', 'discom', 'discomId', 'division'],
      order: ['name', 'code', 'systemCode', 'divisionId'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: SubDivision) => (
            <ActionButtons row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete]
  );

  const columns = useMemo(() => generateReusableColumns(createColumnConfig() as any), [createColumnConfig]);

  return (
    <CustomTableDefault
      data={data}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row:any) => row.id}
      cy_id="subdivision-table"
      showSerialNumber={true}
      emptyMessage="No sub-divisions found"
      emptyDescription="Create a new sub-division to get started"
    />
  );
}

// ============================================
// FEEDER TABLE
// ============================================
export function FeederTable({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: BaseTableProps<Feeder>) {
  const createColumnConfig = useCallback(
    (): ColumnConfig<Feeder> => ({
      headers: {
        name: 'Name',
        code: 'Code',
        systemCode: 'System Code',
        voltageLevel: 'Voltage',
        subDivisionId: 'Sub-Division',
      },
      customRenders: {
        name: (_value: unknown, row: Feeder) => (
          <span className="font-medium text-[hsl(var(--foreground))]">{row.name || '-'}</span>
        ),
        code: (_value: unknown, row: Feeder) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code || '-'}
          </span>
        ),
        systemCode: (_value: unknown, row: Feeder) => (
          <span className="font-mono text-sm">{row.systemCode}</span>
        ),
        voltageLevel: (_value: unknown, row: Feeder) => (
          <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
            {row.voltageLevel || '-'}
          </span>
        ),
        subDivisionId: (_value: unknown, row: Feeder) => (
          <span className="text-sm">{row.subDivision?.name || row.subDivisionId}</span>
        ),
      },
      sortable: { name: true, code: true, systemCode: true, voltageLevel: true },
      widths: { name: '180px', code: '100px', systemCode: '130px', voltageLevel: '100px', subDivisionId: '150px' },
      exclude: ['id', 'createdAt', 'updatedAt', 'discom', 'discomId', 'subDivision'],
      order: ['name', 'code', 'systemCode', 'voltageLevel', 'subDivisionId'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: Feeder) => (
            <ActionButtons row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete]
  );

  const columns = useMemo(() => generateReusableColumns(createColumnConfig() as any), [createColumnConfig]);

  return (
    <CustomTableDefault
      data={data}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row:any) => row.id}
      cy_id="feeder-table"
      showSerialNumber={true}
      emptyMessage="No feeders found"
      emptyDescription="Create a new feeder to get started"
    />
  );
}

// ============================================
// TRANSFORMER TABLE
// ============================================
export function TransformerTable({
  data,
  pagination,
  onPageChange,
  sortConfig,
  onSortChange,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: BaseTableProps<Transformer>) {
  const createColumnConfig = useCallback(
    (): ColumnConfig<Transformer> => ({
      headers: {
        name: 'Name',
        code: 'Code',
        systemCode: 'System Code',
        capacity: 'Capacity',
        health: 'Health',
        serialNumber: 'Serial No.',
      },
      customRenders: {
        name: (_value: unknown, row: Transformer) => (
          <div>
            <p className="font-medium text-[hsl(var(--foreground))]">{row.name || '-'}</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">{row.modelNumber || '-'}</p>
          </div>
        ),
        code: (_value: unknown, row: Transformer) => (
          <span className="font-mono text-sm bg-[hsl(var(--muted))] px-2 py-1 rounded">
            {row.code || '-'}
          </span>
        ),
        systemCode: (_value: unknown, row: Transformer) => (
          <span className="font-mono text-sm">{row.systemCode}</span>
        ),
        capacity: (_value: unknown, row: Transformer) => (
          <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
            {row.capacity || '-'}
          </span>
        ),
        health: (_value: unknown, row: Transformer) => (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getHealthColor(row.health)}`}>
            {row.health !== null ? `${row.health}%` : '-'}
          </span>
        ),
        serialNumber: (_value: unknown, row: Transformer) => (
          <span className="font-mono text-xs">{row.serialNumber || '-'}</span>
        ),
      },
      sortable: { name: true, code: true, systemCode: true, capacity: true, health: true },
      widths: { name: '200px', code: '80px', systemCode: '120px', capacity: '100px', health: '80px', serialNumber: '140px' },
      exclude: [
        'id', 'createdAt', 'updatedAt', 'discom', 'discomId', 'feeder', 'feederId',
        'modelNumber', 'ratedCapacity', 'primaryVoltage', 'secondaryVoltage',
        'frequency', 'coolingType', 'insulationClass', 'vectorGroup', 'blockchainId',
        'warrantyExpiry', 'warehouseId',
      ],
      order: ['name', 'code', 'systemCode', 'capacity', 'health', 'serialNumber'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '120px',
          render: (_: unknown, row: Transformer) => (
            <ActionButtons row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ),
        },
      ],
    }),
    [onView, onEdit, onDelete]
  );

  const columns = useMemo(() => generateReusableColumns(createColumnConfig() as any), [createColumnConfig]);

  return (
    <CustomTableDefault
      data={data}
      columns={columns as any}
      pagination={pagination}
      onPageChange={onPageChange}
      sortConfig={sortConfig}
      onSortChange={onSortChange}
      loading={loading}
      keyExtractor={(row:any) => row.id}
      cy_id="transformer-table"
      showSerialNumber={true}
      emptyMessage="No transformers found"
      emptyDescription="No transformers available in this store"
    />
  );
}