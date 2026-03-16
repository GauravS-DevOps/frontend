import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateReusableColumns } from '../components/ui/custom/custom-table/column-generator';
import { ColumnConfig } from '../types/column-generator.type';
import { PaginationData, SortConfig } from '../types/table.types';
import { Task, TaskStatus } from '../types/task.types';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { MapPin, Calendar, Eye } from 'lucide-react';

// ============================================================================
// MOCK DATA
// ============================================================================

const MOCK_TASKS: Task[] = [
  {
    id: "TSK-2341",
    title: "Visual Inspection - Transformer Unit T3",
    description: "Conduct comprehensive visual inspection of transformer unit T3 for corrosion, oil leaks, and structural damage",
    assignedTo: {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@company.com",
      phone: "+91 98765 43210",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    location: "Ahmedabad, Gujarat",
    priority: "high",
    status: "in-progress",
    dueDate: "2026-02-26",
    createdAt: "2026-02-24",
  },
  {
    id: "TSK-1892",
    title: "Electrical Testing - Substation 220kV",
    description: "Perform insulation resistance, winding resistance, and power factor testing on substation equipment",
    assignedTo: {
      name: "Priya Sharma",
      email: "priya.sharma@company.com",
      phone: "+91 87654 32109",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    location: "Surat, Gujarat",
    priority: "medium",
    status: "in-progress",
    dueDate: "2026-02-27",
    createdAt: "2026-02-23",
  },
  {
    id: "TSK-3456",
    title: "Oil Analysis - Power Transformer PT-07",
    description: "Collect and analyze dissolved gas samples from power transformer oil for early fault detection",
    assignedTo: {
      name: "Amit Patel",
      email: "amit.patel@company.com",
      phone: "+91 76543 21098",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    },
    location: "Vadodara, Gujarat",
    priority: "medium",
    status: "pending",
    dueDate: "2026-02-28",
    createdAt: "2026-02-25",
  },
  {
    id: "TSK-7821",
    title: "Work & Repair - Circuit Breaker Overhaul",
    description: "Complete overhaul and repair of 132kV circuit breaker including contact replacement and mechanism servicing",
    assignedTo: {
      name: "Deepika Nair",
      email: "deepika.nair@company.com",
      phone: "+91 65432 10987",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    location: "Rajkot, Gujarat",
    priority: "high",
    status: "completed",
    dueDate: "2026-02-25",
    createdAt: "2026-02-22",
  },
  {
    id: "TSK-5632",
    title: "Inventory/Spares - Quarterly Stock Audit",
    description: "Conduct quarterly inventory audit of spare parts warehouse including bushings, insulators, and relay components",
    assignedTo: {
      name: "Vikram Singh",
      email: "vikram.singh@company.com",
      phone: "+91 54321 09876",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
    location: "Gandhinagar, Gujarat",
    priority: "low",
    status: "pending",
    dueDate: "2026-03-01",
    createdAt: "2026-02-24",
  },
  {
    id: "TSK-9871",
    title: "Incident Management - Arc Flash Event at Grid Station",
    description: "Investigate and document arc flash incident at grid station, perform root cause analysis, and implement corrective actions",
    assignedTo: {
      name: "Ananya Iyer",
      email: "ananya.iyer@company.com",
      phone: "+91 43210 98765",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    },
    location: "Bhavnagar, Gujarat",
    priority: "urgent",
    status: "in-progress",
    dueDate: "2026-02-25",
    createdAt: "2026-02-25",
  },
];

// ============================================================================
// BADGE COMPONENTS
// ============================================================================

const PriorityBadge: React.FC<{ priority: Task['priority'] }> = ({ priority }) => {
  const config = {
    urgent: { label: 'Urgent', className: 'bg-red-600 text-white hover:bg-red-700' },
    high: { label: 'High', className: 'bg-orange-500 text-white hover:bg-orange-600' },
    medium: { label: 'Medium', className: 'bg-blue-500 text-white hover:bg-blue-600' },
    low: { label: 'Low', className: 'bg-gray-200 text-gray-700 hover:bg-gray-300' },
  };
  const { label, className } = config[priority];
  return <Badge className={className}>{label}</Badge>;
};

const StatusBadge: React.FC<{ status: Task['status'] }> = ({ status }) => {
  const config = {
    completed: { label: 'Completed', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
    'in-progress': { label: 'In Progress', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
    pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' },
  };
  const { label, className } = config[status];
  return <Badge className={className}>{label}</Badge>;
};

// ============================================================================
// HOOK
// ============================================================================

export function useTasksController() {
  const navigate = useNavigate();
  
  // State
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [activeTab, setActiveTab] = useState<TaskStatus | 'all'>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  
  // Pagination
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: MOCK_TASKS.length,
    total_pages: Math.ceil(MOCK_TASKS.length / 10),
  });
  
  // Sort
  const [sortConfig, setSortConfig] = useState<SortConfig | null>({
    sort: 'createdAt',
    order: 'desc',
  });

  // View handler
  const handleViewTask = useCallback((task: Task) => {
    navigate(`/tasks/${task.id}`);
  }, [navigate]);

  // Column configuration
  const columnConfig: ColumnConfig<Task> = useMemo(() => ({
    headers: {
      id: 'Task ID',
      title: 'Title',
      assignedTo: 'Assigned To',
      location: 'Location',
      priority: 'Priority',
      dueDate: 'Due Date',
      status: 'Status',
    },
    customRenders: {
      id: (value) => (
        <span className="font-mono text-sm font-medium">{value}</span>
      ),
      title: (value, row) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{value}</p>
          <p className="text-sm text-gray-500 truncate max-w-xs">{row.description}</p>
        </div>
      ),
      assignedTo: (value, row) => (
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={row.assignedTo.avatar} />
            <AvatarFallback>
              {row.assignedTo.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm">{row.assignedTo.name}</span>
        </div>
      ),
      location: (value) => (
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <MapPin className="h-3 w-3" />
          {value}
        </div>
      ),
      priority: (value, row) => <PriorityBadge priority={row.priority} />,
      dueDate: (value) => (
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <Calendar className="h-3 w-3" />
          {new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </div>
      ),
      status: (value, row) => <StatusBadge status={row.status} />,
    },
    sortable: {
      id: true,
      title: true,
      dueDate: true,
      priority: true,
      status: true,
    },
    widths: {
      id: '100px',
      title: '250px',
      assignedTo: '180px',
      location: '150px',
      priority: '100px',
      dueDate: '120px',
      status: '120px',
    },
    exclude: ['description', 'createdAt', 'completedDate', 'assetId', 'assetName', 'assetSpecs', 'healthScore', 'keyInfo', 'inspectionCategories', 'coordinates'],
    append: [
      {
        key: 'actions',
        header: 'Actions',
        width: '100px',
        render: (_, row) => (
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleViewTask(row)}
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
        ),
      },
    ],
  }), [handleViewTask]);

  // Generate columns
  const columns = useMemo(
    () => generateReusableColumns(columnConfig),
    [columnConfig]
  );

  // Filter data
  const filteredData = useMemo(() => {
    let result = [...MOCK_TASKS];
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.id.toLowerCase().includes(query) ||
          task.title.toLowerCase().includes(query) ||
          task.assignedTo.name.toLowerCase().includes(query) ||
          task.location.toLowerCase().includes(query)
      );
    }
    
    // Priority filter
    if (priorityFilter !== 'all') {
      result = result.filter((task) => task.priority === priorityFilter);
    }
    
    // Status/Tab filter
    if (activeTab !== 'all') {
      result = result.filter((task) => task.status === activeTab);
    }
    
    // Sort
    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.sort as keyof Task];
        const bValue = b[sortConfig.sort as keyof Task];
        
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.order === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }
        return 0;
      });
    }
    
    return result;
  }, [searchQuery, priorityFilter, activeTab, sortConfig]);

  // Paginated data
  const paginatedData = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    const end = start + pagination.items_per_page;
    return filteredData.slice(start, end);
  }, [filteredData, pagination.page, pagination.items_per_page]);

  // Update pagination when filters change
  React.useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      page: 1,
      total_records: filteredData.length,
      total_pages: Math.ceil(filteredData.length / prev.items_per_page),
    }));
  }, [filteredData.length]);

  // Task counts for tabs
  const taskCounts = useMemo(() => ({
    all: MOCK_TASKS.length,
    pending: MOCK_TASKS.filter(t => t.status === 'pending').length,
    'in-progress': MOCK_TASKS.filter(t => t.status === 'in-progress').length,
    completed: MOCK_TASKS.filter(t => t.status === 'completed').length,
  }), []);

  // Handlers
  const handlePageChange = useCallback((page: number, items_per_page: number) => {
    setPagination((prev) => ({
      ...prev,
      page,
      items_per_page,
      total_pages: Math.ceil(filteredData.length / items_per_page),
    }));
  }, [filteredData.length]);

  const handleSortChange = useCallback((newSortConfig: SortConfig | null) => {
    setSortConfig(newSortConfig);
  }, []);

  const handleSelectionChange = useCallback((ids: (string | number)[]) => {
    setSelectedIds(ids);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return {
    // Data
    paginatedData,
    columns,
    taskCounts,
    
    // Pagination
    pagination,
    handlePageChange,
    
    // Sort
    sortConfig,
    handleSortChange,
    
    // Selection
    selectedIds,
    handleSelectionChange,
    
    // Filters
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    activeTab,
    setActiveTab,
    
    // Dialog
    isAddDialogOpen,
    setIsAddDialogOpen,
    
    // Loading
    isLoading,
    handleRefresh,
    
    // Navigation
    handleViewTask,
  };
}

export default useTasksController;
