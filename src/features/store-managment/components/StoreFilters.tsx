// features/stores/components/StoreFilters.tsx

import { motion } from 'framer-motion';
import { Search, RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { StoreFilterTab } from '../stores.types';

interface StoreFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeTab: StoreFilterTab;
  onTabChange: (tab: StoreFilterTab) => void;
  onRefresh?: () => void;
}

const FILTER_TABS: { value: StoreFilterTab; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

export function StoreFilters({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  onRefresh,
}: StoreFiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex flex-col sm:flex-row gap-4"
      data-testid="store-filters"
    >
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search stores by name, code, or location..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
          data-testid="store-search-input"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <div className="flex bg-secondary rounded-md p-1">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => onTabChange(tab.value)}
              className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                activeTab === tab.value
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid={`store-filter-${tab.value}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Refresh Button */}
        {onRefresh && (
          <Button
            variant="outline"
            size="icon"
            onClick={onRefresh}
            title="Refresh"
            data-testid="store-refresh-btn"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        )}
      </div>
    </motion.div>
  );
}

export default StoreFilters;