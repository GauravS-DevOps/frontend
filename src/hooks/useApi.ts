import { useState, useCallback } from 'react';
import { AxiosError } from 'axios';
import { api, ApiResponse, CustomAxiosRequestConfig } from '@/api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
  execute: () => Promise<void>;
  reset: () => void;
}

/**
 * Custom hook for making API requests with loading and error states
 */
export function useApi<T>(
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  url: string,
  body?: unknown,
  config?: CustomAxiosRequestConfig
): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      let response;
      switch (method) {
        case 'get':
          response = await api.get<ApiResponse<T>>(url, config);
          break;
        case 'post':
          response = await api.post<ApiResponse<T>>(url, body, config);
          break;
        case 'put':
          response = await api.put<ApiResponse<T>>(url, body, config);
          break;
        case 'patch':
          response = await api.patch<ApiResponse<T>>(url, body, config);
          break;
        case 'delete':
          response = await api.delete<ApiResponse<T>>(url, config);
          break;
      }

      setState({
        data: response.data.data,
        loading: false,
        error: null,
      });
    } catch (err) {
      const error = err as AxiosError<ApiResponse<null>>;
      setState({
        data: null,
        loading: false,
        error: error.response?.data?.message || error.message || 'An error occurred',
      });
    }
  }, [method, url, body, config]);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}

/**
 * Hook for lazy API calls (execute manually)
 */
export function useLazyApi<T, D = unknown>(
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  url: string,
  config?: CustomAxiosRequestConfig
) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (body?: D, overrideUrl?: string) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const targetUrl = overrideUrl || url;
        let response;

        switch (method) {
          case 'get':
            response = await api.get<ApiResponse<T>>(targetUrl, config);
            break;
          case 'post':
            response = await api.post<ApiResponse<T>>(targetUrl, body, config);
            break;
          case 'put':
            response = await api.put<ApiResponse<T>>(targetUrl, body, config);
            break;
          case 'patch':
            response = await api.patch<ApiResponse<T>>(targetUrl, body, config);
            break;
          case 'delete':
            response = await api.delete<ApiResponse<T>>(targetUrl, config);
            break;
        }

        const result = response.data.data;
        setState({
          data: result,
          loading: false,
          error: null,
        });
        return result;
      } catch (err) {
        const error = err as AxiosError<ApiResponse<null>>;
        const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
        setState({
          data: null,
          loading: false,
          error: errorMessage,
        });
        throw error;
      }
    },
    [method, url, config]
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}
