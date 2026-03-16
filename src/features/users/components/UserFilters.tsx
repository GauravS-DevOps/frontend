// features/users/components/UserFilters.tsx

import { memo, useCallback } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ROLE_OPTIONS } from '../users.config';
import { UserFilterTab } from '../users.types';
import { cn } from '@/lib/utils';

interface UserFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  roleFilter: string;
  onRoleFilterChange: (role: string) => void;
  statusFilter: UserFilterTab;
  onStatusFilterChange: (status: UserFilterTab) => void;
  onReset: () => void;
  className?: string;
}

export const UserFilters = memo(function UserFilters({
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  statusFilter,
  onStatusFilterChange,
  onReset,
  className,
}: UserFiltersProps) {
  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onSearchChange(e.target.value);
    },
    [onSearchChange]
  );

  const hasFilters = searchQuery || roleFilter !== 'all' || statusFilter !== 'all';

  return (
    <div
      className={cn(
        'bg-card border border-border rounded-xl p-4',
        className
      )}
      data-testid="user-filters"
    >
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, email, phone, or code..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-10"
            data-testid="user-search-input"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {/* Role Filter */}
          <Select
            value={roleFilter}
            onValueChange={onRoleFilterChange}
          >
            <SelectTrigger
              className="w-[180px]"
              data-testid="user-role-filter"
            >
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" data-testid="role-option-all">
                All Roles
              </SelectItem>
              {ROLE_OPTIONS.map((role) => (
                <SelectItem
                  key={role.value}
                  value={role.value}
                  data-testid={`role-option-${role.value}`}
                >
                  {role.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Status Filter */}
          <Select
            value={statusFilter}
            onValueChange={(value) => onStatusFilterChange(value as UserFilterTab)}
          >
            <SelectTrigger
              className="w-[150px]"
              data-testid="user-status-filter"
            >
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" data-testid="status-option-all">
                All Status
              </SelectItem>
              <SelectItem value="active" data-testid="status-option-active">
                Active
              </SelectItem>
              <SelectItem value="inactive" data-testid="status-option-inactive">
                Inactive
              </SelectItem>
              <SelectItem value="suspended" data-testid="status-option-suspended">
                Suspended
              </SelectItem>
            </SelectContent>
          </Select>

          {/* Reset Button */}
          <Button
            variant="outline"
            onClick={onReset}
            disabled={!hasFilters}
            className="gap-2"
            data-testid="user-filters-reset"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
});

export default UserFilters;