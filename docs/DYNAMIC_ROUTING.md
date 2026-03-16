# Dynamic Routing & Navigation System

This document explains how the dynamic routing, sidebar navigation, and header breadcrumbs work using a single source of truth: the **Route Configuration**.

## 📁 Architecture Overview

```
src/
├── config/routes/
│   ├── public.routes.ts      # Public routes (landing pages)
│   ├── auth.routes.ts        # Auth routes (login, register)
│   └── protected.routes.ts   # Protected routes (dashboard, etc.)
├── types/
│   └── route-config.types.ts # Route configuration types
├── utils/
│   └── iconMap.tsx           # Icon name to component mapping
├── layouts/
│   └── ProtectedLayout.tsx   # Uses route config for sidebar/header
└── router/
    └── AppRoutes.tsx         # Dynamic route rendering
```

## 🔧 Route Configuration

### RouteConfig Interface

```typescript
interface RouteConfig {
  name: string;                    // Display name
  path: string;                    // Route path
  component?: React.LazyExoticComponent<any> | React.ComponentType<any>;
  showInSideNav: boolean;          // Show in sidebar navigation
  access: string[];                // Roles that can access
  isDefaultFor?: string[];         // Default route for these roles
  breadcrumbPath: string[];        // Breadcrumb trail
  sideNavGroupName?: string;       // Group name in sidebar
  icon?: string;                   // Icon name (maps to iconMap.tsx)
  order?: number;                  // Sort order in sidebar
  children?: RouteConfig[];        // Nested routes
  meta?: RouteMeta;                // Additional metadata
}

interface RouteMeta {
  title: string;                   // Page title
  description?: string;            // Page description
  requiresAuth?: boolean;          // Requires authentication
  layout?: 'default' | 'auth' | 'public';
  pageType?: 'analytics' | 'form' | 'list' | 'detail';
  permissions?: string[];          // Required permissions
  analytics?: {
    category: string;
    action: string;
  };
}
```

### Example Route Configuration

```typescript
// src/config/routes/protected.routes.ts
import { lazy } from 'react';
import { RouteConfig } from '@/types/route-config.types';

export const protectedRoutes: RouteConfig[] = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    component: lazy(() => import('@/pages/dashboard/DashboardPage')),
    showInSideNav: true,
    access: ['admin', 'user', 'manager'],
    isDefaultFor: ['admin', 'user', 'manager'],
    breadcrumbPath: ['Dashboard'],
    sideNavGroupName: 'Main',
    icon: 'dashboard',
    order: 1,
    meta: {
      title: 'Dashboard',
      description: 'Overview of your account and activities',
      requiresAuth: true,
      layout: 'default',
      pageType: 'analytics',
      analytics: {
        category: 'Dashboard',
        action: 'Dashboard_View',
      },
    },
  },
  {
    name: 'Staff Management',
    path: '/staff',
    component: lazy(() => import('@/pages/staff/StaffPage')),
    showInSideNav: true,
    access: ['admin', 'manager'],
    breadcrumbPath: ['Staff Management'],
    sideNavGroupName: 'Management',
    icon: 'staff-management',
    order: 4,
    children: [
      {
        name: 'All Staff',
        path: 'list',  // Results in /staff/list
        component: lazy(() => import('@/pages/staff/StaffListPage')),
        showInSideNav: true,
        access: ['admin', 'manager'],
        breadcrumbPath: ['Staff Management', 'All Staff'],
        icon: 'users',
        order: 1,
        meta: {
          title: 'All Staff',
          description: 'View all staff members',
          requiresAuth: true,
        },
      },
      {
        name: 'Add Staff',
        path: 'add',  // Results in /staff/add
        component: lazy(() => import('@/pages/staff/AddStaffPage')),
        showInSideNav: true,
        access: ['admin'],
        breadcrumbPath: ['Staff Management', 'Add Staff'],
        icon: 'user',
        order: 2,
        meta: {
          title: 'Add Staff',
          description: 'Add a new staff member',
          requiresAuth: true,
          permissions: ['staff:create'],
        },
      },
    ],
    meta: {
      title: 'Staff Management',
      description: 'Manage staff members and roles',
      requiresAuth: true,
    },
  },
];
```

## 🎨 Icon Mapping

Icons are mapped by name in `src/utils/iconMap.tsx`:

```typescript
// src/utils/iconMap.tsx
import React from 'react';

const icons: Record<string, React.FC<{ className?: string }>> = {
  dashboard: ({ className }) => (
    <svg className={className || "w-5 h-5"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10..." />
    </svg>
  ),
  'staff-management': ({ className }) => (
    <svg className={className || "w-5 h-5"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356..." />
    </svg>
  ),
  // ... more icons
};

// Get icon component by name
export const getIcon = (iconName: string | undefined): React.FC<{ className?: string }> => {
  if (!iconName) return DefaultIcon;
  return icons[iconName] || DefaultIcon;
};

// Render icon by name
export const renderIcon = (iconName: string | undefined, className?: string): React.ReactNode => {
  const IconComponent = getIcon(iconName);
  return <IconComponent className={className} />;
};
```

### Available Icon Names

| Icon Name | Description |
|-----------|-------------|
| `dashboard` | Dashboard/home icon |
| `transformers` | Lightning bolt icon |
| `tasks-maintenance` | Clipboard with checkmark |
| `staff-management` | Group of users |
| `users` | Multiple users |
| `user` | Single user |
| `purchase-requests` | Shopping cart |
| `approval-workflow` | Circle with checkmark |
| `reports` | Bar chart |
| `analytics` | Line chart |
| `settings` | Gear icon |
| `profile` | User in circle |
| `security` | Shield icon |
| `file` | Document icon |
| `search` | Magnifying glass |
| `bell` | Notification bell |
| `plus` | Plus sign |
| `edit` | Pencil icon |
| `trash` | Trash can |
| `eye` | View/eye icon |
| `download` | Download arrow |
| `upload` | Upload arrow |
| `filter` | Filter funnel |
| `calendar` | Calendar |
| `clock` | Clock |
| `check` | Checkmark |
| `warning` | Warning triangle |
| `error` | Error circle |
| `info` | Info circle |

### Adding a New Icon

```typescript
// In src/utils/iconMap.tsx, add to the icons object:
myNewIcon: ({ className }) => (
  <svg className={className || "w-5 h-5"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="..." />
  </svg>
),
```

Then use it in your route config:
```typescript
{
  name: 'My Page',
  path: '/my-page',
  icon: 'myNewIcon',  // References the icon in iconMap
  // ...
}
```

## 📍 Sidebar Navigation

The sidebar is **automatically generated** from the route configuration:

### How It Works

1. **Filter Routes**: Only routes with `showInSideNav: true` and matching user access are shown
2. **Group Routes**: Routes are grouped by `sideNavGroupName`
3. **Sort Routes**: Routes are sorted by `order`
4. **Render Icons**: Icons are rendered using the `iconMap`
5. **Handle Children**: Nested routes are shown as expandable menus

### Group Order

Groups appear in this order:
1. Main
2. Operations
3. Management
4. Admin
5. Other

### Example Sidebar Structure

```
┌─────────────────────────────┐
│ 🔌 PowerGrid               │
├─────────────────────────────┤
│ MAIN                        │
│   📊 Dashboard              │
├─────────────────────────────┤
│ OPERATIONS                  │
│   ⚡ Transformers           │
│   📋 Tasks & Maintenance    │
├─────────────────────────────┤
│ MANAGEMENT                  │
│   👥 Staff Management    ▼  │
│       • All Staff           │
│       • Add Staff           │
│   🛒 Purchase Requests      │
│   ✅ Approval Workflow      │
├─────────────────────────────┤
│ ADMIN                       │
│   📈 Reports             ▼  │
│       • Analytics           │
│       • Export              │
│   ⚙️ Settings            ▼  │
│       • Profile             │
│       • Security            │
└─────────────────────────────┘
```

## 🍞 Header & Breadcrumbs

The header automatically displays:

1. **Page Title**: From `meta.title` or `name`
2. **Description**: From `meta.description`
3. **Breadcrumbs**: From `breadcrumbPath` array

### How Breadcrumbs Work

```typescript
// Route config
{
  name: 'Add Staff',
  path: 'add',
  breadcrumbPath: ['Staff Management', 'Add Staff'],
  // ...
}

// Results in breadcrumb:
// Home / Staff Management / Add Staff
```

## 🔒 Access Control

### Route-Level Access

```typescript
{
  name: 'Admin Panel',
  path: '/admin',
  access: ['admin'],  // Only admin can see/access
  // ...
}
```

### Permission-Based Access

```typescript
{
  name: 'Delete Staff',
  path: '/staff/delete/:id',
  access: ['admin', 'manager'],
  meta: {
    permissions: ['staff:delete'],  // Requires specific permission
  },
  // ...
}
```

### Hiding from Sidebar

```typescript
{
  name: 'Edit Profile',
  path: '/profile/edit',
  showInSideNav: false,  // Not shown in sidebar, but route exists
  // ...
}
```

## 🚀 Adding a New Page

### Step 1: Create the Page Component

```typescript
// src/pages/inventory/InventoryPage.tsx
import React from 'react';

const InventoryPage: React.FC = () => {
  return (
    <div>
      <h1>Inventory Management</h1>
    </div>
  );
};

export default InventoryPage;
```

### Step 2: Add Icon (if needed)

```typescript
// src/utils/iconMap.tsx
inventory: ({ className }) => (
  <svg className={className || "w-5 h-5"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
),
```

### Step 3: Add Route Configuration

```typescript
// src/config/routes/protected.routes.ts
{
  name: 'Inventory',
  path: '/inventory',
  component: lazy(() => import('@/pages/inventory/InventoryPage')),
  showInSideNav: true,
  access: ['admin', 'manager'],
  breadcrumbPath: ['Inventory'],
  sideNavGroupName: 'Operations',
  icon: 'inventory',
  order: 4,
  meta: {
    title: 'Inventory Management',
    description: 'Manage stock and inventory levels',
    requiresAuth: true,
    pageType: 'list',
  },
}
```

### Step 4: Add to Global Search (optional)

```typescript
// src/config/search.config.ts
{
  id: 'inventory',
  title: 'Inventory Management',
  description: 'Manage stock and inventory levels',
  keywords: ['inventory', 'stock', 'items', 'warehouse'],
  category: 'page',
  path: '/inventory',
  icon: 'Package',
  access: ['admin', 'manager'],
}
```

That's it! The page will automatically:
- ✅ Appear in the sidebar (under Operations group)
- ✅ Have proper breadcrumbs
- ✅ Show correct page title
- ✅ Be protected by role-based access
- ✅ Be searchable via Global Search

## 📝 Best Practices

1. **Use Lazy Loading**: Always use `lazy()` for page components
   ```typescript
   component: lazy(() => import('@/pages/MyPage'))
   ```

2. **Consistent Naming**: Use consistent icon names across the app

3. **Group Organization**: Keep related routes in the same `sideNavGroupName`

4. **Order Carefully**: Use `order` to control sidebar item positions

5. **Descriptive Breadcrumbs**: Make breadcrumbs user-friendly
   ```typescript
   breadcrumbPath: ['Settings', 'Account', 'Security']
   ```

6. **Access Arrays**: Always include all roles that should have access
   ```typescript
   access: ['admin', 'manager', 'user']
   ```

7. **Metadata for SEO/Analytics**: Use `meta` for page-specific info
   ```typescript
   meta: {
     title: 'User Profile',
     description: 'View and edit your profile',
     analytics: { category: 'User', action: 'Profile_View' }
   }
   ```
