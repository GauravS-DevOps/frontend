// features/assetTasks/components/AssetTaskItem.tsx

import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Calendar,
  User,
  Timer,
  FileText,
  Activity,
  TrendingUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { AssetTask } from '../assetTasks.types';
import {
  getStatusIcon,
  getTaskStatusColor,
  getTaskPriorityColor,
  getTaskTypeColor,
  formatTaskText,
  formatDate,
  formatDuration,
} from '../assetTasks.utils';

interface AssetTaskItemProps {
  task: AssetTask;
  isExpanded: boolean;
  onToggleExpand: () => void;
  index: number;
}

export function AssetTaskItem({
  task,
  isExpanded,
  onToggleExpand,
  index,
}: AssetTaskItemProps) {
  const StatusIcon = getStatusIcon(task.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: index * 0.05 }}
      className="border border-border rounded-xl overflow-hidden bg-card hover:shadow-md transition-shadow"
      data-testid={`task-item-${task._id}`}
    >
      {/* Task Header */}
      <div
        className="p-4 cursor-pointer"
        onClick={onToggleExpand}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onToggleExpand()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className={`p-2 rounded-lg ${getTaskStatusColor(task.status)}`}>
              <StatusIcon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono text-muted-foreground">
                  {task.code}
                </span>
                {/* <Badge className={getTaskTypeColor(task.taskType)}>
                  {formatTaskText(task.taskType)}
                </Badge>
                <Badge className={getTaskPriorityColor(task.priority)}>
                  {formatTaskText(task.priority)}
                </Badge> */}
              </div>
              <h4 className="font-medium text-foreground mt-1 truncate">
                {task.title}
              </h4>
              {task.description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                  {task.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={getTaskStatusColor(task.status)}>
              {formatTaskText(task.status)}
            </Badge>
            <button className="p-1 hover:bg-muted rounded transition-colors">
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Quick Info */}
        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
          {task.assignedToName && (
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{task.assignedToName}</span>
            </div>
          )}
          {task.dueDate && (
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(task.dueDate)}</span>
            </div>
          )}
          {task.estimatedDuration && (
            <div className="flex items-center gap-1">
              <Timer className="h-3 w-3" />
              <span>{formatDuration(task.estimatedDuration)}</span>
            </div>
          )}
          {task.hasHealthReport && (
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <FileText className="h-3 w-3" />
              <span>Health Report</span>
            </div>
          )}
        </div>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <AssetTaskExpandedDetails task={task} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ============================================
// Expanded Details Sub-component
// ============================================
interface AssetTaskExpandedDetailsProps {
  task: AssetTask;
}

function AssetTaskExpandedDetails({ task }: AssetTaskExpandedDetailsProps) {
  return (
    <div className="px-4 pb-4 pt-2 border-t border-border bg-muted/30">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Column */}
        <div className="space-y-3">
          {task.description && (
            <DetailField label="Description" value={task.description} />
          )}

          {task.adminInstructions && (
            <div>
              <label className="text-xs font-medium text-muted-foreground">
                Admin Instructions
              </label>
              <p className="text-sm text-foreground mt-1 p-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded">
                {task.adminInstructions}
              </p>
            </div>
          )}

          {task.remarks && (
            <DetailField label="Remarks" value={task.remarks} />
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <DetailField label="Created At" value={formatDate(task.createdAt)} />
            <DetailField label="Due Date" value={formatDate(task.dueDate)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DetailField
              label="Estimated Duration"
              value={formatDuration(task.estimatedDuration ?? null)}
            />
            <DetailField
              label="Actual Duration"
              value={formatDuration(task.actualDuration ?? null)}
            />
          </div>

          {/* Health Score */}
          {(task.healthScoreBefore !== null || task.healthScoreAfter !== null) && (
            <HealthScoreCard
              before={task.healthScoreBefore}
              after={task.healthScoreAfter}
            />
          )}

          {task.completedAt && (
            <div>
              <label className="text-xs font-medium text-muted-foreground">
                Completed At
              </label>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1 font-medium">
                {formatDate(task.completedAt)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================
// Helper Components
// ============================================
interface DetailFieldProps {
  label: string;
  value: string;
}

function DetailField({ label, value }: DetailFieldProps) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <p className="text-sm text-foreground mt-1">{value}</p>
    </div>
  );
}

interface HealthScoreCardProps {
  before: number | null | undefined;
  after: number | null | undefined;
}

function HealthScoreCard({ before, after }: HealthScoreCardProps) {
  const improved = (after ?? 0) > (before ?? 0);

  return (
    <div className="p-3 bg-card border border-border rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <Activity className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium">Health Score</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Before</p>
          <p className="text-lg font-bold text-foreground">
            {before ?? 'N/A'}%
          </p>
        </div>
        {after !== null && after !== undefined && (
          <>
            <TrendingUp
              className={`h-5 w-5 ${improved ? 'text-green-500' : 'text-red-500'}`}
            />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">After</p>
              <p className="text-lg font-bold text-foreground">{after}%</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AssetTaskItem;