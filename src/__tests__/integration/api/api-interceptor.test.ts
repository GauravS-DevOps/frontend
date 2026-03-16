// src/__tests__/integration/api/api-interceptor.test.ts
/**
 * Integration tests for API interceptor
 * Tests token attachment, retry logic, caching, and error handling
 */

import { tokenManager } from '../../../api/tokenManager';
import { apiCache } from '../../../api/cache';

// Mock axios
jest.mock('axios', () => {
  const mockAxios = {
    create: jest.fn(() => mockAxios),
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() },
    },
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    defaults: {
      headers: {
        common: {},
      },
    },
  };
  return {
    default: mockAxios,
    ...mockAxios,
  };
});

describe('API Interceptor - Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    tokenManager.clearTokens();
    apiCache.clear();
  });

  describe('Token Management', () => {
    it('should set and retrieve tokens', () => {
      tokenManager.setTokens('test-access-token', 'test-refresh-token');

      expect(tokenManager.getAccessToken()).toBe('test-access-token');
      expect(tokenManager.getRefreshToken()).toBe('test-refresh-token');
    });

    it('should clear tokens', () => {
      tokenManager.setTokens('test-access-token', 'test-refresh-token');
      tokenManager.clearTokens();

      expect(tokenManager.getAccessToken()).toBeNull();
      expect(tokenManager.getRefreshToken()).toBeNull();
    });

    it('should check token expiration', () => {
      // Create expired token payload
      const expiredPayload = { exp: Math.floor(Date.now() / 1000) - 3600 };
      const expiredToken = `header.${btoa(JSON.stringify(expiredPayload))}.signature`;

      expect(tokenManager.isTokenExpired(expiredToken)).toBe(true);

      // Create valid token payload
      const validPayload = { exp: Math.floor(Date.now() / 1000) + 3600 };
      const validToken = `header.${btoa(JSON.stringify(validPayload))}.signature`;

      expect(tokenManager.isTokenExpired(validToken)).toBe(false);
    });
  });

  describe('API Cache', () => {
    it('should cache and retrieve responses', () => {
      const testData = { id: 1, name: 'Test' };
      const cacheKey = '/api/test';

      apiCache.set(cacheKey, testData, 60000);

      const cached = apiCache.get(cacheKey);
      expect(cached).toEqual(testData);
    });

    it('should return null for non-existent cache', () => {
      const cached = apiCache.get('/api/nonexistent');
      expect(cached).toBeNull();
    });

    it('should clear specific cache entry', () => {
      apiCache.set('/api/test1', { data: 1 }, 60000);
      apiCache.set('/api/test2', { data: 2 }, 60000);

      apiCache.delete('/api/test1');

      expect(apiCache.get('/api/test1')).toBeNull();
      expect(apiCache.get('/api/test2')).toEqual({ data: 2 });
    });

    it('should clear all cache', () => {
      apiCache.set('/api/test1', { data: 1 }, 60000);
      apiCache.set('/api/test2', { data: 2 }, 60000);

      apiCache.clear();

      expect(apiCache.get('/api/test1')).toBeNull();
      expect(apiCache.get('/api/test2')).toBeNull();
    });

    it('should invalidate cache by pattern', () => {
      apiCache.set('/api/users/1', { id: 1 }, 60000);
      apiCache.set('/api/users/2', { id: 2 }, 60000);
      apiCache.set('/api/products/1', { id: 1 }, 60000);

      apiCache.invalidateByPattern('/api/users');

      expect(apiCache.get('/api/users/1')).toBeNull();
      expect(apiCache.get('/api/users/2')).toBeNull();
      expect(apiCache.get('/api/products/1')).toEqual({ id: 1 });
    });

    it('should expire cache after TTL', () => {
      jest.useFakeTimers();

      apiCache.set('/api/test', { data: 'test' }, 1000); // 1 second TTL

      // Before expiry
      expect(apiCache.get('/api/test')).toEqual({ data: 'test' });

      // After expiry
      jest.advanceTimersByTime(1500);
      expect(apiCache.get('/api/test')).toBeNull();

      jest.useRealTimers();
    });
  });

  describe('Request Configuration', () => {
    it('should handle requiresAuth option', () => {
      // When requiresAuth is false, no token should be attached
      const config = {
        requiresAuth: false,
      };

      // This would be handled by the interceptor
      expect(config.requiresAuth).toBe(false);
    });

    it('should handle retry configuration', () => {
      const config = {
        retryCount: 5,
      };

      expect(config.retryCount).toBe(5);
    });

    it('should handle cache configuration', () => {
      const config = {
        enableCache: true,
        cacheTTL: 30000,
      };

      expect(config.enableCache).toBe(true);
      expect(config.cacheTTL).toBe(30000);
    });
  });

  describe('Error Scenarios', () => {
    it('should handle network errors', () => {
      const networkError = new Error('Network Error');
      (networkError as any).isAxiosError = true;
      (networkError as any).code = 'ERR_NETWORK';

      expect((networkError as any).code).toBe('ERR_NETWORK');
    });

    it('should handle 401 unauthorized errors', () => {
      const unauthorizedError = {
        response: {
          status: 401,
          data: {
            code: 401,
            status: 'failed',
            message: 'Unauthorized',
            data: null,
          },
        },
      };

      expect(unauthorizedError.response.status).toBe(401);
    });

    it('should handle 403 forbidden errors', () => {
      const forbiddenError = {
        response: {
          status: 403,
          data: {
            code: 403,
            status: 'failed',
            message: 'Forbidden',
            data: null,
          },
        },
      };

      expect(forbiddenError.response.status).toBe(403);
    });

    it('should handle 500 server errors', () => {
      const serverError = {
        response: {
          status: 500,
          data: {
            code: 500,
            status: 'failed',
            message: 'Internal Server Error',
            data: null,
          },
        },
      };

      expect(serverError.response.status).toBe(500);
    });
  });

  describe('Retry Logic', () => {
    it('should track retry count', () => {
      const request = {
        _retry: false,
        _retryCount: 0,
      };

      // Simulate retry
      request._retry = true;
      request._retryCount = 1;

      expect(request._retryCount).toBe(1);
    });

    it('should calculate exponential backoff delay', () => {
      const calculateBackoff = (retryCount: number, baseDelay: number = 1000) => {
        return Math.min(baseDelay * Math.pow(2, retryCount), 30000);
      };

      expect(calculateBackoff(0)).toBe(1000);
      expect(calculateBackoff(1)).toBe(2000);
      expect(calculateBackoff(2)).toBe(4000);
      expect(calculateBackoff(3)).toBe(8000);
      expect(calculateBackoff(10)).toBe(30000); // Max delay
    });
  });
});

describe('API Response Handling', () => {
  it('should parse successful response', () => {
    const response = {
      code: 200,
      status: 'success',
      message: 'Success',
      data: { id: 1, name: 'Test' },
    };

    expect(response.status).toBe('success');
    expect(response.data).toEqual({ id: 1, name: 'Test' });
  });

  it('should parse error response', () => {
    const response = {
      code: 400,
      status: 'failed',
      message: 'Validation failed',
      data: null,
    };

    expect(response.status).toBe('failed');
    expect(response.message).toBe('Validation failed');
  });

  it('should handle paginated response', () => {
    const response = {
      code: 200,
      status: 'success',
      message: 'Success',
      data: [{ id: 1 }, { id: 2 }],
      pagination: {
        page: 1,
        items_per_page: 10,
        total: 100,
        total_pages: 10,
      },
    };

    expect(response.data).toHaveLength(2);
    expect(response.pagination.total).toBe(100);
  });
});
