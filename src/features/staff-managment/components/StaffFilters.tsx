// features/staff/components/StaffFilters.tsx

import { memo, useCallback } from 'react';
import { Search, RotateCcw, LayoutGrid, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { OnlineStatus, StaffViewMode, Zone } from '../staff.types';
import { cn } from '@/lib/utils';

interface StaffFiltersProps {
  viewMode: StaffViewMode;
  onViewModeChange: (mode: StaffViewMode) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedZone: string;
  onZoneChange: (zone: string) => void;
  selectedStatus: OnlineStatus | 'all';
  onStatusChange: (status: OnlineStatus | 'all') => void;
  zones?: Zone[];
  onReset?: () => void;
  className?: string;
}

export const StaffFilters = memo(function StaffFilters({
  viewMode,
  onViewModeChange,
  searchQuery,
  onSearchChange,
  selectedZone,
  onZoneChange,
  selectedStatus,
  onStatusChange,
  zones = [],
  onReset,
  className,
}: StaffFiltersProps) {
  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onSearchChange(e.target.value);
    },
    [onSearchChange]
  );

  const hasFilters = searchQuery || selectedZone !== 'all' || selectedStatus !== 'all';

  const handleReset = useCallback(() => {
    onSearchChange('');
    onZoneChange('all');
    onStatusChange('all');
    onReset?.();
  }, [onSearchChange, onZoneChange, onStatusChange, onReset]);

  return (
    <Card className={className} data-testid="staff-filters">
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name or employee code..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-10"
              data-testid="staff-search-input"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {/* Zone Filter */}
            <Select value={selectedZone} onValueChange={onZoneChange}>
              <SelectTrigger className="w-[160px]" data-testid="staff-zone-filter">
                <SelectValue placeholder="All Zones" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="zone-option-all">
                  All Zones
                </SelectItem>
                {zones.map((zone) => (
                  <SelectItem
                    key={zone.id}
                    value={zone.id}
                    data-testid={`zone-option-${zone.id}`}
                  >
                    {zone.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select
              value={selectedStatus}
              onValueChange={(value) => onStatusChange(value as OnlineStatus | 'all')}
            >
              <SelectTrigger className="w-[140px]" data-testid="staff-status-filter">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="status-option-all">
                  All Status
                </SelectItem>
                <SelectItem value="online" data-testid="status-option-online">
                  🟢 Online
                </SelectItem>
                <SelectItem value="on_task" data-testid="status-option-on_task">
                  🟡 On Task
                </SelectItem>
                <SelectItem value="offline" data-testid="status-option-offline">
                  ⚫ Offline
                </SelectItem>
              </SelectContent>
            </Select>

            {/* Reset Button */}
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={!hasFilters}
              className="gap-2"
              data-testid="staff-filters-reset"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>

            {/* View Mode Toggle */}
            <div className="flex border rounded-lg overflow-hidden">
              <Button
                variant={viewMode === 'table' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('table')}
                className="rounded-none"
                data-testid="view-mode-table"
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'card' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('card')}
                className="rounded-none"
                data-testid="view-mode-card"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

export default StaffFilters;