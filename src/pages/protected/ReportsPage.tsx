/**
 * Reports Page - Example using ReportTable wrapper component
 * 
 * This page demonstrates:
 * 1. Using ReportTable wrapper for simpler table implementation
 * 2. Column generation with generateReusableColumns
 * 3. API-like data fetching simulation
 * 4. Error handling at component level
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Eye,
  Trash2,
  RefreshCw,
  Filter,
  Calendar,
  User,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  MoreHorizontal,
  FileSpreadsheet,
  FilePieChart,
  FileBarChart,
} from 'lucide-react';

// Import table components
import ReportTable from '../../components/ui/custom/ReportTable';
import { generateReusableColumns } from '../../components/ui/custom/custom-table/column-generator';

// Import types
import { ColumnConfig } from '../../types/column-generator.type';

// Import UI components
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';

// Import error boundary
import { ComponentErrorBoundary } from '../../components/ErrorBoundary';

// ============================================================================
// TYPES
// ============================================================================

interface AnalyticsReport {
  id: string;
  reportName: string;
  reportType: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual';
  category: 'financial' | 'operational' | 'performance' | 'inventory' | 'hr';
  generatedBy: string;
  generatedAt: string;
  status: 'completed' | 'pending' | 'failed' | 'processing';
  fileSize: string;
  downloadUrl: string;
  description: string;
}

interface ReportQueryParams {
  page: number;
  items_per_page: number;
  status?: string;
  reportType?: string;
  category?: string;
}

// ============================================================================
// MOCK DATA & API SIMULATION
// ============================================================================

const generateMockReports = (count: number): AnalyticsReport[] => {
  const reportNames = [
    'Monthly Revenue Analysis',
    'Weekly Performance Metrics',
    'Quarterly Sales Report',
    'Daily Operations Summary',
    'Annual Financial Review',
    'Inventory Status Report',
    'Employee Performance Report',
    'Customer Satisfaction Analysis',
    'Production Efficiency Report',
    'Cost Analysis Report',
  ];

  const reportTypes: AnalyticsReport['reportType'][] = ['daily', 'weekly', 'monthly', 'quarterly', 'annual'];
  const categories: AnalyticsReport['category'][] = ['financial', 'operational', 'performance', 'inventory', 'hr'];
  const statuses: AnalyticsReport['status'][] = ['completed', 'pending', 'failed', 'processing'];
  const users = ['John Smith', 'Sarah Johnson', 'Mike Williams', 'Emily Brown', 'David Jones'];

  return Array.from({ length: count }, (_, i) => ({
    id: `report-${i + 1}`,
    reportName: reportNames[i % reportNames.length],
    reportType: reportTypes[i % reportTypes.length],
    category: categories[i % categories.length],
    generatedBy: users[i % users.length],
    generatedAt: new Date(Date.now() - i * 86400000).toISOString(),
    status: statuses[i % statuses.length],
    fileSize: `${(Math.random() * 10 + 0.5).toFixed(1)} MB`,
    downloadUrl: `/reports/download/${i + 1}`,
    description: `Detailed ${reportTypes[i % reportTypes.length]} report for ${categories[i % categories.length]} analysis.`,
  }));
};

const ALL_REPORTS = generateMockReports(45);

// Simulate API call
const fetchReports = async (params: ReportQueryParams): Promise<{
  data: AnalyticsReport[];
  pagination: {
    page: number;
    items_per_page: number;
    total_records: number;
    total_pages: number;
  };
}> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Simulate random error (10% chance)
  if (Math.random() < 0.1) {
    throw new Error('Failed to fetch reports. Please try again.');
  }

  let filteredReports = [...ALL_REPORTS];

  // Apply filters
  if (params.status && params.status !== 'all') {
    filteredReports = filteredReports.filter(r => r.status === params.status);
  }
  if (params.reportType && params.reportType !== 'all') {
    filteredReports = filteredReports.filter(r => r.reportType === params.reportType);
  }
  if (params.category && params.category !== 'all') {
    filteredReports = filteredReports.filter(r => r.category === params.category);
  }

  const totalRecords = filteredReports.length;
  const totalPages = Math.ceil(totalRecords / params.items_per_page);
  const start = (params.page - 1) * params.items_per_page;
  const paginatedData = filteredReports.slice(start, start + params.items_per_page);

  return {
    data: paginatedData,
    pagination: {
      page: params.page,
      items_per_page: params.items_per_page,
      total_records: totalRecords,
      total_pages: totalPages,
    },
  };
};

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

// Status Badge
const StatusBadge: React.FC<{ status: AnalyticsReport['status'] }> = ({ status }) => {
  const config = {
    completed: { icon: CheckCircle, label: 'Completed', className: 'bg-green-100 text-green-800' },
    pending: { icon: Clock, label: 'Pending', className: 'bg-yellow-100 text-yellow-800' },
    processing: { icon: RefreshCw, label: 'Processing', className: 'bg-blue-100 text-blue-800' },
    failed: { icon: XCircle, label: 'Failed', className: 'bg-red-100 text-red-800' },
  };

  const { icon: Icon, label, className } = config[status];

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${className}`}>
      <Icon className={`h-3 w-3 ${status === 'processing' ? 'animate-spin' : ''}`} />
      {label}
    </span>
  );
};

// Report Type Icon
const ReportTypeIcon: React.FC<{ type: AnalyticsReport['reportType'] }> = ({ type }) => {
  const icons = {
    daily: FileText,
    weekly: FileSpreadsheet,
    monthly: FileBarChart,
    quarterly: FilePieChart,
    annual: FileText,
  };

  const Icon = icons[type];
  return <Icon className="h-4 w-4 text-gray-500" />;
};

// Category Badge
const CategoryBadge: React.FC<{ category: AnalyticsReport['category'] }> = ({ category }) => {
  const colors = {
    financial: 'bg-emerald-100 text-emerald-800',
    operational: 'bg-blue-100 text-blue-800',
    performance: 'bg-purple-100 text-purple-800',
    inventory: 'bg-orange-100 text-orange-800',
    hr: 'bg-pink-100 text-pink-800',
  };

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${colors[category]}`}>
      {category}
    </span>
  );
};

// Action Component for each row
const ActionComponent: React.FC<AnalyticsReport & { onRefresh: () => void }> = (props) => {
  const handleDownload = () => {
    console.log('Downloading report:', props.id);
    // Implement download logic
  };

  const handleView = () => {
    console.log('Viewing report:', props.id);
    // Implement view logic
  };

  const handleDelete = () => {
    console.log('Deleting report:', props.id);
    // Implement delete logic
    props.onRefresh();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleView}>
          <Eye className="mr-2 h-4 w-4" />
          View Report
        </DropdownMenuItem>
        {props.status === 'completed' && (
          <DropdownMenuItem onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleDelete} className="text-red-600">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// ============================================================================
// COLUMN CONFIGURATION
// ============================================================================

// Column headers mapping
const columnHeaders: Partial<Record<keyof AnalyticsReport, string>> = {
  reportName: 'Report Name',
  reportType: 'Type',
  category: 'Category',
  generatedBy: 'Generated By',
  generatedAt: 'Date',
  status: 'Status',
  fileSize: 'Size',
};

// Create column config
const createReportColumnConfig = (onRefresh: () => void): ColumnConfig<AnalyticsReport> => ({
  headers: columnHeaders,

  customRenders: {
    // Report name with icon
    reportName: (value, row) => (
      <div className="flex items-center gap-2">
        <ReportTypeIcon type={row.reportType} />
        <div>
          <div className="font-medium text-gray-900 dark:text-white">{value}</div>
          <div className="text-xs text-gray-500 truncate max-w-[200px]">{row.description}</div>
        </div>
      </div>
    ),

    // Report type badge
    reportType: (value) => (
      <Badge variant="outline" className="capitalize">
        {value}
      </Badge>
    ),

    // Category badge
    category: (value, row) => <CategoryBadge category={row.category} />,

    // Generated by with user icon
    generatedBy: (value) => (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
          <User className="h-3 w-3 text-gray-600" />
        </div>
        <span>{value}</span>
      </div>
    ),

    // Format date
    generatedAt: (value) => (
      <div className="flex items-center gap-1 text-gray-600">
        <Calendar className="h-3 w-3" />
        {new Date(value).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })}
      </div>
    ),

    // Status badge
    status: (value, row) => <StatusBadge status={row.status} />,

    // File size
    fileSize: (value, row) => (
      <span className={row.status === 'completed' ? 'text-gray-900' : 'text-gray-400'}>
        {row.status === 'completed' ? value : '-'}
      </span>
    ),
  },

  sortable: {
    reportName: true,
    reportType: true,
    category: true,
    generatedBy: true,
    generatedAt: true,
    status: true,
  },

  widths: {
    reportName: '280px',
    reportType: '100px',
    category: '120px',
    generatedBy: '150px',
    generatedAt: '120px',
    status: '120px',
    fileSize: '80px',
  },

  exclude: ['id', 'downloadUrl', 'description'],

  append: [
    {
      key: 'actions',
      header: 'Actions',
      width: '80px',
      render: (_, row) => <ActionComponent {...row} onRefresh={onRefresh} />,
    },
  ],
});

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReportsPage: React.FC = () => {
  // State
  const [data, setData] = useState<{
    data: AnalyticsReport[];
    pagination: {
      page: number;
      items_per_page: number;
      total_records: number;
      total_pages: number;
    };
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Query params state
  const [params, setParams] = useState<ReportQueryParams>({
    page: 1,
    items_per_page: 10,
    status: 'all',
    reportType: 'all',
    category: 'all',
  });

  // Fetch data
  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await fetchReports(params);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [params]);

  // Load data on mount and when params change
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle pagination change
  const handlePaginationChange = useCallback((page: number, items_per_page: number) => {
    setParams(prev => ({
      ...prev,
      page,
      items_per_page,
    }));
  }, []);

  // Handle filter changes
  const handleFilterChange = useCallback((key: keyof ReportQueryParams, value: string) => {
    setParams(prev => ({
      ...prev,
      [key]: value,
      page: 1, // Reset to first page when filter changes
    }));
  }, []);

  // Generate columns
  const columns = useMemo(
    () => generateReusableColumns(createReportColumnConfig(loadData)),
    [loadData]
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Reports & Analytics
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            View and download generated reports
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadData}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button size="sm">
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg border">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filters:</span>
        </div>

        {/* Status Filter */}
        <Select value={params.status} onValueChange={(v) => handleFilterChange('status', v)}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>

        {/* Report Type Filter */}
        <Select value={params.reportType} onValueChange={(v) => handleFilterChange('reportType', v)}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
            <SelectItem value="annual">Annual</SelectItem>
          </SelectContent>
        </Select>

        {/* Category Filter */}
        <Select value={params.category} onValueChange={(v) => handleFilterChange('category', v)}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="financial">Financial</SelectItem>
            <SelectItem value="operational">Operational</SelectItem>
            <SelectItem value="performance">Performance</SelectItem>
            <SelectItem value="inventory">Inventory</SelectItem>
            <SelectItem value="hr">HR</SelectItem>
          </SelectContent>
        </Select>

        {/* Clear Filters */}
        {(params.status !== 'all' || params.reportType !== 'all' || params.category !== 'all') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setParams(prev => ({
              ...prev,
              status: 'all',
              reportType: 'all',
              category: 'all',
              page: 1,
            }))}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <AlertCircle className="h-5 w-5 text-red-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-800 dark:text-red-200">Error loading reports</p>
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
          <Button variant="outline" size="sm" onClick={loadData}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry
          </Button>
        </motion.div>
      )}

      {/* Table wrapped in error boundary */}
      <ComponentErrorBoundary
        fallbackType="default"
        onReset={loadData}
      >
        <ReportTable
          data={data || { data: [], pagination: { page: 1, items_per_page: 10, total_records: 0, total_pages: 0 } }}
          column={columns}
          isLoading={isLoading}
          cy_id="analytics-reports"
          onPaginationChange={handlePaginationChange}
        />
      </ComponentErrorBoundary>

      {/* Summary Stats */}
      {data && !isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Total Reports', value: data.pagination.total_records, color: 'blue' },
            { label: 'Completed', value: ALL_REPORTS.filter(r => r.status === 'completed').length, color: 'green' },
            { label: 'Pending', value: ALL_REPORTS.filter(r => r.status === 'pending').length, color: 'yellow' },
            { label: 'Failed', value: ALL_REPORTS.filter(r => r.status === 'failed').length, color: 'red' },
          ].map((stat, index) => (
            <div
              key={index}
              className="p-4 bg-white dark:bg-gray-800 rounded-lg border"
            >
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default ReportsPage;
