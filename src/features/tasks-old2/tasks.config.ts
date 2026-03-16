export const priorityConfig = {
  low: { 
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300', 
    label: 'Low' 
  },
  medium: { 
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300', 
    label: 'Medium' 
  },
  high: { 
    color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300', 
    label: 'High' 
  },
  critical: { 
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300', 
    label: 'Critical' 
  },
} as const;

export const statusConfig = {
  pending: { 
    color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300', 
    label: 'Pending',
    icon: 'Clock'
  },
  in_progress: { 
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300', 
    label: 'In Progress',
    icon: 'Clock'
  },
  completed: { 
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300', 
    label: 'Completed',
    icon: 'CheckCircle'
  },
  overdue: { 
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300', 
    label: 'Overdue',
    icon: 'AlertTriangle'
  },
  cancelled: { 
    color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300', 
    label: 'Cancelled',
    icon: 'XCircle'
  },
} as const;

export const taskTypeOptions = [
  { value: 'routine_inspection', label: 'Routine Inspection' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'installation', label: 'Installation' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'oil_topup', label: 'Oil Top-up' },
  { value: 'decommission', label: 'Decommission' },
] as const;


export const DEFAUTL_TASKS_STATS =  {
    all: 0,
    today: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0
  }