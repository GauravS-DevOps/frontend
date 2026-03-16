// Search configuration - Maintain this JSON to control global search
// Add pages, modules, sub-modules, components, sub-components, features, settings, and actions

// Import routes to auto-generate page search items
import { protectedRoutes } from './routes/protected.routes';
import { RouteConfig } from '../types/route-config.types';

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  category: 'page' | 'module' | 'sub-module' | 'feature' | 'component' | 'sub-component' | 'setting' | 'action';
  path: string;
  icon: string;
  access?: string[]; // Roles that can access this
  shortcut?: string;
  parent?: string; // Parent item ID for sub-items
}

export const searchConfig: SearchItem[] = [
  // ==================== PAGES ====================
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'View your dashboard with analytics and overview',
    keywords: ['dashboard', 'home', 'overview', 'analytics', 'stats', 'metrics', 'main'],
    category: 'page',
    path: '/dashboard',
    icon: 'LayoutDashboard',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'transformers',
    title: 'Transfomarce Management',
    description: 'Manage and monitor electrical transformers',
    keywords: ['transformers', 'equipment', 'power', 'electrical', 'grid', "analytics"],
    category: 'page',
    path: '/transfomarce-managment',
    icon: 'Zap',
    access: ['admin', 'manager'],
  },
  {
    id: 'spareparts',
    title: 'Spare Parts Management',
    description: 'Manage and monitor spareparts of transformers',
    keywords: ['transformers', "spare", "parts", 'equipment', 'power', 'electrical', 'grid', "analytics"],
    category: 'page',
    path: '/spare-parts-managment',
    icon: 'Zap',
    access: ['admin', 'manager'],
  },
  {
    id: 'tasks',
    title: 'Tasks & Maintenance',
    description: 'View and manage maintenance tasks',
    keywords: ['tasks', 'maintenance', 'work', 'schedule', 'repair', 'todo'],
    category: 'page',
    path: '/tasks',
    icon: 'ClipboardList',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'staff',
    title: 'Staff Management',
    description: 'Manage staff members and their roles',
    keywords: ['staff', 'employees', 'team', 'members', 'users', 'hr', 'personnel'],
    category: 'page',
    path: '/staff',
    icon: 'Users',
    access: ['admin', 'manager'],
  },
  {
    id: 'hierarchy',
    title: 'Hierarchy Management',
    description: 'Manage and monitor Hierarchy',
    keywords: ['zone','discom','circle','division','sub-division','feeder'],
    category: 'page',
    path: '/hierarchy-managment',
    icon: 'Zap',
    access: ['admin', 'manager'],
  },  
  
  {
    id: 'users',
    title: 'Users Management',
    description: 'Manage Users',
    keywords: ['users', 'staff', 'employees', 'team', 'members', 'users', 'hr', 'personnel'],
    category: 'page',
    path: '/users',
    icon: 'Users',
    access: ['admin', 'manager'],
  },
  // {
  //   id: 'purchase-requests',
  //   title: 'Purchase Requests',
  //   description: 'Create and manage purchase requests',
  //   keywords: ['purchase', 'request', 'buy', 'procurement', 'order', 'requisition'],
  //   category: 'page',
  //   path: '/purchase',
  //   icon: 'ShoppingCart',
  //   access: ['admin', 'user', 'manager'],
  // },
  // {
  //   id: 'reports',
  //   title: 'Reports',
  //   description: 'View and generate reports',
  //   keywords: ['reports', 'analytics', 'export', 'pdf', 'excel', 'data', 'statistics'],
  //   category: 'page',
  //   path: '/reports',
  //   icon: 'BarChart3',
  //   access: ['admin', 'manager'],
  // },
  {
    id: 'settings',
    title: 'Settings',
    description: 'Configure application settings',
    keywords: ['settings', 'configuration', 'preferences', 'options'],
    category: 'page',
    path: '/settings',
    icon: 'Settings',
    access: ['admin', 'user', 'manager'],
  },

  // ==================== MODULES ====================
  {
    id: 'module-user-management',
    title: 'User Management Module',
    description: 'Complete user management system with CRUD operations',
    keywords: ['user', 'management', 'module', 'admin', 'accounts', 'permissions'],
    category: 'module',
    path: '/staff',
    icon: 'UserCog',
    access: ['admin'],
  },
  {
    id: 'module-inventory',
    title: 'Inventory Module',
    description: 'Manage inventory and stock levels',
    keywords: ['inventory', 'stock', 'items', 'warehouse', 'supply'],
    category: 'module',
    path: '/inventory',
    icon: 'Package',
    access: ['admin', 'manager'],
  },
  {
    id: 'module-reporting',
    title: 'Reporting Module',
    description: 'Comprehensive reporting and analytics',
    keywords: ['reporting', 'module', 'analytics', 'charts', 'graphs', 'insights'],
    category: 'module',
    path: '/reports',
    icon: 'PieChart',
    access: ['admin', 'manager'],
  },
  {
    id: 'module-notifications',
    title: 'Notifications Module',
    description: 'Real-time notification system',
    keywords: ['notifications', 'alerts', 'real-time', 'websocket', 'push'],
    category: 'module',
    path: '/settings',
    icon: 'Bell',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'module-calendar',
    title: 'Calendar Module',
    description: 'View and manage schedules and events',
    keywords: ['calendar', 'schedule', 'events', 'date', 'time', 'booking'],
    category: 'module',
    path: '/calendar',
    icon: 'Calendar',
    access: ['admin', 'user', 'manager'],
  },

  // ==================== SUB-MODULES ====================
  {
    id: 'sub-module-user-roles',
    title: 'User Roles',
    description: 'Manage user roles and permissions',
    keywords: ['roles', 'permissions', 'access', 'rbac', 'authorization'],
    category: 'sub-module',
    path: '/staff?tab=roles',
    icon: 'Shield',
    parent: 'module-user-management',
    access: ['admin'],
  },
  {
    id: 'sub-module-user-activity',
    title: 'User Activity Log',
    description: 'View user activity and audit logs',
    keywords: ['activity', 'log', 'audit', 'history', 'tracking'],
    category: 'sub-module',
    path: '/staff?tab=activity',
    icon: 'Activity',
    parent: 'module-user-management',
    access: ['admin'],
  },
  {
    id: 'sub-module-analytics-dashboard',
    title: 'Analytics Dashboard',
    description: 'View analytics and metrics dashboard',
    keywords: ['analytics', 'dashboard', 'metrics', 'kpi', 'performance'],
    category: 'sub-module',
    path: '/reports/analytics',
    icon: 'TrendingUp',
    parent: 'module-reporting',
    access: ['admin', 'manager'],
  },
  {
    id: 'sub-module-report-generator',
    title: 'Report Generator',
    description: 'Generate custom reports',
    keywords: ['generator', 'custom', 'report', 'create', 'build'],
    category: 'sub-module',
    path: '/reports/generator',
    icon: 'FileText',
    parent: 'module-reporting',
    access: ['admin', 'manager'],
  },
  {
    id: 'sub-module-scheduled-reports',
    title: 'Scheduled Reports',
    description: 'Manage scheduled report delivery',
    keywords: ['scheduled', 'automated', 'email', 'delivery', 'recurring'],
    category: 'sub-module',
    path: '/reports/scheduled',
    icon: 'Clock',
    parent: 'module-reporting',
    access: ['admin'],
  },

  // ==================== COMPONENTS ====================
  {
    id: 'component-data-table',
    title: 'Data Table',
    description: 'Reusable data table component with sorting and pagination',
    keywords: ['table', 'data', 'grid', 'list', 'pagination', 'sorting'],
    category: 'component',
    path: '/staff',
    icon: 'Table',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'component-form-builder',
    title: 'Form Builder',
    description: 'Dynamic form generation component',
    keywords: ['form', 'builder', 'dynamic', 'input', 'validation'],
    category: 'component',
    path: '/tasks',
    icon: 'FormInput',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'component-charts',
    title: 'Charts & Graphs',
    description: 'Data visualization components',
    keywords: ['charts', 'graphs', 'visualization', 'bar', 'line', 'pie'],
    category: 'component',
    path: '/dashboard',
    icon: 'BarChart',
    access: ['admin', 'manager'],
  },
  {
    id: 'component-sidebar',
    title: 'Sidebar Navigation',
    description: 'Collapsible sidebar navigation component',
    keywords: ['sidebar', 'navigation', 'menu', 'nav'],
    category: 'component',
    path: '/dashboard',
    icon: 'PanelLeft',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'component-modal',
    title: 'Modal Dialog',
    description: 'Modal and dialog component',
    keywords: ['modal', 'dialog', 'popup', 'overlay', 'window'],
    category: 'component',
    path: '/tasks',
    icon: 'Maximize2',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'component-notification-bell',
    title: 'Notification Bell',
    description: 'Real-time notification bell with badge',
    keywords: ['notification', 'bell', 'badge', 'alert', 'unread'],
    category: 'component',
    path: '/settings',
    icon: 'BellRing',
    access: ['admin', 'user', 'manager'],
  },

  // ==================== SUB-COMPONENTS ====================
  {
    id: 'sub-component-table-pagination',
    title: 'Table Pagination',
    description: 'Pagination controls for data tables',
    keywords: ['pagination', 'pages', 'navigate', 'items per page'],
    category: 'sub-component',
    path: '/staff',
    icon: 'ChevronLeftRight',
    parent: 'component-data-table',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'sub-component-table-filters',
    title: 'Table Filters',
    description: 'Filter controls for data tables',
    keywords: ['filter', 'search', 'query', 'criteria'],
    category: 'sub-component',
    path: '/staff',
    icon: 'Filter',
    parent: 'component-data-table',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'sub-component-table-export',
    title: 'Table Export',
    description: 'Export table data to CSV/Excel',
    keywords: ['export', 'download', 'csv', 'excel', 'data'],
    category: 'sub-component',
    path: '/staff',
    icon: 'Download',
    parent: 'component-data-table',
    access: ['admin', 'manager'],
  },
  {
    id: 'sub-component-table-row-selection',
    title: 'Row Selection',
    description: 'Select rows for bulk actions',
    keywords: ['select', 'checkbox', 'bulk', 'multi-select'],
    category: 'sub-component',
    path: '/staff',
    icon: 'CheckSquare',
    parent: 'component-data-table',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'sub-component-form-text-input',
    title: 'Text Input',
    description: 'Text input field component',
    keywords: ['text', 'input', 'field', 'string'],
    category: 'sub-component',
    path: '/tasks',
    icon: 'Type',
    parent: 'component-form-builder',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'sub-component-form-select',
    title: 'Select Dropdown',
    description: 'Select/dropdown field component',
    keywords: ['select', 'dropdown', 'options', 'choice'],
    category: 'sub-component',
    path: '/tasks',
    icon: 'ChevronDown',
    parent: 'component-form-builder',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'sub-component-form-date-picker',
    title: 'Date Picker',
    description: 'Date selection component',
    keywords: ['date', 'picker', 'calendar', 'time'],
    category: 'sub-component',
    path: '/tasks',
    icon: 'CalendarDays',
    parent: 'component-form-builder',
    access: ['admin', 'user', 'manager'],
  },

  // ==================== SETTINGS ====================
  {
    id: 'settings-profile',
    title: 'Profile Settings',
    description: 'Update your profile information and avatar',
    keywords: ['profile', 'settings', 'account', 'personal', 'info', 'avatar', 'name'],
    category: 'setting',
    path: '/settings?tab=profile',
    icon: 'User',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'settings-security',
    title: 'Security Settings',
    description: 'Change password, 2FA, and security options',
    keywords: ['security', 'password', 'change', '2fa', 'authentication', 'login'],
    category: 'setting',
    path: '/settings?tab=security',
    icon: 'Shield',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'settings-appearance',
    title: 'Appearance Settings',
    description: 'Customize theme, colors, fonts, and display',
    keywords: ['appearance', 'theme', 'dark', 'light', 'color', 'font', 'customize', 'display'],
    category: 'setting',
    path: '/settings?tab=appearance',
    icon: 'Palette',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'settings-notifications',
    title: 'Notification Settings',
    description: 'Manage notification preferences and channels',
    keywords: ['notifications', 'alerts', 'email', 'push', 'preferences', 'subscribe'],
    category: 'setting',
    path: '/settings?tab=notifications',
    icon: 'Bell',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'settings-api-keys',
    title: 'API Keys',
    description: 'Manage API keys and access tokens',
    keywords: ['api', 'keys', 'tokens', 'access', 'integration'],
    category: 'setting',
    path: '/settings?tab=api',
    icon: 'Key',
    access: ['admin'],
  },
  {
    id: 'settings-billing',
    title: 'Billing Settings',
    description: 'Manage billing and subscription',
    keywords: ['billing', 'subscription', 'payment', 'invoice', 'plan'],
    category: 'setting',
    path: '/settings?tab=billing',
    icon: 'CreditCard',
    access: ['admin'],
  },

  // ==================== FEATURES ====================
  {
    id: 'feature-dark-mode',
    title: 'Toggle Dark Mode',
    description: 'Switch between light and dark theme',
    keywords: ['dark', 'light', 'theme', 'mode', 'toggle', 'night'],
    category: 'feature',
    path: '/settings?tab=appearance',
    icon: 'Moon',
    shortcut: '⌘+D',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'feature-export',
    title: 'Export Data',
    description: 'Export data to CSV, Excel, or PDF',
    keywords: ['export', 'download', 'csv', 'excel', 'pdf', 'data'],
    category: 'feature',
    path: '/reports',
    icon: 'Download',
    access: ['admin', 'manager'],
  },
  {
    id: 'feature-search',
    title: 'Global Search',
    description: 'Search across all modules and pages',
    keywords: ['search', 'find', 'lookup', 'query', 'global'],
    category: 'feature',
    path: '#',
    icon: 'Search',
    shortcut: '⌘+K',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'feature-bulk-actions',
    title: 'Bulk Actions',
    description: 'Perform actions on multiple items at once',
    keywords: ['bulk', 'batch', 'multiple', 'mass', 'actions'],
    category: 'feature',
    path: '/staff',
    icon: 'Layers',
    access: ['admin', 'manager'],
  },
  {
    id: 'feature-import',
    title: 'Import Data',
    description: 'Import data from CSV or Excel files',
    keywords: ['import', 'upload', 'csv', 'excel', 'data', 'bulk'],
    category: 'feature',
    path: '/staff',
    icon: 'Upload',
    access: ['admin'],
  },
  {
    id: 'feature-real-time',
    title: 'Real-time Updates',
    description: 'WebSocket-based real-time data updates',
    keywords: ['real-time', 'live', 'websocket', 'instant', 'updates'],
    category: 'feature',
    path: '/settings?tab=notifications',
    icon: 'Wifi',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'feature-keyboard-shortcuts',
    title: 'Keyboard Shortcuts',
    description: 'View all available keyboard shortcuts',
    keywords: ['keyboard', 'shortcuts', 'hotkeys', 'commands', 'keys'],
    category: 'feature',
    path: '/settings?tab=appearance',
    icon: 'Keyboard',
    shortcut: '?',
    access: ['admin', 'user', 'manager'],
  },

  // ==================== ACTIONS ====================
  {
    id: 'action-logout',
    title: 'Logout',
    description: 'Sign out of your account',
    keywords: ['logout', 'signout', 'exit', 'leave', 'sign out'],
    category: 'action',
    path: '/auth/login',
    icon: 'LogOut',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'action-new-task',
    title: 'Create New Task',
    description: 'Create a new maintenance task',
    keywords: ['new', 'create', 'task', 'add', 'maintenance'],
    category: 'action',
    path: '/tasks?action=create',
    icon: 'Plus',
    shortcut: '⌘+N',
    access: ['admin', 'manager'],
  },
  {
    id: 'action-new-request',
    title: 'New Purchase Request',
    description: 'Create a new purchase request',
    keywords: ['new', 'create', 'purchase', 'request', 'add', 'requisition'],
    category: 'action',
    path: '/purchase?action=create',
    icon: 'Plus',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'action-add-staff',
    title: 'Add Staff Member',
    description: 'Add a new staff member to the team',
    keywords: ['add', 'new', 'staff', 'employee', 'hire', 'create'],
    category: 'action',
    path: '/staff?action=create',
    icon: 'UserPlus',
    access: ['admin', 'manager'],
  },
  {
    id: 'action-generate-report',
    title: 'Generate Report',
    description: 'Generate a new report',
    keywords: ['generate', 'create', 'report', 'new', 'analytics'],
    category: 'action',
    path: '/reports?action=generate',
    icon: 'FileText',
    access: ['admin', 'manager'],
  },
  {
    id: 'action-approve-all',
    title: 'Approve All Pending',
    description: 'Approve all pending requests',
    keywords: ['approve', 'all', 'pending', 'bulk', 'accept'],
    category: 'action',
    path: '/approval?action=approve-all',
    icon: 'CheckCheck',
    access: ['admin', 'manager'],
  },
  {
    id: 'action-refresh-data',
    title: 'Refresh Data',
    description: 'Refresh current page data',
    keywords: ['refresh', 'reload', 'update', 'sync', 'fetch'],
    category: 'action',
    path: '#refresh',
    icon: 'RefreshCw',
    shortcut: '⌘+R',
    access: ['admin', 'user', 'manager'],
  },
  {
    id: 'action-clear-notifications',
    title: 'Clear All Notifications',
    description: 'Mark all notifications as read',
    keywords: ['clear', 'notifications', 'read', 'dismiss', 'mark'],
    category: 'action',
    path: '#clear-notifications',
    icon: 'BellOff',
    access: ['admin', 'user', 'manager'],
  },
];

// Helper to filter search items by role
export const getSearchItemsForRole = (role: string): SearchItem[] => {
  return searchConfig.filter(
    (item) => !item.access || item.access.includes(role) || item.access.includes('*')
  );
};

// Helper to search items
export const searchItems = (query: string, role: string): SearchItem[] => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];

  const roleItems = getSearchItemsForRole(role);

  return roleItems
    .filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(lowerQuery);
      const matchDescription = item.description.toLowerCase().includes(lowerQuery);
      const matchKeywords = item.keywords.some((k) => k.toLowerCase().includes(lowerQuery));
      const matchCategory = item.category.toLowerCase().includes(lowerQuery);
      return matchTitle || matchDescription || matchKeywords || matchCategory;
    })
    .sort((a, b) => {
      // Prioritize exact title matches
      const aExact = a.title.toLowerCase() === lowerQuery;
      const bExact = b.title.toLowerCase() === lowerQuery;
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;

      // Then prioritize title starts with query
      const aStarts = a.title.toLowerCase().startsWith(lowerQuery);
      const bStarts = b.title.toLowerCase().startsWith(lowerQuery);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;

      // Then prioritize title contains
      const aTitle = a.title.toLowerCase().includes(lowerQuery);
      const bTitle = b.title.toLowerCase().includes(lowerQuery);
      if (aTitle && !bTitle) return -1;
      if (!aTitle && bTitle) return 1;

      // Finally sort by category priority
      const categoryOrder = ['page', 'module', 'sub-module', 'feature', 'action', 'component', 'sub-component', 'setting'];
      return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
    })
    .slice(0, 15); // Limit results
};

// Category labels and colors
export const categoryConfig: Record<
  SearchItem['category'],
  { label: string; color: string; bgColor: string; borderColor: string }
> = {
  page: {
    label: 'Page',
    color: 'text-blue-700 dark:text-blue-300',
    bgColor: 'bg-blue-100 dark:bg-blue-900/50',
    borderColor: 'border-blue-200 dark:border-blue-800'
  },
  module: {
    label: 'Module',
    color: 'text-purple-700 dark:text-purple-300',
    bgColor: 'bg-purple-100 dark:bg-purple-900/50',
    borderColor: 'border-purple-200 dark:border-purple-800'
  },
  'sub-module': {
    label: 'Sub-Module',
    color: 'text-violet-700 dark:text-violet-300',
    bgColor: 'bg-violet-100 dark:bg-violet-900/50',
    borderColor: 'border-violet-200 dark:border-violet-800'
  },
  feature: {
    label: 'Feature',
    color: 'text-green-700 dark:text-green-300',
    bgColor: 'bg-green-100 dark:bg-green-900/50',
    borderColor: 'border-green-200 dark:border-green-800'
  },
  component: {
    label: 'Component',
    color: 'text-orange-700 dark:text-orange-300',
    bgColor: 'bg-orange-100 dark:bg-orange-900/50',
    borderColor: 'border-orange-200 dark:border-orange-800'
  },
  'sub-component': {
    label: 'Sub-Component',
    color: 'text-amber-700 dark:text-amber-300',
    bgColor: 'bg-amber-100 dark:bg-amber-900/50',
    borderColor: 'border-amber-200 dark:border-amber-800'
  },
  setting: {
    label: 'Setting',
    color: 'text-gray-700 dark:text-gray-300',
    bgColor: 'bg-gray-100 dark:bg-gray-800',
    borderColor: 'border-gray-200 dark:border-gray-700'
  },
  action: {
    label: 'Action',
    color: 'text-red-700 dark:text-red-300',
    bgColor: 'bg-red-100 dark:bg-red-900/50',
    borderColor: 'border-red-200 dark:border-red-800'
  },
};

// Get grouped search results
export const getGroupedSearchResults = (query: string, role: string): Record<string, SearchItem[]> => {
  const results = searchItems(query, role);
  return results.reduce((acc, item) => {
    const category = item.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, SearchItem[]>);
};

// Get recent searches from localStorage
export const getRecentSearches = (): string[] => {
  try {
    const recent = localStorage.getItem('recentSearches');
    return recent ? JSON.parse(recent) : [];
  } catch {
    return [];
  }
};

// Save recent search to localStorage
export const saveRecentSearch = (query: string): void => {
  try {
    const recent = getRecentSearches();
    const updated = [query, ...recent.filter(q => q !== query)].slice(0, 5);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  } catch {
    // Ignore errors
  }
};

// Clear recent searches
export const clearRecentSearches = (): void => {
  try {
    localStorage.removeItem('recentSearches');
  } catch {
    // Ignore errors
  }
};

// Generate search items from route config
const generateSearchItemsFromRoutes = (routes: RouteConfig[], parentPath: string = ''): SearchItem[] => {
  const items: SearchItem[] = [];

  routes.forEach(route => {
    const fullPath = parentPath ? `${parentPath}/${route.path}` : route.path;

    // Add the page as a search item
    items.push({
      id: `route-${route.path.replace(/\//g, '-')}`,
      title: route.name,
      description: route.meta?.description || `Navigate to ${route.name}`,
      keywords: [
        route.name.toLowerCase(),
        ...route.breadcrumbPath.map(b => b.toLowerCase()),
        route.meta?.pageType || '',
        route.sideNavGroupName?.toLowerCase() || '',
      ].filter(Boolean),
      category: 'page',
      path: fullPath,
      icon: route.icon || 'FileText',
      access: route.access,
    });

    // Recursively process children
    if (route.children && route.children.length > 0) {
      items.push(...generateSearchItemsFromRoutes(route.children, fullPath));
    }
  });

  return items;
};

// Get all search items including dynamically generated from routes
export const getAllSearchItems = (role: string): SearchItem[] => {
  // Start with the static config
  const staticItems = searchConfig.filter(
    (item) => !item.access || item.access.includes(role) || item.access.includes('*')
  );

  // Generate items from routes
  const routeItems = generateSearchItemsFromRoutes(protectedRoutes);
  const filteredRouteItems = routeItems.filter(
    (item) => !item.access || item.access.includes(role) || item.access.includes('*')
  );

  // Merge and deduplicate (prefer static config)
  const existingPaths = new Set(staticItems.map(item => item.path));
  const uniqueRouteItems = filteredRouteItems.filter(item => !existingPaths.has(item.path));

  return [...staticItems, ...uniqueRouteItems];
};

// Enhanced search that includes route-generated items
export const searchAllItems = (query: string, role: string): SearchItem[] => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];

  const allItems = getAllSearchItems(role);

  return allItems
    .filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(lowerQuery);
      const matchDescription = item.description.toLowerCase().includes(lowerQuery);
      const matchKeywords = item.keywords.some((k) => k.toLowerCase().includes(lowerQuery));
      const matchCategory = item.category.toLowerCase().includes(lowerQuery);
      return matchTitle || matchDescription || matchKeywords || matchCategory;
    })
    .sort((a, b) => {
      // Prioritize exact title matches
      const aExact = a.title.toLowerCase() === lowerQuery;
      const bExact = b.title.toLowerCase() === lowerQuery;
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;

      // Then prioritize title starts with query
      const aStarts = a.title.toLowerCase().startsWith(lowerQuery);
      const bStarts = b.title.toLowerCase().startsWith(lowerQuery);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;

      // Then prioritize title contains
      const aTitle = a.title.toLowerCase().includes(lowerQuery);
      const bTitle = b.title.toLowerCase().includes(lowerQuery);
      if (aTitle && !bTitle) return -1;
      if (!aTitle && bTitle) return 1;

      // Finally sort by category priority
      const categoryOrder = ['page', 'module', 'sub-module', 'feature', 'action', 'component', 'sub-component', 'setting'];
      return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
    })
    .slice(0, 20); // Limit results
};
