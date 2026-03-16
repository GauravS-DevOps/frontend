import Cookies from 'js-cookie';

/**
 * Token Manager - Handles JWT tokens in cookies
 * You can modify this to use localStorage if preferred
 */
class TokenManager {
  private accessTokenKey: string = 'accessToken';
  private refreshTokenKey: string = 'refreshToken';

  constructor(accessTokenKey?: string, refreshTokenKey?: string) {
    if (accessTokenKey) this.accessTokenKey = accessTokenKey;
    if (refreshTokenKey) this.refreshTokenKey = refreshTokenKey;
  }

  /**
   * Get access token from cookies
   */
  getAccessToken(): string | undefined {
    return Cookies.get(this.accessTokenKey);
  }

  /**
   * Get refresh token from cookies
   */
  getRefreshToken(): string | undefined {
    return Cookies.get(this.refreshTokenKey);
  }

  /**
   * Set access token in cookies
   * @param token - The JWT access token
   * @param expiresInDays - Token expiry in days (default: 1 day)
   */
  setAccessToken(token: string, expiresInDays: number = 1): void {
    Cookies.set(this.accessTokenKey, token, {
      expires: expiresInDays,
      secure: window.location.protocol === 'https:',
      sameSite: 'strict',
    });
  }

  /**
   * Set refresh token in cookies
   * @param token - The JWT refresh token
   * @param expiresInDays - Token expiry in days (default: 7 days)
   */
  setRefreshToken(token: string, expiresInDays: number = 7): void {
    Cookies.set(this.refreshTokenKey, token, {
      expires: expiresInDays,
      secure: window.location.protocol === 'https:',
      sameSite: 'strict',
    });
  }

  /**
   * Set both tokens at once
   */
  setTokens(accessToken: string, refreshToken: string, accessExpiresInDays: number = 1, refreshExpiresInDays: number = 7): void {
    this.setAccessToken(accessToken, accessExpiresInDays);
    this.setRefreshToken(refreshToken, refreshExpiresInDays);
  }

  /**
   * Clear access token
   */
  clearAccessToken(): void {
    Cookies.remove(this.accessTokenKey);
  }

  /**
   * Clear refresh token
   */
  clearRefreshToken(): void {
    Cookies.remove(this.refreshTokenKey);
  }

  /**
   * Clear all tokens
   */
  clearAll(): void {
    this.clearAccessToken();
    this.clearRefreshToken();
  }

  /**
   * Check if user has a valid access token
   */
  hasAccessToken(): boolean {
    return !!this.getAccessToken();
  }

  /**
   * Check if user has a refresh token
   */
  hasRefreshToken(): boolean {
    return !!this.getRefreshToken();
  }

  /**
   * Parse JWT token to get payload (without verification)
   */
  parseToken(token: string): Record<string, unknown> | null {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch {
      return null;
    }
  }

  /**
   * Check if access token is expired
   */
  isAccessTokenExpired(): boolean {
    const token = this.getAccessToken();
    if (!token) return true;

    const payload = this.parseToken(token);
    if (!payload || !payload.exp) return true;

    const expiryTime = (payload.exp as number) * 1000; // Convert to milliseconds
    return Date.now() >= expiryTime;
  }
}

// Export singleton instance
export const tokenManager = new TokenManager();
