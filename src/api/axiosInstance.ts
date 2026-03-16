import axios, { AxiosError, AxiosResponse } from 'axios';
import { apiCache } from './cache';
import { API_ENDPOINTS } from './endpoints';
import { tokenManager } from './tokenManager';
import {
  ApiConfig,
  ApiResponse,
  CustomAxiosRequestConfig,
  ExtendedInternalAxiosRequestConfig,
  TokenResponse,
} from './types';

// Default configuration
const DEFAULT_CONFIG: ApiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://dam-dev.energymarketplace.in/dam-backend/api',
  defaultTimeout: 30000,
  defaultRetryCount: 3,
  defaultCacheTTL: 5 * 60 * 1000, // 5 minutes
};

/**
 * Create and configure axios instance with interceptors
 */
function createApiInstance(config: ApiConfig = DEFAULT_CONFIG) {
  const api = axios.create({
    baseURL: config.baseURL,
    timeout: config.defaultTimeout,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Flag to prevent multiple token refresh attempts
  let isRefreshing = false;
  let failedQueue: Array<{
    resolve: (value?: unknown) => void;
    reject: (reason?: unknown) => void;
  }> = [];

  // Process queued requests after token refresh
  const processQueue = (error: Error | null, token: string | null = null) => {
    failedQueue.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else {
        prom.resolve(token);
      }
    });
    failedQueue = [];
  };

  // ============================================
  // REQUEST INTERCEPTOR
  // ============================================
  api.interceptors.request.use(
    (requestConfig: ExtendedInternalAxiosRequestConfig) => {
      // Check if this request requires authentication
      const requiresAuth = requestConfig.requiresAuth !== false; // Default: true

      if (requiresAuth) {
        const accessToken = tokenManager.getAccessToken();
        if (accessToken) {
          requestConfig.headers.Authorization = `Bearer ${accessToken}`;
        }
      }

      // Check cache for GET requests if caching is enabled
      if (requestConfig.method?.toUpperCase() === 'GET' && requestConfig.enableCache) {
        const cacheKey = apiCache.generateKey(
          requestConfig.method,
          requestConfig.url || '',
          requestConfig.params
        );
        const cachedData = apiCache.get(cacheKey);
        
        if (cachedData) {
          // Return cached data by canceling request and returning cached response
          requestConfig.adapter = () => {
            return Promise.resolve({
              data: cachedData,
              status: 200,
              statusText: 'OK (from cache)',
              headers: {},
              config: requestConfig,
            });
          };
        }
      }

      return requestConfig;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // ============================================
  // RESPONSE INTERCEPTOR
  // ============================================
  api.interceptors.response.use(
    (response: AxiosResponse) => {
      const requestConfig = response.config as ExtendedInternalAxiosRequestConfig;

      // Cache GET responses if caching is enabled
      if (
        requestConfig.method?.toUpperCase() === 'GET' &&
        requestConfig.enableCache &&
        response.status === 200
      ) {
        const cacheKey = apiCache.generateKey(
          requestConfig.method,
          requestConfig.url || '',
          requestConfig.params
        );
        const ttl = requestConfig.cacheTTL || config.defaultCacheTTL || 5 * 60 * 1000;
        apiCache.set(cacheKey, response.data, ttl);
      }

      return response;
    },
    async (error: AxiosError) => {
      const originalRequest = error.config as ExtendedInternalAxiosRequestConfig;

      if (!originalRequest) {
        return Promise.reject(error);
      }

      // ============================================
      // RETRY LOGIC
      // ============================================
      const maxRetries = originalRequest.retryCount ?? config.defaultRetryCount ?? 3;
      const currentAttempt = originalRequest._retryAttempt || 0;

      // Handle 401 Unauthorized - Token refresh
      if (error.response?.status === 401 && !originalRequest._retry) {
        const requestUrl = originalRequest.url || '';

        // Don't retry refresh or logout endpoints
        if (
          requestUrl.includes(API_ENDPOINTS.AUTH.REFRESH) ||
          requestUrl.includes(API_ENDPOINTS.AUTH.LOGOUT)
        ) {
          // Clear tokens and redirect to login
          tokenManager.clearAll();
          localStorage.clear();
          window.location.replace('/auth/login');
          return Promise.reject(error);
        }

        // If already refreshing, queue this request
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return api(originalRequest);
            })
            .catch((err) => {
              return Promise.reject(err);
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const refreshToken = tokenManager.getRefreshToken();

          if (!refreshToken) {
            throw new Error('No refresh token available');
          }

          // Call refresh token endpoint
          const refreshResponse = await axios.post<ApiResponse<TokenResponse>>(
            `${config.baseURL}${API_ENDPOINTS.AUTH.REFRESH}`,
            { refreshToken },
            { headers: { 'Content-Type': 'application/json' } }
          );

          const newAccessToken = refreshResponse.data?.data?.tokens?.access?.token;
          const newRefreshToken = refreshResponse.data?.data?.tokens?.refresh?.token;

          if (!newAccessToken) {
            throw new Error('No access token in refresh response');
          }

          // Store new tokens
          tokenManager.setTokens(newAccessToken, newRefreshToken || refreshToken);

          // Update default header
          api.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          // Process queued requests
          processQueue(null, newAccessToken);

          // Retry original request
          return api(originalRequest);
        } catch (refreshError) {
          // Refresh failed - clear tokens and redirect
          processQueue(refreshError as Error, null);
          tokenManager.clearAll();
          localStorage.clear();
          window.location.replace('/auth/login');
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      // Handle other retryable errors (5xx, network errors)
      if (
        currentAttempt < maxRetries &&
        (error.response?.status === undefined || // Network error
          error.response?.status >= 500) // Server error
      ) {
        originalRequest._retryAttempt = currentAttempt + 1;

        // Exponential backoff delay
        const delay = Math.min(1000 * Math.pow(2, currentAttempt), 10000);

        await new Promise((resolve) => setTimeout(resolve, delay));

        console.log(
          `Retrying request (attempt ${currentAttempt + 1}/${maxRetries}):`,
          originalRequest.url
        );

        return api(originalRequest);
      }

      return Promise.reject(error);
    }
  );

  return api;
}

// Create and export the API instance
export const api = createApiInstance();

// ============================================
// TYPED REQUEST METHODS
// ============================================

/**
 * GET request with typed response
 */
export async function apiGet<T>(
  url: string,
  config?: CustomAxiosRequestConfig
): Promise<ApiResponse<T>> {
  const response = await api.get<ApiResponse<T>>(url, config);
  return response.data;
}

/**
 * POST request with typed response
 */
export async function apiPost<T, D = unknown>(
  url: string,
  data?: D,
  config?: CustomAxiosRequestConfig
): Promise<ApiResponse<T>> {
  const response = await api.post<ApiResponse<T>>(url, data, config);
  return response.data;
}

/**
 * PUT request with typed response
 */
export async function apiPut<T, D = unknown>(
  url: string,
  data?: D,
  config?: CustomAxiosRequestConfig
): Promise<ApiResponse<T>> {
  const response = await api.put<ApiResponse<T>>(url, data, config);
  return response.data;
}

/**
 * PATCH request with typed response
 */
export async function apiPatch<T, D = unknown>(
  url: string,
  data?: D,
  config?: CustomAxiosRequestConfig
): Promise<ApiResponse<T>> {
  const response = await api.patch<ApiResponse<T>>(url, data, config);
  return response.data;
}

/**
 * DELETE request with typed response
 */
export async function apiDelete<T>(
  url: string,
  config?: CustomAxiosRequestConfig
): Promise<ApiResponse<T>> {
  const response = await api.delete<ApiResponse<T>>(url, config);
  return response.data;
}

export default api;
