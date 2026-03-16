/**
 * RBAC (Role-Based Access Control) Configuration
 * 
 * This file defines all access control rules for the application.
 * Components reference these rules by their unique componentId.
 * 
 * Structure:
 * - componentId: unique identifier for the component/feature
 *   - roles: array of roles that can access (user must have ONE of these)
 *   - permissions: array of permissions required
 *   - condition: 'AND' = need both role AND permission, 'OR' = need role OR permission
 */

export interface RBACRule {
  /** Roles that can access this resource */
  roles?: string[];
  /** Permissions required to access this resource */
  permissions?: string[];
  /** 
   * Condition for combining roles and permissions
   * - 'AND': Must match role AND permission
   * - 'OR': Must match role OR permission (default)
   */
  condition?: 'AND' | 'OR';
  /** Optional description for documentation */
  description?: string;
}

export interface RBACConfig {
  [componentId: string]: RBACRule;
}

/**
 * Application RBAC Configuration
 * 
 * Naming Convention:
 * - page:*      - Page-level access
 * - btn:*       - Button/action access
 * - section:*   - Section/panel access
 * - feature:*   - Feature flag access
 * - api:*       - API endpoint access
 * - menu:*      - Menu item visibility
 */
export const rbacConfig: RBACConfig = {
  // =========================================================================
  // PAGE ACCESS
  // =========================================================================
  'page:dashboard': {
    roles: ['admin', 'user', 'manager', 'analyst'],
    condition: 'OR',
    description: 'Access to main dashboard',
  },
  'page:users': {
    roles: ['admin', 'manager'],
    condition: 'OR',
    description: 'Access to users management page',
  },
  'page:users:list': {
    roles: ['admin', 'manager'],
    permissions: ['user:read'],
    condition: 'OR',
    description: 'View users list',
  },
  'page:users:detail': {
    roles: ['admin', 'manager'],
    permissions: ['user:read'],
    condition: 'OR',
    description: 'View user details',
  },
  'page:settings': {
    roles: ['admin'],
    condition: 'OR',
    description: 'Access to system settings',
  },
  'page:settings:profile': {
    roles: ['admin', 'user', 'manager'],
    condition: 'OR',
    description: 'Access to profile settings (own)',
  },
  'page:settings:security': {
    roles: ['admin'],
    condition: 'OR',
    description: 'Access to security settings',
  },
  'page:reports': {
    roles: ['admin', 'manager', 'analyst'],
    condition: 'OR',
    description: 'Access to reports page',
  },
  'page:reports:analytics': {
    roles: ['admin', 'analyst'],
    permissions: ['report:analytics'],
    condition: 'OR',
    description: 'Access to analytics reports',
  },
  'page:reports:sales': {
    roles: ['admin', 'manager'],
    permissions: ['report:sales'],
    condition: 'OR',
    description: 'Access to sales reports',
  },

  // =========================================================================
  // BUTTON/ACTION ACCESS
  // =========================================================================
  'btn:create-user': {
    roles: ['admin'],
    permissions: ['user:create'],
    condition: 'AND',
    description: 'Create new user button',
  },
  'btn:edit-user': {
    roles: ['admin', 'manager'],
    permissions: ['user:edit'],
    condition: 'OR',
    description: 'Edit user button',
  },
  'btn:delete-user': {
    roles: ['admin'],
    permissions: ['user:delete'],
    condition: 'AND',
    description: 'Delete user button (requires admin role AND delete permission)',
  },
  'btn:export-data': {
    permissions: ['data:export'],
    condition: 'OR',
    description: 'Export data button (permission-based only)',
  },
  'btn:import-data': {
    roles: ['admin'],
    permissions: ['data:import'],
    condition: 'AND',
    description: 'Import data button',
  },
  'btn:bulk-actions': {
    roles: ['admin', 'manager'],
    permissions: ['bulk:actions'],
    condition: 'OR',
    description: 'Bulk action buttons',
  },

  // =========================================================================
  // SECTION/PANEL ACCESS
  // =========================================================================
  'section:admin-panel': {
    roles: ['admin'],
    condition: 'OR',
    description: 'Admin control panel section',
  },
  'section:analytics': {
    roles: ['admin', 'analyst', 'manager'],
    condition: 'OR',
    description: 'Analytics dashboard section',
  },
  'section:user-management': {
    roles: ['admin', 'manager'],
    permissions: ['user:read'],
    condition: 'AND',
    description: 'User management section',
  },
  'section:audit-logs': {
    roles: ['admin'],
    permissions: ['audit:read'],
    condition: 'AND',
    description: 'Audit logs section',
  },
  'section:system-health': {
    roles: ['admin'],
    condition: 'OR',
    description: 'System health monitoring section',
  },

  // =========================================================================
  // FEATURE FLAGS
  // =========================================================================
  'feature:beta': {
    roles: ['admin', 'beta-tester'],
    condition: 'OR',
    description: 'Beta features access',
  },
  'feature:experimental': {
    roles: ['admin'],
    permissions: ['feature:experimental'],
    condition: 'AND',
    description: 'Experimental features (admin with special permission)',
  },
  'feature:dark-mode': {
    roles: ['*'], // Available to all authenticated users
    condition: 'OR',
    description: 'Dark mode toggle',
  },
  'feature:advanced-search': {
    roles: ['admin', 'manager', 'analyst'],
    condition: 'OR',
    description: 'Advanced search functionality',
  },

  // =========================================================================
  // MENU ITEMS
  // =========================================================================
  'menu:dashboard': {
    roles: ['admin', 'user', 'manager', 'analyst'],
    condition: 'OR',
    description: 'Dashboard menu item',
  },
  'menu:users': {
    roles: ['admin', 'manager'],
    condition: 'OR',
    description: 'Users menu item',
  },
  'menu:reports': {
    roles: ['admin', 'manager', 'analyst'],
    condition: 'OR',
    description: 'Reports menu item',
  },
  'menu:settings': {
    roles: ['admin'],
    condition: 'OR',
    description: 'Settings menu item',
  },
  'menu:admin': {
    roles: ['admin'],
    condition: 'OR',
    description: 'Admin menu item',
  },

  // =========================================================================
  // API ENDPOINT ACCESS (for frontend validation)
  // =========================================================================
  'api:users:read': {
    permissions: ['user:read'],
    condition: 'OR',
    description: 'Read users API',
  },
  'api:users:write': {
    permissions: ['user:create', 'user:edit'],
    condition: 'OR',
    description: 'Write users API',
  },
  'api:users:delete': {
    roles: ['admin'],
    permissions: ['user:delete'],
    condition: 'AND',
    description: 'Delete users API',
  },
  'api:reports:generate': {
    roles: ['admin', 'manager', 'analyst'],
    permissions: ['report:generate'],
    condition: 'OR',
    description: 'Generate reports API',
  },
};

/**
 * Role Hierarchy Configuration
 * Higher index = higher privilege
 */
export const roleHierarchy: string[] = [
  'guest',
  'user',
  'analyst',
  'manager',
  'admin',
  'super-admin',
];

/**
 * Get role level (for hierarchy comparison)
 */
export function getRoleLevel(role: string): number {
  const index = roleHierarchy.indexOf(role);
  return index === -1 ? 0 : index;
}

/**
 * Check if role A has higher or equal privilege than role B
 */
export function hasHigherOrEqualRole(roleA: string, roleB: string): boolean {
  return getRoleLevel(roleA) >= getRoleLevel(roleB);
}

/**
 * Permission Groups Configuration
 * Useful for assigning multiple permissions at once
 */
export const permissionGroups: Record<string, string[]> = {
  'user:full': ['user:create', 'user:read', 'user:edit', 'user:delete'],
  'user:manage': ['user:read', 'user:edit'],
  'user:view': ['user:read'],
  'data:full': ['data:read', 'data:export', 'data:import'],
  'data:readonly': ['data:read'],
  'report:full': ['report:analytics', 'report:sales', 'report:generate'],
  'admin:full': ['*'], // Wildcard for all permissions
};

/**
 * Expand permission groups to individual permissions
 */
export function expandPermissions(permissions: string[]): string[] {
  const expanded = new Set<string>();
  
  permissions.forEach(perm => {
    if (permissionGroups[perm]) {
      permissionGroups[perm].forEach(p => expanded.add(p));
    } else {
      expanded.add(perm);
    }
  });
  
  return Array.from(expanded);
}

export default rbacConfig;
