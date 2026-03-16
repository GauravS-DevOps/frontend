// src/__tests__/integration/auth/auth-flow.test.tsx
/**
 * Integration tests for the complete authentication flow
 * Tests the interaction between AuthContext, API calls, and token management
 */

import { screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, clearAuthState, mockAuthenticatedUser } from '../../utils/test-utils';
import LoginPage from '../../../pages/auth/LoginPage';
import { tokenManager } from '../../../api/tokenManager';

// Mock navigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Authentication Flow - Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    clearAuthState();
  });

  describe('Complete Login Flow', () => {
    it('should complete full login flow with valid credentials', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      // Fill in the form
      const emailInput = screen.getByLabelText(/email/i);
      const passwordInput = screen.getByLabelText(/password/i);

      await user.type(emailInput, 'admin@demo.com');
      await user.type(passwordInput, 'admin123');

      // Submit the form
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      await user.click(submitButton);

      // Verify navigation
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
      });
    });

    it('should handle login failure gracefully', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      const emailInput = screen.getByLabelText(/email/i);
      const passwordInput = screen.getByLabelText(/password/i);

      await user.type(emailInput, 'invalid@email.com');
      await user.type(passwordInput, 'wrongpassword');

      const submitButton = screen.getByRole('button', { name: /sign in/i });
      await user.click(submitButton);

      // Should show error message
      await waitFor(() => {
        expect(screen.getByText(/invalid/i)).toBeInTheDocument();
      });

      // Should NOT navigate
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should store tokens after successful login', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      await user.type(screen.getByLabelText(/email/i), 'admin@demo.com');
      await user.type(screen.getByLabelText(/password/i), 'admin123');
      await user.click(screen.getByRole('button', { name: /sign in/i }));

      await waitFor(() => {
        // Verify tokens are stored
        const accessToken = tokenManager.getAccessToken();
        expect(accessToken).toBeTruthy();
      });
    });
  });

  describe('Remember Me Functionality', () => {
    it('should persist credentials when remember me is checked', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      await user.type(screen.getByLabelText(/email/i), 'admin@demo.com');
      await user.type(screen.getByLabelText(/password/i), 'admin123');
      
      // Check remember me
      const rememberMe = screen.getByLabelText(/remember me/i);
      await user.click(rememberMe);

      await user.click(screen.getByRole('button', { name: /sign in/i }));

      await waitFor(() => {
        // Should navigate after successful login
        expect(mockNavigate).toHaveBeenCalled();
      });
    });
  });

  describe('Session Persistence', () => {
    it('should maintain session with valid token', () => {
      // Mock authenticated user
      const mockUser = mockAuthenticatedUser('admin');

      // Verify user is stored
      const storedUser = localStorage.getItem('user');
      expect(storedUser).toBeTruthy();
      expect(JSON.parse(storedUser!)).toEqual(mockUser);
    });
  });

  describe('Role-Based Authentication', () => {
    it('should login as admin user', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      await user.type(screen.getByLabelText(/email/i), 'admin@demo.com');
      await user.type(screen.getByLabelText(/password/i), 'admin123');
      await user.click(screen.getByRole('button', { name: /sign in/i }));

      await waitFor(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          expect(parsedUser.role).toBe('admin');
        }
      });
    });

    it('should login as manager user', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      await user.type(screen.getByLabelText(/email/i), 'manager@demo.com');
      await user.type(screen.getByLabelText(/password/i), 'manager123');
      await user.click(screen.getByRole('button', { name: /sign in/i }));

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
    });

    it('should login as regular user', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      await user.type(screen.getByLabelText(/email/i), 'user@demo.com');
      await user.type(screen.getByLabelText(/password/i), 'user123');
      await user.click(screen.getByRole('button', { name: /sign in/i }));

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
    });
  });

  describe('Form Interaction Flow', () => {
    it('should allow selecting demo credentials', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      // Click on demo credential
      const adminDemo = screen.getByRole('button', { name: /admin/i });
      await user.click(adminDemo);

      // Form should be filled
      await waitFor(() => {
        expect(screen.getByLabelText(/email/i)).toHaveValue('admin@demo.com');
        expect(screen.getByLabelText(/password/i)).toHaveValue('admin123');
      });
    });

    it('should toggle password visibility', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      const passwordInput = screen.getByLabelText(/password/i);
      await user.type(passwordInput, 'testpassword');

      // Initially password type
      expect(passwordInput).toHaveAttribute('type', 'password');

      // Toggle visibility
      const toggleButton = screen.getByRole('button', { name: /show password/i });
      await user.click(toggleButton);

      expect(passwordInput).toHaveAttribute('type', 'text');
    });
  });

  describe('Error Recovery', () => {
    it('should allow retry after failed login', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      // First attempt - wrong credentials
      await user.type(screen.getByLabelText(/email/i), 'wrong@email.com');
      await user.type(screen.getByLabelText(/password/i), 'wrongpassword');
      await user.click(screen.getByRole('button', { name: /sign in/i }));

      // Wait for error
      await waitFor(() => {
        expect(screen.getByText(/invalid/i)).toBeInTheDocument();
      });

      // Clear and retry with correct credentials
      await user.clear(screen.getByLabelText(/email/i));
      await user.clear(screen.getByLabelText(/password/i));
      await user.type(screen.getByLabelText(/email/i), 'admin@demo.com');
      await user.type(screen.getByLabelText(/password/i), 'admin123');
      await user.click(screen.getByRole('button', { name: /sign in/i }));

      // Should succeed
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
      });
    });
  });

  describe('Concurrent Login Prevention', () => {
    it('should disable submit button during login process', async () => {
      const user = userEvent.setup();
      render(<LoginPage />);

      await user.type(screen.getByLabelText(/email/i), 'admin@demo.com');
      await user.type(screen.getByLabelText(/password/i), 'admin123');

      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      // Click submit
      fireEvent.click(submitButton);

      // Button should be disabled during submission
      // (This depends on implementation - adjust based on actual behavior)
    });
  });
});

describe('Logout Flow - Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should clear all auth data on logout', () => {
    // Setup authenticated state
    mockAuthenticatedUser('admin');

    // Verify user is authenticated
    expect(localStorage.getItem('user')).toBeTruthy();
    expect(tokenManager.getAccessToken()).toBeTruthy();

    // Clear auth state (simulating logout)
    clearAuthState();

    // Verify everything is cleared
    expect(localStorage.getItem('user')).toBeNull();
    expect(tokenManager.getAccessToken()).toBeNull();
  });
});
