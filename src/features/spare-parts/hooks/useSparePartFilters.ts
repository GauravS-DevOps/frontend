// features/spare-parts/hooks/useSparePartFilters.ts

import { useState, useMemo } from 'react';
import { SparePart, StockFilter } from '@/types/spare-parts.types';
import { SortConfig } from '@/types/table.types';

export const useSparePartFilters = (spareParts: SparePart[]) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<StockFilter>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  const filteredSpareParts = useMemo(() => {
    let filtered = [...spareParts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (part) =>
          part.part_name.toLowerCase().includes(query) ||
          part.part_code.toLowerCase().includes(query) ||
          part.supplier_name?.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((part) => part.category === categoryFilter);
    }

    // Stock filter
    if (stockFilter !== 'all') {
      filtered = filtered.filter((part) => {
        const current = part.current_stock || 0;
        const min = part.min_stock_level;
        
        switch (stockFilter) {
          case 'in_stock':
            return current > min;
          case 'low_stock':
            return current > 0 && current <= min;
          case 'out_of_stock':
            return current === 0;
          default:
            return true;
        }
      });
    }

    // Sorting
    if (sortConfig) {
      filtered.sort((a, b) => {
        const aValue = (a as any)[sortConfig.sort];
        const bValue = (b as any)[sortConfig.sort];
        
        if (aValue < bValue) return sortConfig.order === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.order === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [spareParts, searchQuery, categoryFilter, stockFilter, sortConfig]);

  return {
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockFilter,
    setStockFilter,
    sortConfig,
    setSortConfig,
    filteredSpareParts,
  };
};