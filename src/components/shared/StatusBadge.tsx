import { Badge } from '@/components/ui/badge';
import { cn } from '@/utils/cn';

type StatusType = 'online' | 'offline' | 'on_task' | 'on_leave' | 'active' | 'inactive' |
  'pending' | 'in_progress' | 'completed' | 'overdue' | 'cancelled' |
  'healthy' | 'warning' | 'critical' | 'faulty' |
  'submitted' | 'approved' | 'rejected' | 'allocated' | 'closed' | 'draft' |
  'high' | 'medium' | 'low' | 'urgent' | 'emergency' | 'normal';

interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
  showDot?: boolean;
}

const statusConfig: Record<string, { label: string; className: string; dotColor?: string }> = {
  // Staff status
  online: { label: 'Online', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800', dotColor: 'bg-emerald-500' },
  offline: { label: 'Offline', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700', dotColor: 'bg-gray-400' },
  on_task: { label: 'On Task', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800', dotColor: 'bg-amber-500' },
  on_leave: { label: 'On Leave', className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800', dotColor: 'bg-purple-500' },
  active: { label: 'Active', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800', dotColor: 'bg-emerald-500' },
  inactive: { label: 'Inactive', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700', dotColor: 'bg-gray-400' },

  // Task status
  pending: { label: 'Pending', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800', dotColor: 'bg-amber-500' },
  in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800', dotColor: 'bg-blue-500' },
  completed: { label: 'Completed', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800', dotColor: 'bg-emerald-500' },
  overdue: { label: 'Overdue', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800', dotColor: 'bg-red-500' },
  cancelled: { label: 'Cancelled', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700', dotColor: 'bg-gray-400' },

  // Asset health
  healthy: { label: 'Healthy', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800', dotColor: 'bg-emerald-500' },
  warning: { label: 'Warning', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800', dotColor: 'bg-amber-500' },
  critical: { label: 'Critical', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800', dotColor: 'bg-red-500' },
  faulty: { label: 'Faulty', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800', dotColor: 'bg-red-500' },

  // Indent status
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700', dotColor: 'bg-gray-400' },
  submitted: { label: 'Submitted', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800', dotColor: 'bg-blue-500' },
  approved: { label: 'Approved', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800', dotColor: 'bg-emerald-500' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800', dotColor: 'bg-red-500' },
  allocated: { label: 'Allocated', className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800', dotColor: 'bg-purple-500' },
  closed: { label: 'Closed', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700', dotColor: 'bg-gray-400' },

  // Priority
  high: { label: 'High', className: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800', dotColor: 'bg-orange-500' },
  medium: { label: 'Medium', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800', dotColor: 'bg-amber-500' },
  low: { label: 'Low', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700', dotColor: 'bg-gray-400' },
  urgent: { label: 'Urgent', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800', dotColor: 'bg-red-500' },
  emergency: { label: 'Emergency', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800', dotColor: 'bg-red-500' },
  normal: { label: 'Normal', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700', dotColor: 'bg-gray-400' },
};

export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700',
    dotColor: 'bg-gray-400',
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        'font-medium border',
        config.className,
        className
      )}
    >
      {showDot && config.dotColor && (
        <span className={cn('w-1.5 h-1.5 rounded-full mr-1.5', config.dotColor)} />
      )}
      {config.label}
    </Badge>
  );
}

export default StatusBadge;
