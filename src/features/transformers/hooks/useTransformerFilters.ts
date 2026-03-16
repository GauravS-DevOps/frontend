import { useState, useMemo } from 'react';
import { Transformer, TransformerFilters } from '../transformers.types';

export const useTransformerFilters = (transformers: Transformer[]) => {
  const [filters, setFilters] = useState<TransformerFilters>({
    searchQuery: '',
    healthFilter: 'all',
    locationFilter: 'all',
    capacityFilter: 'all',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Get unique capacities
  const uniqueCapacities = useMemo(() => {
    const caps = new Set(transformers.map(t => t.capacity).filter(Boolean));
    return Array.from(caps).sort();
  }, [transformers]);

  // Filter transformers
  const filteredTransformers = useMemo(() => {
    return transformers.filter(transformer => {
      // Search filter
      const matchesSearch = !filters.searchQuery || 
        transformer.name?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        transformer.code?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        transformer.systemCode?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        transformer.serialNumber?.toLowerCase().includes(filters.searchQuery.toLowerCase());

      // Health filter
      let matchesHealth = true;
      if (filters.healthFilter === 'healthy') {
        matchesHealth = (transformer.health || 0) >= 80;
      } else if (filters.healthFilter === 'warning') {
        matchesHealth = (transformer.health || 0) >= 50 && (transformer.health || 0) < 80;
      } else if (filters.healthFilter === 'critical') {
        matchesHealth = (transformer.health || 0) < 50;
      }

      // Location filter
      let matchesLocation = true;
      if (filters.locationFilter === 'warehouse') {
        matchesLocation = !!transformer.warehouseId;
      } else if (filters.locationFilter === 'field') {
        matchesLocation = !transformer.warehouseId;
      }

      // Capacity filter
      const matchesCapacity = filters.capacityFilter === 'all' || transformer.capacity === filters.capacityFilter;

      return matchesSearch && matchesHealth && matchesLocation && matchesCapacity;
    });
  }, [transformers, filters]);

  // Paginate
  const paginatedTransformers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTransformers.slice(start, start + itemsPerPage);
  }, [filteredTransformers, currentPage, itemsPerPage]);

  const pagination = {
    page: currentPage,
    items_per_page: itemsPerPage,
    total_records: filteredTransformers.length,
    total_pages: Math.ceil(filteredTransformers.length / itemsPerPage)
  };

  const handlePageChange = (page: number, perPage: number) => {
    setCurrentPage(page);
    setItemsPerPage(perPage);
  };

  const updateFilter = (key: keyof TransformerFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page
  };

  const clearFilters = () => {
    setFilters({
      searchQuery: '',
      healthFilter: 'all',
      locationFilter: 'all',
      capacityFilter: 'all',
    });
    setCurrentPage(1);
  };

  const hasActiveFilters = filters.searchQuery || 
    filters.healthFilter !== 'all' || 
    filters.locationFilter !== 'all' || 
    filters.capacityFilter !== 'all';

  return {
    filters,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    uniqueCapacities,
    filteredTransformers,
    paginatedTransformers,
    pagination,
    handlePageChange,
  };
};