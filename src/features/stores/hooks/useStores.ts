import { useState, useMemo, useCallback } from 'react';
import dayjs from 'dayjs';
import { Store, StoreFormData } from '@/types/store.types';
import { PaginationData, SortConfig } from '@/types/common.types';
import { mockStores } from '@/mocks/store.mock.service';

type FilterActive = 'all' | 'active' | 'inactive';

export function useStores() {
  const [stores, setStores] = useState<Store[]>(mockStores);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterActive, setFilterActive] = useState<FilterActive>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: mockStores.length,
    total_pages: Math.ceil(mockStores.length / 10),
  });

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Filter and sort stores
  const filteredStores = useMemo(() => {
    let result = stores.filter((store) => {
      const matchesSearch =
        store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.location?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesFilter =
        filterActive === 'all' ||
        (filterActive === 'active' && store.is_active) ||
        (filterActive === 'inactive' && !store.is_active);

      return matchesSearch && matchesFilter;
    });

    // Sort
    if (sortConfig) {
      result = [...result].sort((a, b) => {
        const aValue = (a as unknown as Record<string, unknown>)[sortConfig.sort];
        const bValue = (b as unknown as Record<string, unknown>)[sortConfig.sort];

        if (aValue === bValue) return 0;
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        const comparison = aValue < bValue ? -1 : 1;
        return sortConfig.order === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }, [stores, searchQuery, filterActive, sortConfig]);

  // Paginated stores
  const paginatedStores = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    const end = start + pagination.items_per_page;
    return filteredStores.slice(start, end);
  }, [filteredStores, pagination.page, pagination.items_per_page]);

  // Stats
  const stats = useMemo(
    () => ({
      total: stores.length,
      active: stores.filter((s) => s.is_active).length,
      capacity: stores.reduce((acc, s) => acc + (s.capacity_units || 0), 0),
    }),
    [stores]
  );

  // Handlers
  const handlePageChange = useCallback(
    (page: number, itemsPerPage: number) => {
      setPagination((prev) => ({
        ...prev,
        page,
        items_per_page: itemsPerPage,
        total_records: filteredStores.length,
        total_pages: Math.ceil(filteredStores.length / itemsPerPage),
      }));
    },
    [filteredStores.length]
  );

  const handleCreateStore = useCallback(async (data: StoreFormData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newStore: Store = {
      id: crypto.randomUUID(),
      ...data,
      created_at: dayjs().toISOString(),
      updated_at: dayjs().toISOString(),
    };

    setStores((prev) => [newStore, ...prev]);
    setIsLoading(false);
    setIsModalOpen(false);
  }, []);

  const handleDeleteStore = useCallback((store: Store) => {
    if (confirm(`Are you sure you want to delete "${store.name}"?`)) {
      setStores((prev) => prev.filter((s) => s.id !== store.id));
    }
  }, []);

  const handleRefresh = useCallback(() => {
    setStores([...mockStores]);
    setSearchQuery('');
    setFilterActive('all');
    setSortConfig(null);
    setPagination({
      page: 1,
      items_per_page: 10,
      total_records: mockStores.length,
      total_pages: Math.ceil(mockStores.length / 10),
    });
  }, []);

  return {
    // Data
    stores,
    filteredStores,
    paginatedStores,
    stats,

    // Filters
    searchQuery,
    setSearchQuery,
    filterActive,
    setFilterActive,
    sortConfig,
    setSortConfig,
    pagination,
    setPagination,
    handlePageChange,

    // Modal
    isModalOpen,
    setIsModalOpen,
    isLoading,

    // Handlers
    handleCreateStore,
    handleDeleteStore,
    handleRefresh,
  };
}