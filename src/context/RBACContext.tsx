import React, { createContext, useContext, useMemo, ReactNode } from 'react';
import { useAuth, User } from './AuthContext';

// Permission check types
export type PermissionCheckMode = 'all' | 'any';

// RBAC Context Value
export interface RBACContextValue {
  user: User | null;
  userRole: string | null;
  userPermissions: string[];
  hasRole: (roles: string | string[]) => boolean;
  hasPermission: (permissions: string | string[], mode?: PermissionCheckMode) => boolean;
  hasAccess: (roles?: string[], permissions?: string[], mode?: PermissionCheckMode) => boolean;
  canAccess: (config: { roles?: string[]; permissions?: string[]; mode?: PermissionCheckMode }) => boolean;
}

// Create context
const RBACContext = createContext<RBACContextValue | null>(null);

// RBAC Provider Props
interface RBACProviderProps {
  children: ReactNode;
}

// RBAC Provider Component
export const RBACProvider: React.FC<RBACProviderProps> = ({ children }) => {
  const { user } = useAuth();

  const value = useMemo<RBACContextValue>(() => {
    const userRole = user?.role || null;
    const userPermissions = user?.permissions || [];

    // Check if user has specific role(s)
    const hasRole = (roles: string | string[]): boolean => {
      if (!userRole) return false;
      const roleArray = Array.isArray(roles) ? roles : [roles];
      
      // Check for wildcard access
      if (roleArray.includes('*')) return true;
      
      return roleArray.includes(userRole);
    };

    // Check if user has specific permission(s)
    const hasPermission = (permissions: string | string[], mode: PermissionCheckMode = 'any'): boolean => {
      if (!userPermissions.length) return false;
      const permArray = Array.isArray(permissions) ? permissions : [permissions];
      
      // Check for wildcard access
      if (permArray.includes('*') || userPermissions.includes('*')) return true;
      
      if (mode === 'all') {
        return permArray.every(perm => userPermissions.includes(perm));
      }
      return permArray.some(perm => userPermissions.includes(perm));
    };

    // Check if user has access based on roles OR permissions
    const hasAccess = (
      roles?: string[],
      permissions?: string[],
      mode: PermissionCheckMode = 'any'
    ): boolean => {
      // If no restrictions, allow access
      if ((!roles || roles.length === 0) && (!permissions || permissions.length === 0)) {
        return true;
      }

      // Check roles first
      if (roles && roles.length > 0) {
        if (hasRole(roles)) return true;
      }

      // Check permissions
      if (permissions && permissions.length > 0) {
        if (hasPermission(permissions, mode)) return true;
      }

      // If only roles specified, check roles
      if (roles && roles.length > 0 && (!permissions || permissions.length === 0)) {
        return hasRole(roles);
      }

      // If only permissions specified, check permissions
      if (permissions && permissions.length > 0 && (!roles || roles.length === 0)) {
        return hasPermission(permissions, mode);
      }

      return false;
    };

    // Alternative access check with config object
    const canAccess = (config: {
      roles?: string[];
      permissions?: string[];
      mode?: PermissionCheckMode;
    }): boolean => {
      return hasAccess(config.roles, config.permissions, config.mode);
    };

    return {
      user,
      userRole,
      userPermissions,
      hasRole,
      hasPermission,
      hasAccess,
      canAccess,
    };
  }, [user]);

  return <RBACContext.Provider value={value}>{children}</RBACContext.Provider>;
};

// Custom hook to use RBAC context
export const useRBAC = (): RBACContextValue => {
  const context = useContext(RBACContext);
  if (!context) {
    throw new Error('useRBAC must be used within an RBACProvider');
  }
  return context;
};

// ----- RBAC Components -----

// Props for access control components
interface AccessControlProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface RoleBasedProps extends AccessControlProps {
  roles: string | string[];
}

interface PermissionBasedProps extends AccessControlProps {
  permissions: string | string[];
  mode?: PermissionCheckMode;
}

interface AccessBasedProps extends AccessControlProps {
  roles?: string[];
  permissions?: string[];
  mode?: PermissionCheckMode;
}

// Component that renders children only if user has required role(s)
export const RequireRole: React.FC<RoleBasedProps> = ({ roles, children, fallback = null }) => {
  const { hasRole } = useRBAC();
  return hasRole(roles) ? <>{children}</> : <>{fallback}</>;
};

// Component that renders children only if user has required permission(s)
export const RequirePermission: React.FC<PermissionBasedProps> = ({
  permissions,
  mode = 'any',
  children,
  fallback = null,
}) => {
  const { hasPermission } = useRBAC();
  return hasPermission(permissions, mode) ? <>{children}</> : <>{fallback}</>;
};

// Component that renders children based on roles OR permissions
export const RequireAccess: React.FC<AccessBasedProps> = ({
  roles,
  permissions,
  mode = 'any',
  children,
  fallback = null,
}) => {
  const { hasAccess } = useRBAC();
  return hasAccess(roles, permissions, mode) ? <>{children}</> : <>{fallback}</>;
};

// ----- Higher Order Component for RBAC -----

export interface WithRBACOptions {
  roles?: string[];
  permissions?: string[];
  mode?: PermissionCheckMode;
  fallback?: React.ComponentType;
}

export function withRBAC<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithRBACOptions
): React.FC<P> {
  const { roles, permissions, mode = 'any', fallback: FallbackComponent } = options;

  const WithRBACComponent: React.FC<P> = (props) => {
    const { hasAccess } = useRBAC();

    if (!hasAccess(roles, permissions, mode)) {
      return FallbackComponent ? <FallbackComponent /> : null;
    }

    return <WrappedComponent {...props} />;
  };

  WithRBACComponent.displayName = `withRBAC(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return WithRBACComponent;
}

export default RBACContext;
