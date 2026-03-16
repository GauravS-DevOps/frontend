import React from 'react';

/**
 * Route Configuration Interface
 * Defines the structure for configuring routes dynamically
 */
export interface RouteConfig {
  /** Unique name identifier for the route */
  name: string;
  /** URL path for the route */
  path: string;
  /** React component to render (lazy loaded or regular) */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component?: React.LazyExoticComponent<React.ComponentType<any>> | React.ComponentType<any>;
  /** Whether to show this route in side navigation */
  showInSideNav: boolean;
  /** User roles/permissions that can access this route. Use ["*"] for all */
  access: string[];
  /** If this is the default route for specific roles */
  isDefaultFor?: string[];
  /** Breadcrumb path segments */
  breadcrumbPath: string[];
  /** Group name for side navigation categorization */
  sideNavGroupName?: string;
  /** Icon identifier for navigation */
  icon?: string;
  /** Order in navigation menu */
  order?: number;
  /** Nested child routes */
  children?: RouteConfig[];
  /** Additional route metadata */
  meta?: RouteMeta;
}

/**
 * Route Metadata Interface
 * Additional configuration for route behavior and SEO
 */
export interface RouteMeta {
  /** Page title */
  title: string;
  /** Meta description for SEO */
  description?: string;
  /** Whether this route requires authentication */
  requiresAuth?: boolean;
  /** Layout template to use */
  layout?: 'default' | 'auth' | 'report' | 'admin' | 'public' | 'dashboard';
  /** Type of page for analytics/tracking */
  pageType?: 'analytics' | 'form' | 'list' | 'detail' | 'dashboard';
  /** Category for reports */
  reportCategory?: string;
  /** Required permissions beyond role access */
  permissions?: string[];
  /** Feature flags required for this route */
  features?: string[];
  /** Charts or visualizations on this page */
  charts?: string[];
  /** Auto-refresh interval in milliseconds */
  refreshInterval?: number;
  /** Analytics tracking configuration */
  analytics?: {
    category: string;
    action: string;
  };
}

/**
 * Route Category Type
 * Defines the authentication category of routes
 */
export type RouteCategory = 'public' | 'auth' | 'protected' | 'guest';

/**
 * Navigation Item (processed from RouteConfig for rendering)
 */
export interface NavItem {
  name: string;
  path: string;
  icon?: string;
  order: number;
  children?: NavItem[];
}

/**
 * Navigation Group (grouped nav items)
 */
export interface NavGroup {
  groupName: string;
  items: NavItem[];
}

/**
 * Breadcrumb Item
 */
export interface BreadcrumbItem {
  label: string;
  path?: string;
}

/**
 * Route Context Value
 */
export interface RouteContextValue {
  currentRoute: RouteConfig | null;
  breadcrumbs: BreadcrumbItem[];
  setCurrentRoute: (route: RouteConfig | null) => void;
}

/**
 * Auth Context Value for route guards
 */
export interface AuthContextValue {
  isAuthenticated: boolean;
  user: UserInfo | null;
  userRole: string;
  permissions: string[];
  login: (user: UserInfo) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
  hasAccess: (access: string[]) => boolean;
}

/**
 * User Information
 */
export interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions?: string[];
  avatar?: string;
}
