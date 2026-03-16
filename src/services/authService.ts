import { apiPost, apiGet, tokenManager, API_ENDPOINTS, ApiResponse } from '@/api';

// Types
export interface LoginRequest {
  loginId: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  roles: "user" | "admin" | "manager" | "viewer";
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: {
    access: { token: string; expires: string };
    refresh: { token: string; expires: string };
  };
}

/**
 * Authentication Service
 */
export const authService = {
  /**
   * Login user
   * requiresAuth: false - This endpoint doesn't need JWT
   */
  async login(data: LoginRequest): Promise<ApiResponse<AuthResponse>> {
    const response = await apiPost<AuthResponse, LoginRequest>(
      API_ENDPOINTS.AUTH.LOGIN,
      data,
      { requiresAuth: false } // No auth needed for login
    );

    // Store tokens on successful login
    if (response.code === 200 && response.data?.tokens) {
      tokenManager.setTokens(
        response.data.tokens.access.token,
        response.data.tokens.refresh.token
      );
    }

    return response;
  },

  /**
   * Register new user
   * requiresAuth: false - This endpoint doesn't need JWT
   */
  async register(data: RegisterRequest): Promise<ApiResponse<AuthResponse>> {
    const response = await apiPost<AuthResponse, RegisterRequest>(
      API_ENDPOINTS.AUTH.REGISTER,
      data,
      { requiresAuth: false } // No auth needed for registration
    );

    // Store tokens on successful registration
    if (response.code === 200 && response.data?.tokens) {
      tokenManager.setTokens(
        response.data.tokens.access.token,
        response.data.tokens.refresh.token
      );
    }

    return response;
  },

  /**
   * Get current user profile
   * requiresAuth: true (default) - JWT required
   * enableCache: true - Cache the response
   */
  async getCurrentUser(): Promise<ApiResponse<User>> {
    return apiGet<User>(API_ENDPOINTS.AUTH.ME, {
      requiresAuth: true,
      enableCache: true,
      cacheTTL: 60000, // Cache for 1 minute
    });
  },

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await apiPost(API_ENDPOINTS.AUTH.LOGOUT, {});
    } finally {
      // Always clear tokens on logout
      tokenManager.clearAll();
    }
  },

  /**
  * Refresh access token using refresh token
  * requiresAuth: false - This endpoint doesn't need JWT (uses refresh token in body)
  */
  async refreshToken(): Promise<ApiResponse<AuthResponse>> {
    const refreshToken = tokenManager.getRefreshToken();

    if (!refreshToken) {
      return {
        code: 401,
        message: 'No refresh token available',
        data: null as unknown as AuthResponse,
      };
    }

    const response = await apiPost<AuthResponse, RefreshTokenRequest>(
      API_ENDPOINTS.AUTH.REFRESH, // Make sure this endpoint exists in your API_ENDPOINTS
      { refreshToken },
      { requiresAuth: false } // No auth needed - we're using refresh token in body
    );

    // Store new tokens on successful refresh
    if (response.code === 200 && response.data) {
      tokenManager.setTokens(
        response.data.tokens.access.token,
        response.data.tokens.refresh.token
      );
    }

    return response;
  },

  /**
  * Refresh token with custom refresh token (useful for manual refresh)
  * requiresAuth: false - This endpoint doesn't need JWT
  */
  async refreshTokenWithToken(refreshToken: string): Promise<ApiResponse<AuthResponse>> {
    const response = await apiPost<AuthResponse, RefreshTokenRequest>(
      API_ENDPOINTS.AUTH.REFRESH,
      { refreshToken },
      { requiresAuth: false }
    );

    // Store new tokens on successful refresh
    if (response.code === 200 && response.data) {
      tokenManager.setTokens(
        response.data.tokens.access.token,
        response.data.tokens.refresh.token
      );
    }

    return response;
  },


  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return tokenManager.hasAccessToken() && !tokenManager.isAccessTokenExpired();
  },
};
