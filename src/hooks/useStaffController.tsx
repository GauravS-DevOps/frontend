import React, { useMemo, useCallback } from 'react';
import { useStateAndActionsController } from './useStateAndActionsController';
import { ColumnConfig } from '../types/column-generator.type';
import { generateReusableColumns } from '../components/ui/custom/custom-table/column-generator';

// ============================================================================
// TYPES
// ============================================================================

export interface Staff {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  role: 'admin' | 'manager' | 'supervisor' | 'operator' | 'technician';
  status: 'active' | 'inactive' | 'on_leave' | 'suspended';
  joinDate: string;
  salary: number;
  location: string;
  avatar?: string;
  skills: string[];
  tasksCompleted: number;
  rating: number;
  lastActive: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// MOCK DATA GENERATOR
// ============================================================================

const generateMockStaff = (count: number): Staff[] => {
  const departments = ['Engineering', 'Operations', 'Maintenance', 'HR', 'Finance', 'IT'];
  const designations = ['Senior Engineer', 'Junior Engineer', 'Manager', 'Supervisor', 'Technician', 'Analyst'];
  const roles: Staff['role'][] = ['admin', 'manager', 'supervisor', 'operator', 'technician'];
  const statuses: Staff['status'][] = ['active', 'inactive', 'on_leave', 'suspended'];
  const locations = ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'];
  const skillSets = [
    ['React', 'TypeScript', 'Node.js'],
    ['Python', 'Django', 'PostgreSQL'],
    ['Java', 'Spring Boot', 'AWS'],
    ['Electrical', 'PLC', 'SCADA'],
    ['Mechanical', 'CAD', 'AutoCAD'],
  ];
  const firstNames = ['Rajesh', 'Priya', 'Amit', 'Deepika', 'Vikram', 'Ananya', 'Suresh', 'Kavitha'];
  const lastNames = ['Kumar', 'Sharma', 'Patel', 'Nair', 'Singh', 'Iyer', 'Reddy', 'Gupta'];

  return Array.from({ length: count }, (_, i) => ({
    id: `staff-${i + 1}`,
    employeeId: `EMP${String(i + 1).padStart(4, '0')}`,
    firstName: firstNames[i % firstNames.length],
    lastName: lastNames[i % lastNames.length],
    email: `employee${i + 1}@company.com`,
    phone: `+1 (555) ${String(100 + i).padStart(3, '0')}-${String(1000 + i).padStart(4, '0')}`,
    department: departments[i % departments.length],
    designation: designations[i % designations.length],
    role: roles[i % roles.length],
    status: statuses[i % statuses.length],
    joinDate: new Date(2020 + (i % 4), i % 12, (i % 28) + 1).toISOString().split('T')[0],
    salary: 50000 + (i * 5000) % 100000,
    location: locations[i % locations.length],
    skills: skillSets[i % skillSets.length],
    tasksCompleted: 50 + (i * 10) % 150,
    rating: 4.0 + (i % 10) / 10,
    lastActive: new Date(Date.now() - i * 3600000).toISOString(),
    createdAt: new Date(2020, 0, 1).toISOString(),
    updatedAt: new Date().toISOString(),
  }));
};

const ALL_STAFF = generateMockStaff(50);

// ============================================================================
// COLUMN CONFIGURATION
// ============================================================================

const columnHeaders: Partial<Record<keyof Staff, string>> = {
  employeeId: 'Employee ID',
  firstName: 'Name',
  email: 'Email',
  department: 'Department',
  designation: 'Designation',
  role: 'Role',
  status: 'Status',
  location: 'Location',
  tasksCompleted: 'Tasks',
  rating: 'Rating',
};

// Role Badge Component
const RoleBadge: React.FC<{ role: Staff['role'] }> = ({ role }) => {
  const config: Record<Staff['role'], { label: string; className: string }> = {
    admin: { label: 'Admin', className: 'bg-purple-100 text-purple-800' },
    manager: { label: 'Manager', className: 'bg-blue-100 text-blue-800' },
    supervisor: { label: 'Supervisor', className: 'bg-indigo-100 text-indigo-800' },
    operator: { label: 'Operator', className: 'bg-cyan-100 text-cyan-800' },
    technician: { label: 'Technician', className: 'bg-teal-100 text-teal-800' },
  };
  const { label, className } = config[role];
  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${className}`}>{label}</span>;
};

// Status Badge Component
const StatusBadge: React.FC<{ status: Staff['status'] }> = ({ status }) => {
  const config: Record<Staff['status'], { label: string; className: string }> = {
    active: { label: 'Active', className: 'bg-green-100 text-green-800' },
    inactive: { label: 'Inactive', className: 'bg-gray-100 text-gray-800' },
    on_leave: { label: 'On Leave', className: 'bg-yellow-100 text-yellow-800' },
    suspended: { label: 'Suspended', className: 'bg-red-100 text-red-800' },
  };
  const { label, className } = config[status];
  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${className}`}>{label}</span>;
};

// Avatar Component
const StaffAvatar: React.FC<{ staff: Staff }> = ({ staff }) => {
  const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-purple-500'];
  const colorIndex = staff.id.charCodeAt(staff.id.length - 1) % colors.length;
  return (
    <div className={`w-8 h-8 rounded-full ${colors[colorIndex]} flex items-center justify-center text-white text-xs font-medium`}>
      {staff.firstName[0]}{staff.lastName[0]}
    </div>
  );
};

// ============================================================================
// HOOK
// ============================================================================

export function useStaffController() {
  const controller = useStateAndActionsController<Staff>({
    initialData: ALL_STAFF,
    itemsPerPage: 10,
    defaultSort: { sort: 'createdAt', order: 'desc' },
    searchFields: ['firstName', 'lastName', 'email', 'employeeId', 'department'],
  });

  // Get unique departments for filter
  const departments = useMemo(
    () => [...new Set(ALL_STAFF.map((s) => s.department))],
    []
  );

  // Get unique statuses for filter
  const statuses = useMemo(
    () => [...new Set(ALL_STAFF.map((s) => s.status))],
    []
  );

  // Column configuration
  const createColumnConfig: any = useCallback(
    (
      onView: (staff: Staff) => void,
      onEdit: (staff: Staff) => void,
      onDelete: (staff: Staff) => void
    ): ColumnConfig<Staff> => ({
      headers: columnHeaders,
      customRenders: {
        firstName: (_value: any, row: Staff) => (
          <div className="flex items-center gap-3">
            <StaffAvatar staff={row} />
            <div>
              <div className="font-medium text-foreground">
                {row.firstName} {row.lastName}
              </div>
              <div className="text-xs text-muted-foreground">{row.employeeId}</div>
            </div>
          </div>
        ),
        role: (_value: any, row: Staff) => <RoleBadge role={row.role} />,
        status: (_value: any, row: Staff) => <StatusBadge status={row.status} />,
        rating: (value: any) => (
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">★</span>
            <span className="font-medium">{Number(value).toFixed(1)}</span>
          </div>
        ),
      },
      sortable: {
        employeeId: true,
        firstName: true,
        email: true,
        department: true,
        status: true,
      },
      widths: {
        employeeId: '100px',
        firstName: '200px',
        email: '200px',
        department: '120px',
        status: '100px',
      },
      exclude: ['id', 'lastName', 'phone', 'salary', 'skills', 'avatar', 'lastActive', 'createdAt', 'updatedAt', 'joinDate'],
      append: [
        {
          key: 'actions',
          header: 'Actions',
          width: '80px',
          render: (_: any, row: Staff) => (
            <div className="flex items-center gap-1">
              <button
                onClick={() => onView(row)}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="View"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
              <button
                onClick={() => onEdit(row)}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
                title="Edit"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(row)}
                className="p-1.5 hover:bg-red-100 text-red-600 rounded-md transition-colors"
                title="Delete"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ),
        },
      ],
    }),
    []
  );

  // Generate columns with action handlers
  const columns = useMemo(
    () =>
      generateReusableColumns(
        createColumnConfig(controller.handleView, controller.handleEdit, controller.handleDelete)
      ),
    [createColumnConfig, controller.handleView, controller.handleEdit, controller.handleDelete]
  );

  return {
    ...controller,
    columns,
    departments,
    statuses,
  };
}

export default useStaffController;
