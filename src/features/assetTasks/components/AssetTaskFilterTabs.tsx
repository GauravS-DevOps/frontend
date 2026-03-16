// features/assetTasks/components/AssetTaskFilterTabs.tsx

import { AssetTaskFilterTab } from '../assetTasks.types';
import { ASSET_TASK_FILTER_OPTIONS } from '../assetTasks.config';
import { cn } from '@/lib/utils';

interface AssetTaskFilterTabsProps {
  activeFilter: AssetTaskFilterTab;
  onFilterChange: (filter: AssetTaskFilterTab) => void;
  disabled?: boolean;
}

export function AssetTaskFilterTabs({
  activeFilter,
  onFilterChange,
  disabled = false,
}: AssetTaskFilterTabsProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap" data-testid="asset-task-filters">
      <span className="text-sm text-muted-foreground">Filter:</span>
      {ASSET_TASK_FILTER_OPTIONS.map((option) => (
        <button
          key={option.value}
          onClick={() => onFilterChange(option.value)}
          disabled={disabled}
          className={cn(
            'px-3 py-1.5 text-sm rounded-lg transition-colors',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            activeFilter === option.value
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted hover:bg-muted/80 text-muted-foreground'
          )}
          data-testid={`filter-${option.value}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default AssetTaskFilterTabs;