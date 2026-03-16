// features/assetTasks/components/AssetTasksModal.tsx

import { X, ClipboardList } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';

import { useAssetTasks } from '../hooks/useAssetTasks';
import { AssetTasksModalProps } from '../assetTasks.types';
import { ASSET_TASKS_ERROR_MESSAGES } from '../assetTasks.config';

import { AssetTaskStatsCards } from './AssetTaskStatsCards';
import { AssetTaskFilterTabs } from './AssetTaskFilterTabs';
import { AssetTasksList, AssetTasksEmptyState } from './AssetTasksList';

// ============================================
// Skeleton Components
// ============================================
const TasksListSkeleton = () => {
    return (<div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
            <div
                key={i}
                className="border border-border rounded-xl p-4 bg-card animate-pulse"
            >
                <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted" />
                    <div className="flex-1 space-y-2">
                        <div className="flex gap-2">
                            <div className="h-4 w-20 bg-muted rounded" />
                            <div className="h-4 w-16 bg-muted rounded" />
                        </div>
                        <div className="h-5 w-3/4 bg-muted rounded" />
                        <div className="h-4 w-1/2 bg-muted rounded" />
                    </div>
                </div>
            </div>
        ))}
    </div>)
}

// ============================================
// Main Component
// ============================================
export function AssetTasksModal({
    isOpen,
    onClose,
    assetId,
    assetName,
    assetCode,
}: AssetTasksModalProps) {
    // ============================================
    // Hook
    // ============================================
    const {
        filteredTasks,
        stats,
        loading,
        errors,
        filterStatus,
        setFilterStatus,
        expandedTaskId,
        handleExpandTask,
        isFilteredEmpty,
        refetchTasks,
        refetchStats,
    } = useAssetTasks({ assetId, isOpen });

    // ============================================
    // Render
    // ============================================
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent
                className="max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
                data-testid="asset-tasks-modal"
            >
                {/* ==================== Header ==================== */}
                <DialogHeader className="flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <ClipboardList className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <DialogTitle className="text-xl">
                                    Tasks for {assetName}
                                </DialogTitle>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Asset Code: <span className="font-medium">{assetCode}</span>
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            aria-label="Close modal"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </DialogHeader>

                {/* ==================== Content ==================== */}
                <div className="flex-1 overflow-y-auto space-y-6 pr-2">
                    {/* Stats Cards - Non-critical, no error boundary needed */}
                    <AssetTaskStatsCards stats={stats} loading={loading.stats} />

                    {/* Filter Tabs */}
                    <AssetTaskFilterTabs
                        activeFilter={filterStatus}
                        onFilterChange={setFilterStatus}
                        disabled={loading.tasks}
                    />

                    {/* Tasks List with Error Boundary */}
                    <ComponentErrorBoundary
                        isLoading={loading.tasks}
                        error={errors.tasks}
                        onRetry={refetchTasks}
                        skeletonType="custom"
                        customErrorMessages={ASSET_TASKS_ERROR_MESSAGES}
                        isEmpty={isFilteredEmpty}
                        emptyComponent={
                            <AssetTasksEmptyState hasFilter={filterStatus !== 'all'} />
                        }
                    >
                        <AssetTasksList
                            tasks={filteredTasks}
                            expandedTaskId={expandedTaskId}
                            onToggleExpand={handleExpandTask}
                        />
                    </ComponentErrorBoundary>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default AssetTasksModal;