import { AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';

// Your existing API Response interface
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  status?: 'success' | 'failed';
  success?: boolean
}

// Extended request config with custom options
export interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  // Whether this request requires authentication (JWT token)
  requiresAuth?: boolean;
  // Number of retry attempts for failed requests
  retryCount?: number;
  // Whether to cache this request's response
  enableCache?: boolean;
  // Cache TTL in milliseconds (default: 5 minutes)
  cacheTTL?: number;
  // Internal: tracks retry attempts
  _retry?: boolean;
  // Internal: current retry count
  _retryAttempt?: number;
}

// Extended internal axios request config
export interface ExtendedInternalAxiosRequestConfig extends InternalAxiosRequestConfig {
  requiresAuth?: boolean;
  retryCount?: number;
  enableCache?: boolean;
  cacheTTL?: number;
  _retry?: boolean;
  _retryAttempt?: number;
}

// Token response structure from refresh endpoint
export interface TokenResponse {
  tokens: {
    access: {
      token: string;
      expires: string;
    };
    refresh: {
      token: string;
      expires: string;
    };
  };
}

// Cache entry structure
export interface CacheEntry<T = unknown> {
  data: T;
  timestamp: number;
  ttl: number;
}

// API configuration
export interface ApiConfig {
  baseURL: string;
  defaultTimeout?: number;
  defaultRetryCount?: number;
  defaultCacheTTL?: number;
  tokenCookieName?: string;
  refreshTokenCookieName?: string;
}

export interface PaginationInfo {
  total_records?: any;
  page: number;
  items_per_page: number;
  total_pages?: number;
}

export interface PaginationatedData<T> {
  data: T[],
  pagination: PaginationInfo
}
