// src/api/query/hooks.ts

import { useState, useCallback, useMemo, useEffect, createContext, useContext, ReactNode } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import {
  QueryState,
  QueryRequestContextProps,
  initialQueryState,
  PaginationState,
  SortState,
  TableQueryState,
  ID,
} from './types';
import {
  stringifyRequestQuery,
  parseRequestQuery,
  mergeQueryState,
  isNotEmpty,
} from './utils';

/**
 * Hook to manage query state locally
 */
export function useQueryState(
  initialState: Partial<QueryState> = {}
): QueryRequestContextProps {
  const [state, setState] = useState<QueryState>({
    ...initialQueryState,
    ...initialState,
  });

  const updateState = useCallback((updates: Partial<QueryState>) => {
    setState((current) => mergeQueryState(current, updates));
  }, []);

  const resetState = useCallback(() => {
    setState({ ...initialQueryState, ...initialState });
  }, []);

  return { state, updateState, resetState };
}

/**
 * Hook to sync query state with URL search params
 */
export function useQueryStateWithUrl(
  initialState: Partial<QueryState> = {}
): QueryRequestContextProps & { queryString: string } {
  const [, setSearchParams] = useSearchParams();
  const location = useLocation();

  const [state, setState] = useState<QueryState>(() => {
    const urlState = parseRequestQuery(location.search);
    return {
      ...initialQueryState,
      ...initialState,
      ...urlState,
    };
  });

  useEffect(() => {
    const queryString = stringifyRequestQuery(state);
    setSearchParams(new URLSearchParams(queryString), { replace: true });
  }, [state, setSearchParams]);

  const updateState = useCallback((updates: Partial<QueryState>) => {
    setState((current) => mergeQueryState(current, updates));
  }, []);

  const resetState = useCallback(() => {
    setState({ ...initialQueryState, ...initialState });
  }, []);

  const queryString = useMemo(() => stringifyRequestQuery(state), [state]);

  return { state, updateState, resetState, queryString };
}

/**
 * Hook for pagination
 */
export function usePagination(
  initialPage: number = 1,
  initialPerPage: 10 | 30 | 50 | 100 = 30
) {
  const [pagination, setPagination] = useState<PaginationState>({
    page: initialPage,
    items_per_page: initialPerPage,
  });

  const setPage = useCallback((page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);

  const setPerPage = useCallback((perPage: 10 | 30 | 50 | 100) => {
    setPagination((prev) => ({ ...prev, items_per_page: perPage, page: 1 }));
  }, []);

  const nextPage = useCallback(() => {
    setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
  }, []);

  const prevPage = useCallback(() => {
    setPagination((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }));
  }, []);

  const goToFirst = useCallback(() => {
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const goToLast = useCallback((lastPage: number) => {
    setPagination((prev) => ({ ...prev, page: lastPage }));
  }, []);

  const updatePagination = useCallback((updates: Partial<PaginationState>) => {
    setPagination((prev) => ({ ...prev, ...updates }));
  }, []);

  return {
    pagination,
    setPage,
    setPerPage,
    nextPage,
    prevPage,
    goToFirst,
    goToLast,
    updatePagination,
  };
}

/**
 * Hook for sorting
 */
export function useSort(
  initialSort?: string,
  initialOrder: 'asc' | 'desc' = 'asc'
) {
  const [sort, setSortState] = useState<SortState>({
    sort: initialSort,
    order: initialOrder,
  });

  const setSort = useCallback((field: string, order: 'asc' | 'desc' = 'asc') => {
    setSortState({ sort: field, order });
  }, []);

  const toggleSort = useCallback((field: string) => {
    setSortState((prev) => {
      if (prev.sort === field) {
        return { sort: field, order: prev.order === 'asc' ? 'desc' : 'asc' };
      }
      return { sort: field, order: 'asc' };
    });
  }, []);

  const clearSort = useCallback(() => {
    setSortState({});
  }, []);

  return { sort, setSort, toggleSort, clearSort };
}

/**
 * Hook for search with debounce
 */
export function useSearch(
  initialValue: string = '',
  debounceMs: number = 300
) {
  const [searchTerm, setSearchTermState] = useState(initialValue);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(initialValue);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, debounceMs);

    return () => clearTimeout(handler);
  }, [searchTerm, debounceMs]);

  const setSearchTerm = useCallback((term: string) => {
    setSearchTermState(term);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchTermState('');
    setDebouncedSearchTerm('');
  }, []);

  return { searchTerm, debouncedSearchTerm, setSearchTerm, clearSearch };
}

/**
 * Hook for filters
 */
export function useFilters<T extends Record<string, unknown>>(
  initialFilters: T = {} as T
) {
  const [filters, setFiltersState] = useState<T>(initialFilters);

  const setFilter = useCallback((key: keyof T, value: unknown) => {
    setFiltersState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const setFilters = useCallback((newFilters: Partial<T>) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const removeFilter = useCallback((key: keyof T) => {
    setFiltersState((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFiltersState(initialFilters);
  }, []);

  const hasActiveFilters = useMemo(
    () => Object.values(filters).some((v) => isNotEmpty(v)),
    [filters]
  );

  const activeFilterCount = useMemo(
    () => Object.values(filters).filter((v) => isNotEmpty(v)).length,
    [filters]
  );

  return {
    filters,
    setFilter,
    setFilters,
    removeFilter,
    clearFilters,
    hasActiveFilters,
    activeFilterCount,
  };
}

/**
 * Hook for table state (pagination, sort, search, filters, selection)
 */
export function useTableQuery<TFilter extends Record<string, unknown> = Record<string, unknown>>(
  initialState: Partial<TableQueryState> = {}
) {
  const [state, setState] = useState<TableQueryState>({
    page: 1,
    items_per_page: 30,
    selected: [],
    ...initialState,
  });

  // Pagination
  const pagination: PaginationState = {
    page: state.page,
    items_per_page: state.items_per_page,
    total: state.total,
    links: state.links,
    from: state.from,
    to: state.to,
    total_records: state.total_records,
    last_page: state.last_page,
  };

  const setPage = useCallback((page: number) => {
    setState((prev) => ({ ...prev, page }));
  }, []);

  const setPerPage = useCallback((perPage: 10 | 30 | 50 | 100) => {
    setState((prev) => ({ ...prev, items_per_page: perPage, page: 1 }));
  }, []);

  // Sort
  const sort: SortState = {
    sort: state.sort,
    order: state.order,
  };

  const setSort = useCallback((field: string, order: 'asc' | 'desc' = 'asc') => {
    setState((prev) => ({ ...prev, sort: field, order }));
  }, []);

  const toggleSort = useCallback((field: string) => {
    setState((prev) => ({
      ...prev,
      sort: field,
      order: prev.sort === field && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  // Search
  const setSearchTerm = useCallback((search: string) => {
    setState((prev) => ({ ...prev, search, page: 1 }));
  }, []);

  // Filters
  const filters = (state.filter || {}) as TFilter;

  const setFilter = useCallback((key: keyof TFilter, value: unknown) => {
    setState((prev) => ({
      ...prev,
      filter: { ...prev.filter, [key]: value },
      page: 1,
    }));
  }, []);

  const setFilters = useCallback((newFilters: Partial<TFilter>) => {
    setState((prev) => ({
      ...prev,
      filter: { ...prev.filter, ...newFilters },
      page: 1,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setState((prev) => ({ ...prev, filter: {}, page: 1 }));
  }, []);

  const hasActiveFilters = useMemo(
    () => Object.values(filters).some((v) => isNotEmpty(v)),
    [filters]
  );

  // Selection
  const selected = state.selected || [];

  const isSelected = useCallback(
    (id: ID) => selected.includes(id),
    [selected]
  );

  const toggleSelection = useCallback((id: ID) => {
    setState((prev) => {
      const current = prev.selected || [];
      const isCurrentlySelected = current.includes(id);
      return {
        ...prev,
        selected: isCurrentlySelected
          ? current.filter((i) => i !== id)
          : [...current, id],
      };
    });
  }, []);

  const selectAll = useCallback((ids: ID[]) => {
    setState((prev) => ({ ...prev, selected: ids }));
  }, []);

  const clearSelection = useCallback(() => {
    setState((prev) => ({ ...prev, selected: [] }));
  }, []);

  // Query string
  const queryString = useMemo(() => stringifyRequestQuery(state), [state]);

  // Reset
  const resetAll = useCallback(() => {
    setState({
      page: 1,
      items_per_page: 30,
      selected: [],
      ...initialState,
    });
  }, []);

  return {
    state,
    queryString,
    pagination,
    setPage,
    setPerPage,
    sort,
    setSort,
    toggleSort,
    searchTerm: state.search || '',
    setSearchTerm,
    filters,
    setFilter,
    setFilters,
    clearFilters,
    hasActiveFilters,
    selected,
    isSelected,
    toggleSelection,
    selectAll,
    clearSelection,
    resetAll,
  };
}

// Query Context Value Interface
interface QueryContextValue extends QueryRequestContextProps {
  response?: unknown[];
  isLoading: boolean;
  error?: Error;
  refetch: () => void;
  queryString: string;
}

const QueryContext = createContext<QueryContextValue | null>(null);

// Query Provider Props
interface QueryProviderProps {
  children: ReactNode;
  initialState?: Partial<QueryState>;
  fetchFn?: (query: string) => Promise<unknown[]>;
}

/**
 * Query Provider Component
 */
export function QueryProvider({
  children,
  initialState,
  fetchFn,
}: QueryProviderProps) {
  const { state, updateState, resetState } = useQueryState(initialState);
  const [response, setResponse] = useState<unknown[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error>();

  const queryString = useMemo(() => stringifyRequestQuery(state), [state]);

  const refetch = useCallback(async () => {
    if (!fetchFn) return;
    setIsLoading(true);
    setError(undefined);
    try {
      const data = await fetchFn(queryString);
      setResponse(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchFn, queryString]);

  useEffect(() => {
    refetch();
  }, [queryString]);

  return (
    <QueryContext.Provider
      value={{
        state,
        updateState,
        resetState,
        response,
        isLoading,
        error,
        refetch,
        queryString,
      }}
    >
      {children}
    </QueryContext.Provider>
  );
}

/**
 * Hook to use query context
 */
export function useQueryContext(): QueryContextValue {
  const context = useContext(QueryContext);
  if (!context) {
    throw new Error('useQueryContext must be used within a QueryProvider');
  }
  return context;
}
