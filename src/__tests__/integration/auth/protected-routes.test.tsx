// src/__tests__/integration/auth/protected-routes.test.tsx
/**
 * Integration tests for protected route access
 * Tests route guards, role-based access, and redirects
 */

import { screen, waitFor } from '@testing-library/react';
import { render, mockAuthenticatedUser, clearAuthState } from '../../utils/test-utils';
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../../../context/AuthContext';
import { RBACProvider, useRBAC } from '../../../context/RBACContext';
import { ThemeProvider } from '../../../context/ThemeContext';
import { ReactNode } from 'react';

// Mock components for testing
const DashboardPage = () => <div data-testid="dashboard-page">Dashboard</div>;
const LoginPage = () => <div data-testid="login-page">Login</div>;
const AdminPage = () => <div data-testid="admin-page">Admin Only</div>;
const ManagerPage = () => <div data-testid="manager-page">Manager Only</div>;
const UnauthorizedPage = () => <div data-testid="unauthorized-page">Unauthorized</div>;

// Protected Route Component
const ProtectedRoute = ({ 
  children, 
  allowedRoles 
}: { 
  children: ReactNode; 
  allowedRoles?: string[];
}) => {
  const { isAuthenticated, user } = useAuth();
  const { hasRole } = useRBAC();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    const hasAccess = allowedRoles.some(role => hasRole(role));
    if (!hasAccess) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};

// Test App with routes
const TestApp = ({ initialEntries = ['/'] }: { initialEntries?: string[] }) => (
  <MemoryRouter initialEntries={initialEntries}>
    <ThemeProvider>
      <AuthProvider>
        <RBACProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/manager" 
              element={
                <ProtectedRoute allowedRoles={['admin', 'manager']}>
                  <ManagerPage />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </RBACProvider>
      </AuthProvider>
    </ThemeProvider>
  </MemoryRouter>
);

describe('Protected Routes - Integration Tests', () => {
  beforeEach(() => {
    clearAuthState();
  });

  describe('Unauthenticated Access', () => {
    it('should redirect to login when accessing protected route unauthenticated', async () => {
      render(<TestApp initialEntries={['/dashboard']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('login-page')).toBeInTheDocument();
      });
    });

    it('should redirect to login when accessing admin route unauthenticated', async () => {
      render(<TestApp initialEntries={['/admin']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('login-page')).toBeInTheDocument();
      });
    });
  });

  describe('Authenticated Access', () => {
    it('should allow authenticated user to access dashboard', async () => {
      mockAuthenticatedUser('admin');

      render(<TestApp initialEntries={['/dashboard']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('dashboard-page')).toBeInTheDocument();
      });
    });
  });

  describe('Role-Based Access Control', () => {
    it('should allow admin to access admin page', async () => {
      mockAuthenticatedUser('admin');

      render(<TestApp initialEntries={['/admin']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('admin-page')).toBeInTheDocument();
      });
    });

    it('should redirect manager from admin page to unauthorized', async () => {
      mockAuthenticatedUser('manager');

      render(<TestApp initialEntries={['/admin']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('unauthorized-page')).toBeInTheDocument();
      });
    });

    it('should allow admin to access manager page', async () => {
      mockAuthenticatedUser('admin');

      render(<TestApp initialEntries={['/manager']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('manager-page')).toBeInTheDocument();
      });
    });

    it('should allow manager to access manager page', async () => {
      mockAuthenticatedUser('manager');

      render(<TestApp initialEntries={['/manager']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('manager-page')).toBeInTheDocument();
      });
    });

    it('should redirect regular user from admin page', async () => {
      mockAuthenticatedUser('user');

      render(<TestApp initialEntries={['/admin']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('unauthorized-page')).toBeInTheDocument();
      });
    });

    it('should redirect regular user from manager page', async () => {
      mockAuthenticatedUser('user');

      render(<TestApp initialEntries={['/manager']} />, {
        withRouter: false,
        withAuth: false,
        withTheme: false,
        withRBAC: false,
      });

      await waitFor(() => {
        expect(screen.getByTestId('unauthorized-page')).toBeInTheDocument();
      });
    });
  });
});

describe('Route Access After Session Expiry', () => {
  beforeEach(() => {
    clearAuthState();
  });

  it('should redirect to login after clearing auth state', async () => {
    // First, authenticate
    mockAuthenticatedUser('admin');

    // Then clear auth (simulate session expiry)
    clearAuthState();

    // Try to access protected route
    render(<TestApp initialEntries={['/dashboard']} />, {
      withRouter: false,
      withAuth: false,
      withTheme: false,
      withRBAC: false,
    });

    await waitFor(() => {
      expect(screen.getByTestId('login-page')).toBeInTheDocument();
    });
  });
});
