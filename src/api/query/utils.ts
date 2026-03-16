// src/api/query/utils.ts

import qs from 'qs';
import {
  QueryState,
  QueryBuilderOptions,
  AdvancedQueryState,
  AdvancedFilter,
  FilterOperator,
} from './types';

/**
 * Check if a value is not empty
 */
export function isNotEmpty(value: any): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string' && value.trim() === '') return false;
  if (Array.isArray(value) && value.length === 0) return false;
  if (typeof value === 'object' && Object.keys(value).length === 0) return false;
  return true;
}

/**
 * Check if a value is empty
 */
export function isEmpty(value: any): boolean {
  return !isNotEmpty(value);
}

/**
 * Default query builder options
 */
const defaultOptions: QueryBuilderOptions = {
  includeEmpty: false,
  paramSeparator: ';',
  keyValueSeparator: ':',
  encode: true,
  arrayFormat: 'brackets',
  skipNulls: true,
};

/**
 * Stringify query state to URL query string
 * Supports pagination, sorting, search, filters, and custom params (f, q)
 */
export function stringifyRequestQuery(
  state: QueryState,
  options: QueryBuilderOptions = {}
): string {
  const opts = { ...defaultOptions, ...options };

  // Pagination params
  const pagination = qs.stringify(state, {
    filter: ['page', 'items_per_page'],
    skipNulls: opts.skipNulls,
  });

  // Sort params
  const sort = qs.stringify(state, {
    filter: ['sort', 'order'],
    skipNulls: opts.skipNulls,
  });

  // Search param
  const search = isNotEmpty(state.search)
    ? qs.stringify(state, { filter: ['search'], skipNulls: opts.skipNulls })
    : '';

  // Date range params
  const dateRange = qs.stringify(state, {
    filter: ['start_date', 'end_date'],
    skipNulls: opts.skipNulls,
  });

  // Status param
  const status = qs.stringify(state, {
    filter: ['status'],
    skipNulls: opts.skipNulls,
  });

  // Generic filter object - flattened
  const filter = state.filter
    ? Object.entries(state.filter)
        .filter(([, value]) => isNotEmpty(value))
        .map(([key, value]) => {
          if (Array.isArray(value)) {
            return value.map((v) => `${key}[]=${encodeURIComponent(v)}`).join('&');
          }
          return `${key}=${encodeURIComponent(value)}`;
        })
        .join('&')
    : '';

  // Special params
  const _fkey = qs.stringify(state, { filter: ['_fkey'], skipNulls: opts.skipNulls });
  const _level = qs.stringify(state, { filter: ['_level'], skipNulls: opts.skipNulls });
  const name = qs.stringify(state, { filter: ['name'], skipNulls: opts.skipNulls });

  // Build f param (field filters with colon separator)
  const _f =
    state.f && Object.keys(state.f).length > 0
      ? Object.entries(state.f)
          .filter(([, value]) => isNotEmpty(value))
          .map(([key, value]) => `${key}${opts.keyValueSeparator}${value}`)
          .join(opts.paramSeparator)
      : '';

  const final_f =
    state.f && _f && Object.values(state.f).every((o) => o !== undefined) ? `f=${_f}` : '';

  // Build q param (query params with colon separator)
  const _q =
    state.q && Object.keys(state.q).length > 0
      ? Object.entries(state.q)
          .filter(([, value]) => isNotEmpty(value))
          .map(([key, value]) => `${key}${opts.keyValueSeparator}${value}`)
          .join(opts.paramSeparator)
      : '';

  const final_q =
    state.q &&
    Object.keys(state.q).length > 0 &&
    Object.values(state.q).every((o) => o !== undefined)
      ? `q=${_q}`
      : '';

  // Combine all parts
  return [pagination, sort, search, dateRange, status, filter, name, _fkey, _level, final_f, final_q]
    .filter((f) => f !== '')
    .join('&');
}

/**
 * Parse URL query string back to QueryState
 */
export function parseRequestQuery(query: string): QueryState {
  const parsed = qs.parse(query, { ignoreQueryPrefix: true });

  // Parse f param back to object
  if (typeof parsed.f === 'string') {
    const fObj: Record<string, any> = {};
    parsed.f.split(';').forEach((pair) => {
      const [key, value] = pair.split(':');
      if (key && value !== undefined) {
        fObj[key] = value;
      }
    });
    parsed.f = fObj;
  }

  // Parse q param back to object
  if (typeof parsed.q === 'string') {
    const qObj: Record<string, any> = {};
    parsed.q.split(';').forEach((pair) => {
      const [key, value] = pair.split(':');
      if (key && value !== undefined) {
        qObj[key] = value;
      }
    });
    parsed.q = qObj;
  }

  // Convert to proper types
  const result: Partial<QueryState> = {
    page: parsed.page ? Number(parsed.page) : 1,
    items_per_page: parsed.items_per_page ? (Number(parsed.items_per_page) as 10 | 30 | 50 | 100) : 30,
  };

  if (parsed.sort) result.sort = String(parsed.sort);
  if (parsed.order) result.order = parsed.order as 'asc' | 'desc';
  if (parsed.search) result.search = String(parsed.search);
  if (parsed.name) result.name = String(parsed.name);
  if (parsed._fkey) result._fkey = parsed._fkey as any;
  if (parsed._level) result._level = parsed._level as any;
  if (parsed.start_date) result.start_date = String(parsed.start_date);
  if (parsed.end_date) result.end_date = String(parsed.end_date);
  if (parsed.status) result.status = parsed.status as any;
  if (parsed.filter) result.filter = parsed.filter as Record<string, any>;
  if (parsed.f) result.f = parsed.f as Record<string, any>;
  if (parsed.q) result.q = parsed.q as Record<string, any>;

  return result as QueryState;
}

/**
 * Stringify any object to query string
 */
export function stringifyObjectToRequestQuery(
  object: Record<string, any>,
  options: QueryBuilderOptions = {}
): string {
  const opts = { ...defaultOptions, ...options };

  if (!object || typeof object !== 'object') return '';

  const filter = Object.entries(object)
    .filter(([, value]) => isNotEmpty(value))
    .map(([key, value]) => {
      if (Array.isArray(value)) {
        switch (opts.arrayFormat) {
          case 'brackets':
            return value.map((v) => `${key}[]=${encodeURIComponent(v)}`).join('&');
          case 'indices':
            return value.map((v, i) => `${key}[${i}]=${encodeURIComponent(v)}`).join('&');
          case 'repeat':
            return value.map((v) => `${key}=${encodeURIComponent(v)}`).join('&');
          case 'comma':
            return `${key}=${value.map((v) => encodeURIComponent(v)).join(',')}`;
          default:
            return value.map((v) => `${key}[]=${encodeURIComponent(v)}`).join('&');
        }
      }
      if (typeof value === 'object') {
        return qs.stringify({ [key]: value }, { encode: opts.encode });
      }
      return `${key}=${opts.encode ? encodeURIComponent(value) : value}`;
    })
    .join('&');

  return filter;
}

/**
 * Parse query string back to object
 */
export function parseObjectFromQuery(query: string): Record<string, any> {
  return qs.parse(query, { ignoreQueryPrefix: true });
}

/**
 * Build advanced filter query with operators
 */
export function stringifyAdvancedQuery(
  state: AdvancedQueryState,
  options: QueryBuilderOptions = {}
): string {
  const baseQuery = stringifyRequestQuery(state, options);

  if (!state.filters || state.filters.length === 0) {
    return baseQuery;
  }

  // Build filters with operators
  const filterString = state.filters
    .filter((f) => isNotEmpty(f.value) || ['null', 'nnull'].includes(f.operator))
    .map((f, index) => {
      const prefix = index > 0 && f.logic ? `${f.logic}_` : '';
      return `${prefix}${f.field}[${f.operator}]=${encodeFilterValue(f.value, f.operator)}`;
    })
    .join('&');

  return [baseQuery, filterString].filter(Boolean).join('&');
}

/**
 * Encode filter value based on operator
 */
function encodeFilterValue(value: any, operator: FilterOperator): string {
  if (operator === 'null' || operator === 'nnull') {
    return '1';
  }
  if (operator === 'in' || operator === 'nin') {
    if (Array.isArray(value)) {
      return value.map((v) => encodeURIComponent(v)).join(',');
    }
  }
  if (operator === 'between') {
    if (Array.isArray(value) && value.length === 2) {
      return `${encodeURIComponent(value[0])},${encodeURIComponent(value[1])}`;
    }
  }
  return encodeURIComponent(value);
}

/**
 * Parse advanced filter query back to state
 */
export function parseAdvancedQuery(query: string): AdvancedQueryState {
  const baseState = parseRequestQuery(query) as AdvancedQueryState;
  const parsed = qs.parse(query, { ignoreQueryPrefix: true });

  const filters: AdvancedFilter[] = [];
  const operatorRegex = /^(and_|or_)?(\w+)\[(\w+)\]$/;

  Object.entries(parsed).forEach(([key, value]) => {
    const match = key.match(operatorRegex);
    if (match) {
      const [, logicPrefix, field, operator] = match;
      filters.push({
        field,
        operator: operator as FilterOperator,
        value: decodeFilterValue(value as string, operator as FilterOperator),
        logic: logicPrefix ? (logicPrefix.replace('_', '') as 'and' | 'or') : undefined,
      });
    }
  });

  if (filters.length > 0) {
    baseState.filters = filters;
  }

  return baseState;
}

/**
 * Decode filter value based on operator
 */
function decodeFilterValue(value: string, operator: FilterOperator): any {
  if (operator === 'null' || operator === 'nnull') {
    return value === '1';
  }
  if (operator === 'in' || operator === 'nin' || operator === 'between') {
    return value.split(',').map(decodeURIComponent);
  }
  return decodeURIComponent(value);
}

/**
 * Merge query states
 */
export function mergeQueryState(
  current: QueryState,
  updates: Partial<QueryState>
): QueryState {
  return {
    ...current,
    ...updates,
    filter: updates.filter !== undefined 
      ? { ...current.filter, ...updates.filter } 
      : current.filter,
    f: updates.f !== undefined ? { ...current.f, ...updates.f } : current.f,
    q: updates.q !== undefined ? { ...current.q, ...updates.q } : current.q,
  };
}

/**
 * Reset specific parts of query state
 */
export function resetQueryState(
  current: QueryState,
  keysToReset: (keyof QueryState)[]
): QueryState {
  const reset = { ...current };
  keysToReset.forEach((key) => {
    delete reset[key];
  });
  return reset;
}

/**
 * Build URL with query params
 */
export function buildUrlWithQuery(baseUrl: string, state: QueryState): string {
  const query = stringifyRequestQuery(state);
  if (!query) return baseUrl;
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}${query}`;
}

/**
 * Extract query from URL
 */
export function extractQueryFromUrl(url: string): QueryState {
  const queryStart = url.indexOf('?');
  if (queryStart === -1) return {} as QueryState;
  return parseRequestQuery(url.substring(queryStart + 1));
}

/**
 * Create a query builder with chaining support
 */
export function createQueryBuilder(initialState: Partial<QueryState> = {}) {
  let state: QueryState = { page: 1, items_per_page: 30, ...initialState };

  return {
    page(page: number) {
      state.page = page;
      return this;
    },
    
    perPage(perPage: 10 | 30 | 50 | 100) {
      state.items_per_page = perPage;
      return this;
    },
    
    sortBy(field: string, order: 'asc' | 'desc' = 'asc') {
      state.sort = field;
      state.order = order;
      return this;
    },
    
    search(term: string) {
      state.search = term;
      return this;
    },
    
    filter(key: string, value: any) {
      if (!state.filter) state.filter = {};
      state.filter[key] = value;
      return this;
    },
    
    filters(filters: Record<string, any>) {
      state.filter = { ...state.filter, ...filters };
      return this;
    },
    
    f(key: string, value: any) {
      if (!state.f) state.f = {};
      state.f[key] = value;
      return this;
    },
    
    q(key: string, value: any) {
      if (!state.q) state.q = {};
      state.q[key] = value;
      return this;
    },
    
    dateRange(startDate: string, endDate: string) {
      state.start_date = startDate;
      state.end_date = endDate;
      return this;
    },
    
    status(status: string | number | boolean) {
      state.status = status;
      return this;
    },
    
    fkey(fkey: string | number) {
      state._fkey = fkey;
      return this;
    },
    
    level(level: string | number) {
      state._level = level;
      return this;
    },
    
    name(name: string) {
      state.name = name;
      return this;
    },
    
    reset() {
      state = { page: 1, items_per_page: 30 };
      return this;
    },
    
    getState(): QueryState {
      return { ...state };
    },
    
    build(): string {
      return stringifyRequestQuery(state);
    },
    
    buildUrl(baseUrl: string): string {
      return buildUrlWithQuery(baseUrl, state);
    },
  };
}

/**
 * Create a typed query builder for specific API endpoints
 */
export function createTypedQueryBuilder<T extends Record<string, any>>(
  defaultFilters: Partial<T> = {}
) {
  return createQueryBuilder({ filter: defaultFilters });
}
