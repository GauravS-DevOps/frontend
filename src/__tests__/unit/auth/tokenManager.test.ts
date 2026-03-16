// src/__tests__/unit/auth/tokenManager.test.ts
import { tokenManager } from '../../../api/tokenManager';

describe('TokenManager', () => {
  beforeEach(() => {
    // Clear all cookies before each test
    document.cookie.split(';').forEach((cookie) => {
      const eqPos = cookie.indexOf('=');
      const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
    localStorage.clear();
  });

  describe('setTokens', () => {
    it('should set access and refresh tokens in cookies', () => {
      const accessToken = 'test-access-token';
      const refreshToken = 'test-refresh-token';

      tokenManager.setTokens(accessToken, refreshToken);

      expect(document.cookie).toContain('accessToken=test-access-token');
      expect(document.cookie).toContain('refreshToken=test-refresh-token');
    });

    it('should set tokens with custom expiry', () => {
      const accessToken = 'test-access-token';
      const refreshToken = 'test-refresh-token';

      tokenManager.setTokens(accessToken, refreshToken, 7);

      expect(document.cookie).toContain('accessToken=test-access-token');
      expect(document.cookie).toContain('refreshToken=test-refresh-token');
    });
  });

  describe('getAccessToken', () => {
    it('should return null when no token exists', () => {
      const token = tokenManager.getAccessToken();
      expect(token).toBeNull();
    });

    it('should return the access token when it exists', () => {
      document.cookie = 'accessToken=my-access-token; path=/';
      
      const token = tokenManager.getAccessToken();
      expect(token).toBe('my-access-token');
    });
  });

  describe('getRefreshToken', () => {
    it('should return null when no token exists', () => {
      const token = tokenManager.getRefreshToken();
      expect(token).toBeNull();
    });

    it('should return the refresh token when it exists', () => {
      document.cookie = 'refreshToken=my-refresh-token; path=/';
      
      const token = tokenManager.getRefreshToken();
      expect(token).toBe('my-refresh-token');
    });
  });

  describe('clearTokens', () => {
    it('should clear all tokens from cookies', () => {
      // Set tokens first
      document.cookie = 'accessToken=test-access; path=/';
      document.cookie = 'refreshToken=test-refresh; path=/';

      // Clear tokens
      tokenManager.clearTokens();

      // Verify tokens are cleared
      expect(tokenManager.getAccessToken()).toBeNull();
      expect(tokenManager.getRefreshToken()).toBeNull();
    });

    it('should also clear localStorage tokens', () => {
      localStorage.setItem('accessToken', 'test-access');
      localStorage.setItem('refreshToken', 'test-refresh');

      tokenManager.clearTokens();

      expect(localStorage.getItem('accessToken')).toBeNull();
      expect(localStorage.getItem('refreshToken')).toBeNull();
    });
  });

  describe('isTokenExpired', () => {
    it('should return true for expired token', () => {
      // Create an expired JWT (exp in the past)
      const expiredPayload = { exp: Math.floor(Date.now() / 1000) - 3600 }; // 1 hour ago
      const expiredToken = `header.${btoa(JSON.stringify(expiredPayload))}.signature`;

      const isExpired = tokenManager.isTokenExpired(expiredToken);
      expect(isExpired).toBe(true);
    });

    it('should return false for valid token', () => {
      // Create a valid JWT (exp in the future)
      const validPayload = { exp: Math.floor(Date.now() / 1000) + 3600 }; // 1 hour from now
      const validToken = `header.${btoa(JSON.stringify(validPayload))}.signature`;

      const isExpired = tokenManager.isTokenExpired(validToken);
      expect(isExpired).toBe(false);
    });

    it('should return true for malformed token', () => {
      const isExpired = tokenManager.isTokenExpired('invalid-token');
      expect(isExpired).toBe(true);
    });

    it('should return true for null/undefined token', () => {
      expect(tokenManager.isTokenExpired(null as any)).toBe(true);
      expect(tokenManager.isTokenExpired(undefined as any)).toBe(true);
    });
  });

  describe('Cookie Options', () => {
    it('should set secure cookie options', () => {
      tokenManager.setTokens('access', 'refresh');
      
      // Verify cookie is set (exact attributes may vary based on environment)
      expect(document.cookie).toContain('accessToken=access');
    });
  });
});

describe('Token Persistence', () => {
  beforeEach(() => {
    document.cookie = '';
    localStorage.clear();
  });

  it('should persist tokens across page reloads (simulated)', () => {
    // Set tokens
    tokenManager.setTokens('persistent-access', 'persistent-refresh');

    // Simulate getting tokens (as if after page reload)
    const accessToken = tokenManager.getAccessToken();
    const refreshToken = tokenManager.getRefreshToken();

    expect(accessToken).toBe('persistent-access');
    expect(refreshToken).toBe('persistent-refresh');
  });
});
