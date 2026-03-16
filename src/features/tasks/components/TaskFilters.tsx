import { Card, CardContent } from '@/components/ui/card';
import { TaskFilterTab } from '../tasks.skip.types';
import { FILTER_TABS } from '../tasks.config';

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeTab: TaskFilterTab;
  onTabChange: (tab: TaskFilterTab) => void;
}

export function TaskFilters({ searchQuery, onSearchChange, activeTab, onTabChange }: TaskFiltersProps) {
  return (
    <Card className="bg-card border-border" data-testid="task-filters">
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by Task ID, Title, or Asset..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="task-search-input"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {FILTER_TABS.map(tab => (
              <button
                key={tab.value}
                onClick={() => onTabChange(tab.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
                data-testid={`task-filter-tab-${tab.value}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}