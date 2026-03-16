import { tokenManager } from '@/api';
import { authService } from '@/services';
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

// User interface
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'manager' | 'user' | 'viewer';
  permissions: string[];
}

// Auth context value interface
export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userOrEmail: User | string, password?: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

// Default context value
const defaultContextValue: AuthContextValue = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => { },
  logout: () => { },
  updateUser: () => { },
};

// Create context
const AuthContext = createContext<AuthContextValue>(defaultContextValue);

// Demo users for testing
const DEMO_USERS: Record<string, { user: User; password: string }> = {
  'admin@demo.com': {
    user: {
      id: '1',
      email: 'admin@demo.com',
      name: 'Admin User',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      role: 'admin',
      permissions: ['read', 'write', 'delete', 'manage_users', 'view_reports', 'manage_settings', 'approve_requests'],
    },
    password: 'admin123',
  },
  'manager@demo.com': {
    user: {
      id: '2',
      email: 'manager@demo.com',
      name: 'Manager User',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager',
      role: 'manager',
      permissions: ['read', 'write', 'view_reports', 'approve_requests'],
    },
    password: 'manager123',
  },
  'user@demo.com': {
    user: {
      id: '3',
      email: 'user@demo.com',
      name: 'Regular User',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
      role: 'user',
      permissions: ['read', 'write'],
    },
    password: 'user123',
  },
};

// Auth Provider Props
interface AuthProviderProps {
  children: ReactNode;
}

// Auth Provider Component
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    handleRefresh()
  }, []);


  // Login function - supports both direct user object and email/password
  const handleRefresh = useCallback(async (): Promise<void> => {
    setIsLoading(true);

    try {
      let loggedInUser: User;

      const apiResp = await authService.refreshToken()

      if (apiResp?.data?.user) {
        const apiresp = apiResp.data
        const userData = apiresp.user;
        setUser(userData ? {
          ...userData,
          role: userData?.roles,
          permissions: ['read', 'write', 'delete', 'manage_users', 'view_reports', 'manage_settings', 'approve_requests']
        } : null);
        localStorage.setItem('auth_user', JSON.stringify(userData));
        localStorage.setItem(apiresp.tokens.access.token, apiresp.tokens.access.expires);
        localStorage.setItem(apiresp.tokens.refresh.token, apiresp.tokens.refresh.expires);
      }

      console.log({ apiResp });

    } finally {
      setIsLoading(false);
    }
  }, []);

  // Login function - supports both direct user object and email/password
  const login = useCallback(async (userOrEmail: User | string, password?: string): Promise<void> => {
    setIsLoading(true);

    try {
      let loggedInUser: User;

      const apiResp = await authService.login({
        "loginId": "9876543210",
        "password": "Pass1234"
      })

      if (apiResp?.data?.user) {
        const apiresp = apiResp.data
        const userData = apiresp.user;
        setUser(userData ? {
          ...userData,
          role: userData?.roles,
          permissions: ['read', 'write', 'delete', 'manage_users', 'view_reports', 'manage_settings', 'approve_requests']
        } : null);
        localStorage.setItem('auth_user', JSON.stringify(userData));
        localStorage.setItem(apiresp.tokens.access.token, apiresp.tokens.access.expires);
        localStorage.setItem(apiresp.tokens.refresh.token, apiresp.tokens.refresh.expires);
      }

      console.log({ apiResp });

    } finally {
      setIsLoading(false);
    }
  }, []);

  // Logout function
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('auth_user');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }, []);

  // Update user function
  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      localStorage.setItem('auth_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
