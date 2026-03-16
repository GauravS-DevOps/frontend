// features/assetTasks/assetTasks.types.ts

export interface AssetTask {
  _id: string;
  code: string;
  title: string;
  description?: string;
  status: AssetTaskStatus;
  priority: AssetTaskPriority;
  taskType: AssetTaskType;
  assignedToName?: string;
  dueDate: string | null;
  createdAt: string;
  completedAt?: string | null;
  estimatedDuration?: number | null;
  actualDuration?: number | null;
  adminInstructions?: string;
  remarks?: string;
  hasHealthReport?: boolean;
  healthScoreBefore?: number | null;
  healthScoreAfter?: number | null;
}

export type AssetTaskStatus = 
  | 'open' 
  | 'pending' 
  | 'in_progress' 
  | 'completed' 
  | 'cancelled';

export type AssetTaskPriority = 'low' | 'medium' | 'high' | 'critical';

export type AssetTaskType = 
  | 'maintenance' 
  | 'inspection' 
  | 'repair' 
  | 'installation' 
  | 'other';

export type AssetTaskFilterTab = 'all' | AssetTaskStatus;

export interface AssetTaskStats {
  total: number;
  open: number;
  pending: number;
  inProgress: number;
  completed: number;
  cancelled: number;
  critical: number;
  withHealthReport: number;
}

// Modal Props
export interface AssetTasksModalProps {
  isOpen: boolean;
  onClose: () => void;
  assetId: string;
  assetName: string;
  assetCode: string;
}