import { Search, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TransformerFilters as FiltersType } from '../transformers.types';

interface TransformerFiltersProps {
  filters: FiltersType;
  onFilterChange: (key: keyof FiltersType, value: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  uniqueCapacities: string[];
  totalTransformers: number;
  filteredCount: number;
}

export const TransformerFilters = ({
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters,
  uniqueCapacities,
  totalTransformers,
  filteredCount,
}: TransformerFiltersProps) => {
  return (
    <Card data-testid="transformer-filters">
      <CardContent className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              data-testid="search-input"
              placeholder="Search by name, code, serial number..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange('searchQuery', e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Select value={filters.healthFilter} onValueChange={(v) => onFilterChange('healthFilter', v)}>
              <SelectTrigger className="w-[140px]" data-testid="health-filter">
                <SelectValue placeholder="Health" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Health</SelectItem>
                <SelectItem value="healthy">Healthy (≥80%)</SelectItem>
                <SelectItem value="warning">Warning (50-79%)</SelectItem>
                <SelectItem value="critical">Critical (&lt;50%)</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.locationFilter} onValueChange={(v) => onFilterChange('locationFilter', v)}>
              <SelectTrigger className="w-[140px]" data-testid="location-filter">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="warehouse">In Warehouse</SelectItem>
                <SelectItem value="field">In Field</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.capacityFilter} onValueChange={(v) => onFilterChange('capacityFilter', v)}>
              <SelectTrigger className="w-[140px]" data-testid="capacity-filter">
                <SelectValue placeholder="Capacity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Capacities</SelectItem>
                {uniqueCapacities.map(cap => (
                  <SelectItem key={cap} value={cap!}>{cap} KVA</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={onClearFilters} data-testid="clear-filters-btn">
                <Filter className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            )}
          </div>
        </div>
        {hasActiveFilters && (
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground" data-testid="filter-results">
            <span>Showing {filteredCount} of {totalTransformers} transformers</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};