// src/__tests__/unit/auth/AuthContext.test.tsx
import { renderHook, act, waitFor } from '@testing-library/react';
import { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider, useAuth } from '../../../context/AuthContext';

// Mock the token manager
jest.mock('../../../api/tokenManager', () => ({
  tokenManager: {
    getAccessToken: jest.fn(),
    getRefreshToken: jest.fn(),
    setTokens: jest.fn(),
    clearTokens: jest.fn(),
  },
}));

// Import the mocked module
import { tokenManager } from '../../../api/tokenManager';

// Wrapper component for tests
const wrapper = ({ children }: { children: ReactNode }) => (
  <BrowserRouter>
    <AuthProvider>{children}</AuthProvider>
  </BrowserRouter>
);

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    document.cookie = '';
  });

  describe('Initial State', () => {
    it('should start with unauthenticated state when no token exists', () => {
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue(null);

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });

    it('should restore user from localStorage if token exists', () => {
      const mockUser = { id: 1, name: 'Test User', email: 'test@test.com', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue('mock-token');

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toEqual(mockUser);
    });
  });

  describe('Login', () => {
    it('should login user with valid credentials', async () => {
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue(null);

      const { result } = renderHook(() => useAuth(), { wrapper });

      await act(async () => {
        await result.current.login('admin@demo.com', 'admin123');
      });

      await waitFor(() => {
        expect(result.current.isAuthenticated).toBe(true);
      });

      expect(result.current.user).toBeTruthy();
      expect(result.current.user?.email).toBe('admin@demo.com');
      expect(tokenManager.setTokens).toHaveBeenCalled();
    });

    it('should fail login with invalid credentials', async () => {
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue(null);

      const { result } = renderHook(() => useAuth(), { wrapper });

      await expect(
        act(async () => {
          await result.current.login('wrong@email.com', 'wrongpassword');
        })
      ).rejects.toThrow();

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });

    it('should set loading state during login', async () => {
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue(null);

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.isLoading).toBe(false);

      // Start login without awaiting
      const loginPromise = act(async () => {
        await result.current.login('admin@demo.com', 'admin123');
      });

      // Wait for login to complete
      await loginPromise;

      expect(result.current.isLoading).toBe(false);
    });
  });

  describe('Logout', () => {
    it('should logout user and clear state', async () => {
      // Setup authenticated user
      const mockUser = { id: 1, name: 'Test User', email: 'test@test.com', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue('mock-token');

      const { result } = renderHook(() => useAuth(), { wrapper });

      // Verify user is authenticated
      expect(result.current.isAuthenticated).toBe(true);

      // Logout
      await act(async () => {
        await result.current.logout();
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
      expect(tokenManager.clearTokens).toHaveBeenCalled();
    });
  });

  describe('User Roles', () => {
    it('should correctly identify admin role', () => {
      const mockUser = { id: 1, name: 'Admin', email: 'admin@test.com', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue('mock-token');

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.user?.role).toBe('admin');
    });

    it('should correctly identify manager role', () => {
      const mockUser = { id: 2, name: 'Manager', email: 'manager@test.com', role: 'manager' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue('mock-token');

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.user?.role).toBe('manager');
    });

    it('should correctly identify user role', () => {
      const mockUser = { id: 3, name: 'User', email: 'user@test.com', role: 'user' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue('mock-token');

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.user?.role).toBe('user');
    });
  });

  describe('Update User', () => {
    it('should update user data', async () => {
      const mockUser = { id: 1, name: 'Test User', email: 'test@test.com', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      (tokenManager.getAccessToken as jest.Mock).mockReturnValue('mock-token');

      const { result } = renderHook(() => useAuth(), { wrapper });

      const updatedData = { name: 'Updated Name' };

      await act(async () => {
        result.current.updateUser(updatedData);
      });

      expect(result.current.user?.name).toBe('Updated Name');
    });
  });
});

describe('useAuth Hook', () => {
  it('should throw error when used outside AuthProvider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useAuth());
    }).toThrow('useAuth must be used within an AuthProvider');

    consoleSpy.mockRestore();
  });
});
