// src/__tests__/utils/test-utils.tsx
import React, { ReactElement, ReactNode } from 'react';
import { render, RenderOptions, RenderResult } from '@testing-library/react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import { ThemeProvider } from '../../context/ThemeContext';
import { RBACProvider } from '../../context/RBACContext';
import { SidebarProvider } from '../../components/ui/sidebar';

// Types for test utilities
interface WrapperProps {
  children: ReactNode;
}

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialEntries?: string[];
  route?: string;
  withRouter?: boolean;
  withAuth?: boolean;
  withTheme?: boolean;
  withRBAC?: boolean;
  withSidebar?: boolean;
}

// Default wrapper with all providers
function AllProviders({ children }: WrapperProps) {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <RBACProvider>
            <SidebarProvider>
              {children}
            </SidebarProvider>
          </RBACProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

// Custom render with all providers
function customRender(
  ui: ReactElement,
  options: CustomRenderOptions = {}
): RenderResult {
  const {
    initialEntries = ['/'],
    route = '/',
    withRouter = true,
    withAuth = true,
    withTheme = true,
    withRBAC = true,
    withSidebar = true,
    ...renderOptions
  } = options;

  // Build wrapper based on options
  function Wrapper({ children }: WrapperProps) {
    let wrappedChildren = children;

    // Wrap with sidebar
    if (withSidebar) {
      wrappedChildren = (
        <SidebarProvider>{wrappedChildren}</SidebarProvider>
      );
    }

    // Wrap with RBAC
    if (withRBAC) {
      wrappedChildren = <RBACProvider>{wrappedChildren}</RBACProvider>;
    }

    // Wrap with Auth
    if (withAuth) {
      wrappedChildren = <AuthProvider>{wrappedChildren}</AuthProvider>;
    }

    // Wrap with Theme
    if (withTheme) {
      wrappedChildren = <ThemeProvider>{wrappedChildren}</ThemeProvider>;
    }

    // Wrap with Router
    if (withRouter) {
      wrappedChildren = (
        <MemoryRouter initialEntries={initialEntries}>
          {wrappedChildren}
        </MemoryRouter>
      );
    }

    return <>{wrappedChildren}</>;
  }

  // Navigate to route if specified
  if (route && route !== '/') {
    window.history.pushState({}, 'Test page', route);
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

// Re-export everything from testing library
export * from '@testing-library/react';
export { customRender as render };

// Export specific utilities
export { AllProviders };

// Helper to wait for loading states
export const waitForLoadingToFinish = async () => {
  const { waitFor, screen } = await import('@testing-library/react');
  await waitFor(() => {
    const loaders = screen.queryAllByTestId('loading-spinner');
    expect(loaders).toHaveLength(0);
  });
};

// Helper to mock authenticated state
export const mockAuthenticatedUser = (role: 'admin' | 'manager' | 'user' = 'admin') => {
  const users = {
    admin: { id: 1, name: 'Admin User', email: 'admin@demo.com', role: 'admin' },
    manager: { id: 2, name: 'Manager User', email: 'manager@demo.com', role: 'manager' },
    user: { id: 3, name: 'Regular User', email: 'user@demo.com', role: 'user' },
  };

  const user = users[role];
  
  // Set mock tokens
  document.cookie = `accessToken=mock-access-token; path=/`;
  document.cookie = `refreshToken=mock-refresh-token; path=/`;
  
  // Set user in localStorage
  localStorage.setItem('user', JSON.stringify(user));

  return user;
};

// Helper to clear auth state
export const clearAuthState = () => {
  document.cookie = 'accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  document.cookie = 'refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  localStorage.removeItem('user');
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
};

// Helper to create mock API response
export const createMockApiResponse = <T,>(data: T, options?: {
  status?: 'success' | 'failed';
  code?: number;
  message?: string;
}) => ({
  code: options?.code ?? 200,
  status: options?.status ?? 'success',
  message: options?.message ?? 'Success',
  data,
});

// Helper to simulate user events
export const simulateUserEvents = () => {
  // This will be used with @testing-library/user-event
  return import('@testing-library/user-event').then(({ default: userEvent }) => 
    userEvent.setup()
  );
};
