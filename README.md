# React Boilerplate

A comprehensive **React + TypeScript + Tailwind CSS 4** project with:
- 🛣️ **Dynamic Route Generation** from JSON configuration
- 🔐 **API Interceptor** with JWT authentication, caching, and retry logic
- 🔒 **Role-Based Access Control** (RBAC) at page and component level
- 🎨 **Theme System** with Dark/Light mode support
- ⚡ **Vite** for fast development and builds

> **Demo**: Login with different roles to see RBAC in action!

---

## 📁 Project Structure

```
src/
├── api/
│   ├── index.ts              # Main API exports
│   ├── types.ts              # TypeScript interfaces (ApiResponse, etc.)
│   ├── endpoints.ts          # Centralized API endpoints
│   ├── axiosInstance.ts      # Axios with interceptors
│   ├── cache.ts              # In-memory response cache
│   └── tokenManager.ts       # JWT token handling via cookies
├── config/
│   ├── rbac.config.ts        # RBAC rules configuration (JSON-based)
│   └── routes/
│       ├── public.routes.ts  # Public route configurations
│       ├── auth.routes.ts    # Auth route configurations
│       ├── protected.routes.ts # Protected route configurations
│       └── index.ts          # Route exports
├── context/
│   ├── AuthContext.tsx       # Authentication context & provider
│   ├── RBACContext.tsx       # RBAC context & provider
│   ├── RouteContext.tsx      # Route context for breadcrumbs
│   ├── ThemeContext.tsx      # Theme/dark mode context
│   └── index.ts
├── components/
│   ├── RBAC.tsx              # RBAC components (RBAC, RBACButton, RBACRoute)
│   ├── ThemeToggle.tsx       # Theme toggle button/dropdown
│   └── index.ts
├── hooks/
│   └── useApi.ts             # React hooks for API calls
├── pages/
│   ├── auth/                 # Login, Register, Forgot Password
│   ├── dashboard/            # Dashboard pages
│   ├── public/               # Public pages (Home, About, Contact)
│   ├── reports/              # Reports pages
│   ├── settings/             # Settings pages
│   └── users/                # User management pages
├── router/
│   ├── AppRoutes.tsx         # Main route renderer
│   ├── components/           # Route components (NotFound, Loading, etc.)
│   ├── guards/               # AccessGuard, GuestGuard
│   ├── layouts/              # PublicLayout, AuthLayout, ProtectedLayout
│   └── index.ts
├── services/
│   ├── authService.ts        # Authentication API service
│   └── userService.ts        # User CRUD service
├── types/
│   └── route-config.types.ts # Route configuration types
├── App.tsx                   # Main app component
├── main.tsx                  # Entry point
└── index.css                 # Theme configuration & styles
```

---

## 🎨 Theme System (Dark/Light Mode)

### Features

- **Three theme modes**: Light, Dark, and System (follows OS preference)
- **Persistent**: Theme preference saved to localStorage
- **No flash**: Theme applied before React hydration
- **CSS Variables**: Easy to customize colors
- **Smooth transitions**: Animated color changes

### Theme Configuration

The theme is configured in `src/index.css` using CSS custom properties:

```css
:root {
  --background: #ffffff;
  --foreground: oklch(0.145 0 0);
  --primary: #030213;
  --secondary: oklch(0.95 0.0058 264.53);
  --muted: #ececf0;
  --accent: #e9ebef;
  --destructive: #d4183d;
  --border: rgba(0, 0, 0, 0.1);
  --card: #ffffff;
  /* ... more variables */
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  /* ... dark mode overrides */
}
```

### Using Theme in Components

```tsx
import { useTheme } from '@/context';

function MyComponent() {
  const { theme, isDark, setTheme, toggleTheme } = useTheme();

  return (
    <div className="bg-background text-foreground">
      <p>Current theme: {theme}</p>
      <p>Is dark mode: {isDark ? 'Yes' : 'No'}</p>
      
      {/* Toggle button */}
      <button onClick={toggleTheme}>
        Toggle Dark Mode
      </button>
      
      {/* Set specific theme */}
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('system')}>System</button>
    </div>
  );
}
```

### Theme Toggle Components

```tsx
import { ThemeToggle, ThemeToggleButton } from '@/components';

// Simple toggle (light/dark only)
<ThemeToggle showSystemOption={false} />

// Dropdown with all options
<ThemeToggle showSystemOption={true} />

// Cycling button (light → dark → system)
<ThemeToggleButton />
```

### Available CSS Color Classes

Use these Tailwind classes that automatically switch with the theme:

| Class | Light Mode | Dark Mode |
|-------|------------|-----------|
| `bg-background` | White | Dark slate |
| `text-foreground` | Black | White |
| `bg-card` | White | Dark slate |
| `bg-primary` | Dark | Light |
| `bg-secondary` | Light gray | Dark gray |
| `bg-muted` | Light gray | Dark gray |
| `bg-accent` | Light gray | Dark gray |
| `bg-destructive` | Red | Dark red |
| `border-border` | Light | Dark |
| `bg-sidebar` | Light | Dark |

---

## 🔒 RBAC (Role-Based Access Control)

### Overview

The RBAC system provides fine-grained access control at both **page-level** and **component-level** using a JSON-based configuration.

### Features

- ✅ **JSON-based configuration** - All rules in one file
- ✅ **Page-level access control** - Protect entire pages
- ✅ **Component-level access control** - Show/hide buttons, sections
- ✅ **Role-based checks** - Check user roles
- ✅ **Permission-based checks** - Check specific permissions
- ✅ **AND/OR conditions** - Flexible rule combinations
- ✅ **Role hierarchy** - Support for role inheritance
- ✅ **React components** - `<RBAC>`, `<RBACButton>`, `<RBACRoute>`
- ✅ **HOC support** - `withRBAC()` higher-order component
- ✅ **Hooks** - `useRBAC()` for programmatic checks

### RBAC Configuration File

```typescript
// src/config/rbac.config.ts
export interface RBACRule {
  roles?: string[];           // Roles that can access
  permissions?: string[];     // Permissions required
  condition?: 'AND' | 'OR';   // How to combine roles & permissions
  description?: string;       // Documentation
}

export const rbacConfig: RBACConfig = {
  // Page-level access
  'page:dashboard': { 
    roles: ['admin', 'user', 'manager'], 
    condition: 'OR' 
  },
  'page:users': { 
    roles: ['admin', 'manager'], 
    condition: 'OR' 
  },
  'page:settings': { 
    roles: ['admin'], 
    condition: 'OR' 
  },
  
  // Button/action access
  'btn:create-user': { 
    roles: ['admin'], 
    permissions: ['user:create'], 
    condition: 'AND'  // Must be admin AND have permission
  },
  'btn:delete-user': { 
    roles: ['admin'], 
    permissions: ['user:delete'], 
    condition: 'AND' 
  },
  'btn:edit-user': { 
    roles: ['admin', 'manager'], 
    permissions: ['user:edit'], 
    condition: 'OR'  // Can be admin OR manager OR have permission
  },
  
  // Section access
  'section:admin-panel': { 
    roles: ['admin'], 
    condition: 'OR' 
  },
  'section:analytics': { 
    roles: ['admin', 'analyst', 'manager'], 
    condition: 'OR' 
  },
  
  // Feature flags
  'feature:beta': { 
    roles: ['admin', 'beta-tester'], 
    condition: 'OR' 
  },
};
```

### Naming Convention

| Prefix | Usage | Example |
|--------|-------|---------|
| `page:*` | Page-level access | `page:users`, `page:settings` |
| `btn:*` | Button/action access | `btn:create-user`, `btn:delete` |
| `section:*` | Section/panel access | `section:admin-panel` |
| `feature:*` | Feature flags | `feature:beta`, `feature:dark-mode` |
| `menu:*` | Menu item visibility | `menu:admin`, `menu:reports` |
| `api:*` | API endpoint access | `api:users:write` |

### Using RBAC Components

#### 1. Basic RBAC Component

```tsx
import { RBAC } from '@/components/RBAC';

// Using componentId (from config)
<RBAC componentId="btn:create-user">
  <button>Create User</button>
</RBAC>

// Using inline roles
<RBAC roles={['admin', 'manager']}>
  <AdminPanel />
</RBAC>

// Using inline permissions
<RBAC permissions={['user:delete']}>
  <DeleteButton />
</RBAC>

// With fallback for no access
<RBAC 
  componentId="btn:delete-user"
  fallback={<button disabled>Delete (No Permission)</button>}
>
  <button>Delete User</button>
</RBAC>

// AND condition (must have role AND permission)
<RBAC 
  roles={['admin']} 
  permissions={['user:delete']} 
  condition="AND"
>
  <DangerousAction />
</RBAC>
```

#### 2. RBAC Route Guard

```tsx
import { RBACRoute } from '@/components/RBAC';

// In your routes
<Route path="/admin" element={
  <RBACRoute componentId="page:admin">
    <AdminPage />
  </RBACRoute>
} />

// With custom access denied component
<RBACRoute 
  componentId="page:settings"
  AccessDeniedComponent={CustomAccessDenied}
>
  <SettingsPage />
</RBACRoute>
```

#### 3. RBAC Button

```tsx
import { RBACButton } from '@/components/RBAC';

// Hides button if no access
<RBACButton 
  componentId="btn:delete-user"
  onClick={handleDelete}
  className="bg-red-500 text-white px-4 py-2 rounded"
>
  Delete User
</RBACButton>

// Shows disabled button if no access
<RBACButton 
  componentId="btn:delete-user"
  showDisabled
  disabledTitle="You don't have permission to delete users"
  onClick={handleDelete}
>
  Delete User
</RBACButton>
```

#### 4. Higher-Order Component (HOC)

```tsx
import { withRBAC } from '@/components/RBAC';

// Wrap any component with RBAC
const ProtectedAdminPanel = withRBAC(AdminPanel, {
  componentId: 'section:admin-panel'
});

// With inline roles
const ProtectedExport = withRBAC(ExportButton, {
  permissions: ['data:export'],
  FallbackComponent: DisabledExportButton
});

// Usage
<ProtectedAdminPanel />
<ProtectedExport />
```

#### 5. useRBAC Hook

```tsx
import { useRBAC } from '@/context/RBACContext';

function MyComponent() {
  const { 
    can, 
    canAny, 
    canAll, 
    hasRole, 
    hasPermission,
    isAdmin,
    user 
  } = useRBAC();

  // Check single access
  if (can('btn:create-user')) {
    // Show create button
  }

  // Check any of multiple
  if (canAny(['page:users', 'page:reports'])) {
    // Show navigation
  }

  // Check all required
  if (canAll(['btn:edit-user', 'btn:delete-user'])) {
    // Show bulk actions
  }

  // Direct role check
  if (hasRole('admin')) {
    // Admin-specific logic
  }

  // Direct permission check
  if (hasPermission('data:export')) {
    // Export logic
  }

  // Convenience check
  if (isAdmin) {
    // Admin logic
  }

  return (
    <div>
      <p>Welcome, {user?.name}</p>
      {can('section:analytics') && <AnalyticsSection />}
    </div>
  );
}
```

### Role Hierarchy

```typescript
// src/config/rbac.config.ts
export const roleHierarchy = [
  'guest',      // Level 0
  'user',       // Level 1
  'analyst',    // Level 2
  'manager',    // Level 3
  'admin',      // Level 4
  'super-admin' // Level 5
];

// Check minimum role level
const { hasMinRole } = useRBAC();
if (hasMinRole('manager')) {
  // User is manager or higher (admin, super-admin)
}
```

### Permission Groups

```typescript
// src/config/rbac.config.ts
export const permissionGroups = {
  'user:full': ['user:create', 'user:read', 'user:edit', 'user:delete'],
  'user:manage': ['user:read', 'user:edit'],
  'data:full': ['data:read', 'data:export', 'data:import'],
  'admin:full': ['*'], // Wildcard for all permissions
};

// Assign a group to a user instead of individual permissions
const user = {
  role: 'manager',
  permissions: ['user:manage', 'data:full'] // Expands automatically
};
```

### Complete Example

```tsx
function UsersPage() {
  const { can } = useRBAC();

  return (
    <div>
      <header className="flex justify-between">
        <h1>Users</h1>
        
        {/* Create button - Admin only with user:create permission */}
        <RBAC componentId="btn:create-user">
          <button className="btn-primary">Add User</button>
        </RBAC>
      </header>

      <table>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>
                {/* Edit - Admin or Manager */}
                <RBAC componentId="btn:edit-user">
                  <button>Edit</button>
                </RBAC>
                
                {/* Delete - Admin only */}
                <RBAC 
                  componentId="btn:delete-user"
                  fallback={<span className="text-gray-400">Delete</span>}
                >
                  <button className="text-red-500">Delete</button>
                </RBAC>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Analytics section - Admin, Manager, Analyst */}
      <RBAC componentId="section:analytics">
        <AnalyticsSection />
      </RBAC>

      {/* Admin-only section */}
      <RBAC componentId="section:admin-panel">
        <AdminControlPanel />
      </RBAC>

      {/* Programmatic check */}
      {can('feature:beta') && <BetaFeatures />}
    </div>
  );
}
```

### Adding New RBAC Rules

1. **Add rule to config:**
```typescript
// src/config/rbac.config.ts
'btn:approve-order': {
  roles: ['admin', 'manager'],
  permissions: ['order:approve'],
  condition: 'OR',
  description: 'Approve order button',
},
```

2. **Use in component:**
```tsx
<RBAC componentId="btn:approve-order">
  <button>Approve Order</button>
</RBAC>
```

That's it! No code changes needed - just update the JSON config.

---

## 🛣️ Dynamic Route Generation

### Route Configuration Interface

```typescript
// src/types/route-config.types.ts
export interface RouteConfig {
  name: string;                    // Route display name
  path: string;                    // URL path
  component?: LazyComponent;       // React component (lazy loaded)
  showInSideNav: boolean;          // Show in navigation menu
  access: string[];                // Allowed roles ["admin", "user"] or ["*"]
  isDefaultFor?: string[];         // Default route for specific roles
  breadcrumbPath: string[];        // Breadcrumb trail
  sideNavGroupName?: string;       // Navigation group
  icon?: string;                   // Icon identifier
  order?: number;                  // Menu order
  children?: RouteConfig[];        // Nested routes
  meta?: RouteMeta;                // Additional metadata
}

export interface RouteMeta {
  title: string;                   // Page title
  description?: string;            // Meta description
  requiresAuth?: boolean;          // Requires authentication
  layout?: 'default' | 'auth' | 'dashboard' | 'public';
  pageType?: 'analytics' | 'form' | 'list' | 'detail';
  permissions?: string[];          // Required permissions
  features?: string[];             // Required feature flags
  refreshInterval?: number;        // Auto-refresh in ms
}
```

### Example Route Configuration

```typescript
// src/config/routes/protected.routes.ts
import { lazy } from 'react';
import { RouteConfig } from '@/types';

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
      requiresAuth: true,
      layout: 'dashboard',
      pageType: 'analytics',
    },
  },
  // ... more routes
];
```

---

## 🔐 API Interceptor

### Features

1. **JWT Token from Cookies**
   - Secure cookie storage with `sameSite: strict`
   - Automatic token attachment to requests

2. **Configurable Auth per Request**
   - `requiresAuth: false` for public endpoints

3. **Auto Token Refresh on 401**
   - Automatic refresh token flow
   - Request queuing during refresh
   - Redirect to login on failure

4. **Configurable Retry Logic**
   - `retryCount` per request (default: 3)
   - Exponential backoff delay
   - Retries on 5xx errors and network failures

5. **Response Caching**
   - `enableCache: true` for GET requests
   - `cacheTTL` in milliseconds
   - Pattern-based cache invalidation

### API Response Interface

```typescript
// src/api/types.ts
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  status: 'success' | 'failed';
}

export interface RequestConfig extends AxiosRequestConfig {
  requiresAuth?: boolean;    // Default: true - attach JWT token
  retryCount?: number;       // Default: 3 - number of retry attempts
  enableCache?: boolean;     // Default: false - enable response caching
  cacheTTL?: number;         // Default: 300000 (5min) - cache time-to-live
  _retry?: boolean;          // Internal: track retry state
  _retryCount?: number;      // Internal: current retry count
}
```

---

## 📡 API Integration Guide

### Table of Contents
- [Basic Setup](#basic-setup)
- [Making API Calls](#making-api-calls)
- [Creating Service Layers](#creating-service-layers)
- [Using React Hooks](#using-react-hooks)
- [Error Handling](#error-handling)
- [Caching Strategies](#caching-strategies)
- [Retry Configuration](#retry-configuration)
- [Authentication Flow](#authentication-flow)

---

### Basic Setup

#### 1. Configure Environment Variables

```env
# .env
VITE_API_BASE_URL=https://api.yourservice.com
VITE_API_TIMEOUT=30000
```

#### 2. Define API Endpoints

```typescript
// src/api/endpoints.ts
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  USERS: {
    LIST: '/users',
    DETAIL: (id: string) => `/users/${id}`,
    CREATE: '/users',
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },
  PRODUCTS: {
    LIST: '/products',
    DETAIL: (id: string) => `/products/${id}`,
    SEARCH: '/products/search',
  },
  // Add more endpoints...
};
```

---

### Making API Calls

#### Import API Functions

```typescript
import { apiGet, apiPost, apiPut, apiPatch, apiDelete } from '@/api';
```

#### GET Request

```typescript
// Simple GET
const response = await apiGet<User[]>('/users');
console.log(response.data); // User[]

// GET with query parameters
const response = await apiGet<User[]>('/users', {
  params: {
    page: 1,
    limit: 10,
    search: 'john',
    status: 'active',
  },
});

// GET with path parameter
const userId = '123';
const response = await apiGet<User>(`/users/${userId}`);
```

#### POST Request

```typescript
// Create a new resource
const response = await apiPost<User>('/users', {
  name: 'John Doe',
  email: 'john@example.com',
  role: 'user',
});

// POST with FormData (file upload)
const formData = new FormData();
formData.append('file', selectedFile);
formData.append('title', 'Document Title');

const response = await apiPost<UploadResponse>('/uploads', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});
```

#### PUT Request (Full Update)

```typescript
const response = await apiPut<User>(`/users/${userId}`, {
  name: 'John Updated',
  email: 'john.updated@example.com',
  role: 'admin',
  status: 'active',
});
```

#### PATCH Request (Partial Update)

```typescript
const response = await apiPatch<User>(`/users/${userId}`, {
  status: 'inactive',
});
```

#### DELETE Request

```typescript
const response = await apiDelete<void>(`/users/${userId}`);
```

---

### Creating Service Layers

#### Basic Service Pattern

```typescript
// src/services/userService.ts
import { apiGet, apiPost, apiPut, apiDelete } from '@/api';
import { API_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse } from '@/api/types';

// Define types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'manager';
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
  role: User['role'];
}

export interface UpdateUserDTO {
  name?: string;
  email?: string;
  role?: User['role'];
  status?: User['status'];
}

export interface UserListParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  status?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Service object
export const userService = {
  // Get paginated list
  async getUsers(params?: UserListParams): Promise<ApiResponse<PaginatedResponse<User>>> {
    return apiGet<PaginatedResponse<User>>(API_ENDPOINTS.USERS.LIST, {
      params,
      enableCache: true,
      cacheTTL: 30000, // 30 seconds
    });
  },

  // Get single user
  async getUserById(id: string): Promise<ApiResponse<User>> {
    return apiGet<User>(API_ENDPOINTS.USERS.DETAIL(id), {
      enableCache: true,
      cacheTTL: 60000, // 1 minute
    });
  },

  // Create user
  async createUser(data: CreateUserDTO): Promise<ApiResponse<User>> {
    return apiPost<User>(API_ENDPOINTS.USERS.CREATE, data);
  },

  // Update user
  async updateUser(id: string, data: UpdateUserDTO): Promise<ApiResponse<User>> {
    return apiPut<User>(API_ENDPOINTS.USERS.UPDATE(id), data);
  },

  // Delete user
  async deleteUser(id: string): Promise<ApiResponse<void>> {
    return apiDelete<void>(API_ENDPOINTS.USERS.DELETE(id));
  },

  // Bulk operations
  async deleteUsers(ids: string[]): Promise<ApiResponse<void>> {
    return apiPost<void>('/users/bulk-delete', { ids });
  },
};
```

#### Auth Service Example

```typescript
// src/services/authService.ts
import { apiPost, apiGet } from '@/api';
import { tokenManager } from '@/api/tokenManager';
import { API_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse } from '@/api/types';

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  tokens: AuthTokens;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> {
    const response = await apiPost<LoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials,
      { requiresAuth: false } // Public endpoint
    );

    if (response.status === 'success') {
      // Store tokens in cookies
      tokenManager.setAccessToken(response.data.tokens.accessToken);
      tokenManager.setRefreshToken(response.data.tokens.refreshToken);
    }

    return response;
  },

  async logout(): Promise<void> {
    try {
      await apiPost(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      // Always clear tokens even if API fails
      tokenManager.clearTokens();
    }
  },

  async register(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<ApiResponse<LoginResponse>> {
    return apiPost<LoginResponse>(API_ENDPOINTS.AUTH.REGISTER, data, {
      requiresAuth: false,
    });
  },

  async forgotPassword(email: string): Promise<ApiResponse<{ message: string }>> {
    return apiPost(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email }, {
      requiresAuth: false,
    });
  },

  async resetPassword(token: string, password: string): Promise<ApiResponse<void>> {
    return apiPost(API_ENDPOINTS.AUTH.RESET_PASSWORD, { token, password }, {
      requiresAuth: false,
    });
  },

  async getCurrentUser(): Promise<ApiResponse<LoginResponse['user']>> {
    return apiGet('/auth/me');
  },

  async refreshToken(): Promise<ApiResponse<AuthTokens>> {
    const refreshToken = tokenManager.getRefreshToken();
    return apiPost<AuthTokens>(API_ENDPOINTS.AUTH.REFRESH, { refreshToken }, {
      requiresAuth: false,
    });
  },
};
```

#### Product Service with Search

```typescript
// src/services/productService.ts
import { apiGet, apiPost, apiPut, apiDelete } from '@/api';
import { apiCache } from '@/api/cache';
import type { ApiResponse } from '@/api/types';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images: string[];
}

export interface ProductFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: 'name' | 'price' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export const productService = {
  async getProducts(filters?: ProductFilters) {
    return apiGet<{ items: Product[]; total: number }>('/products', {
      params: filters,
      enableCache: true,
      cacheTTL: 60000, // 1 minute
    });
  },

  async getProductById(id: string) {
    return apiGet<Product>(`/products/${id}`, {
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
    });
  },

  async createProduct(data: Omit<Product, 'id'>) {
    const response = await apiPost<Product>('/products', data);
    
    // Invalidate product list cache after creating
    apiCache.invalidateByPattern('/products');
    
    return response;
  },

  async updateProduct(id: string, data: Partial<Product>) {
    const response = await apiPut<Product>(`/products/${id}`, data);
    
    // Invalidate caches
    apiCache.invalidateByPattern('/products');
    apiCache.invalidate(`/products/${id}`);
    
    return response;
  },

  async deleteProduct(id: string) {
    const response = await apiDelete<void>(`/products/${id}`);
    
    // Invalidate caches
    apiCache.invalidateByPattern('/products');
    
    return response;
  },

  async searchProducts(query: string) {
    return apiGet<Product[]>('/products/search', {
      params: { q: query },
      enableCache: true,
      cacheTTL: 30000,
    });
  },
};
```

---

### Using React Hooks

#### Basic useApi Hook

```typescript
// src/hooks/useApi.ts
import { useState, useCallback } from 'react';
import type { ApiResponse } from '@/api/types';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiOptions {
  immediate?: boolean;
}

export function useApi<T, Args extends unknown[] = []>(
  apiFunc: (...args: Args) => Promise<ApiResponse<T>>,
  options: UseApiOptions = {}
) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: options.immediate ?? false,
    error: null,
  });

  const execute = useCallback(async (...args: Args) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    
    try {
      const response = await apiFunc(...args);
      
      if (response.status === 'success') {
        setState({ data: response.data, loading: false, error: null });
        return response;
      } else {
        setState({ data: null, loading: false, error: response.message });
        return response;
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
      setState({ data: null, loading: false, error: errorMessage });
      throw error;
    }
  }, [apiFunc]);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
}
```

#### Using useApi in Components

```typescript
// Example: User List Component
import { useEffect } from 'react';
import { useApi } from '@/hooks/useApi';
import { userService } from '@/services/userService';

function UserList() {
  const { 
    data: users, 
    loading, 
    error, 
    execute: fetchUsers 
  } = useApi(userService.getUsers);

  useEffect(() => {
    fetchUsers({ page: 1, limit: 10 });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {users?.items.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

#### Advanced: useFetch Hook with Dependencies

```typescript
// src/hooks/useFetch.ts
import { useState, useEffect, useCallback, useRef } from 'react';
import type { ApiResponse } from '@/api/types';

interface UseFetchOptions<T> {
  enabled?: boolean;
  refetchOnWindowFocus?: boolean;
  refetchInterval?: number;
  onSuccess?: (data: T) => void;
  onError?: (error: string) => void;
}

export function useFetch<T>(
  fetchFn: () => Promise<ApiResponse<T>>,
  deps: React.DependencyList = [],
  options: UseFetchOptions<T> = {}
) {
  const {
    enabled = true,
    refetchOnWindowFocus = false,
    refetchInterval,
    onSuccess,
    onError,
  } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);

  const fetch = useCallback(async () => {
    if (!enabled) return;
    
    setLoading(true);
    setError(null);

    try {
      const response = await fetchFn();
      
      if (!mountedRef.current) return;

      if (response.status === 'success') {
        setData(response.data);
        onSuccess?.(response.data);
      } else {
        setError(response.message);
        onError?.(response.message);
      }
    } catch (err: any) {
      if (!mountedRef.current) return;
      const message = err.response?.data?.message || err.message;
      setError(message);
      onError?.(message);
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [fetchFn, enabled, ...deps]);

  // Initial fetch and dependency changes
  useEffect(() => {
    fetch();
  }, [fetch]);

  // Refetch on window focus
  useEffect(() => {
    if (!refetchOnWindowFocus) return;

    const handleFocus = () => fetch();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [fetch, refetchOnWindowFocus]);

  // Refetch interval
  useEffect(() => {
    if (!refetchInterval) return;

    const intervalId = setInterval(fetch, refetchInterval);
    return () => clearInterval(intervalId);
  }, [fetch, refetchInterval]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  return { data, loading, error, refetch: fetch };
}
```

#### Using useFetch

```typescript
function ProductDetail({ productId }: { productId: string }) {
  const { data: product, loading, error, refetch } = useFetch(
    () => productService.getProductById(productId),
    [productId], // Re-fetch when productId changes
    {
      enabled: !!productId,
      refetchOnWindowFocus: true,
      onSuccess: (data) => console.log('Product loaded:', data.name),
      onError: (error) => console.error('Failed to load:', error),
    }
  );

  if (loading) return <ProductSkeleton />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;
  if (!product) return <NotFound />;

  return <ProductCard product={product} />;
}
```

#### Mutation Hook for Create/Update/Delete

```typescript
// src/hooks/useMutation.ts
import { useState, useCallback } from 'react';
import type { ApiResponse } from '@/api/types';

interface UseMutationOptions<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: string) => void;
}

export function useMutation<T, TVariables>(
  mutationFn: (variables: TVariables) => Promise<ApiResponse<T>>,
  options: UseMutationOptions<T> = {}
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const mutate = useCallback(async (variables: TVariables) => {
    setLoading(true);
    setError(null);

    try {
      const response = await mutationFn(variables);

      if (response.status === 'success') {
        setData(response.data);
        options.onSuccess?.(response.data);
        return response;
      } else {
        setError(response.message);
        options.onError?.(response.message);
        return response;
      }
    } catch (err: any) {
      const message = err.response?.data?.message || err.message;
      setError(message);
      options.onError?.(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [mutationFn, options]);

  return { mutate, loading, error, data, reset: () => setError(null) };
}
```

#### Using useMutation

```typescript
function CreateUserForm() {
  const { mutate: createUser, loading, error } = useMutation(
    userService.createUser,
    {
      onSuccess: (user) => {
        toast.success(`User ${user.name} created!`);
        navigate('/users');
      },
      onError: (error) => {
        toast.error(`Failed: ${error}`);
      },
    }
  );

  const handleSubmit = async (formData: CreateUserDTO) => {
    await createUser(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <Alert variant="error">{error}</Alert>}
      {/* Form fields */}
      <Button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create User'}
      </Button>
    </form>
  );
}
```

---

### Error Handling

#### Global Error Handler

```typescript
// src/api/axiosInstance.ts (already configured)
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // Handle different error types
    if (error.response) {
      switch (error.response.status) {
        case 400:
          // Bad Request - validation errors
          console.error('Validation Error:', error.response.data);
          break;
        case 401:
          // Unauthorized - token refresh handled automatically
          break;
        case 403:
          // Forbidden - no permission
          console.error('Access Denied');
          break;
        case 404:
          // Not Found
          console.error('Resource not found');
          break;
        case 422:
          // Unprocessable Entity
          console.error('Invalid data:', error.response.data);
          break;
        case 429:
          // Too Many Requests
          console.error('Rate limited');
          break;
        case 500:
          // Server Error - retry logic handles this
          console.error('Server error');
          break;
      }
    } else if (error.request) {
      // Network error
      console.error('Network error - check connection');
    }
    
    return Promise.reject(error);
  }
);
```

#### Component-Level Error Handling

```typescript
// Using try-catch
async function handleDelete(id: string) {
  try {
    await userService.deleteUser(id);
    toast.success('User deleted');
    refetch();
  } catch (error: any) {
    if (error.response?.status === 404) {
      toast.error('User not found');
    } else if (error.response?.status === 403) {
      toast.error('You do not have permission to delete users');
    } else {
      toast.error('Failed to delete user');
    }
  }
}

// Using useMutation error handling
const { mutate, error } = useMutation(userService.deleteUser, {
  onError: (error) => {
    toast.error(error);
  },
});
```

#### Error Boundary Integration

```typescript
// For API errors in components wrapped with AsyncBoundary
import { AsyncBoundary } from '@/components/ErrorBoundary';

function UserSection() {
  return (
    <AsyncBoundary
      errorFallback={(error, retry) => (
        <Card className="p-6 text-center">
          <h3 className="text-lg font-medium text-destructive">
            Failed to load users
          </h3>
          <p className="text-muted-foreground">{error.message}</p>
          <Button onClick={retry} className="mt-4">
            Try Again
          </Button>
        </Card>
      )}
      loadingFallback={<UserListSkeleton />}
    >
      <UserList />
    </AsyncBoundary>
  );
}
```

---

### Caching Strategies

#### Enable Caching on Requests

```typescript
// Cache for 30 seconds
const response = await apiGet<User[]>('/users', {
  enableCache: true,
  cacheTTL: 30000,
});

// Cache for 5 minutes (default)
const response = await apiGet<Product>('/products/123', {
  enableCache: true,
});

// Cache for 1 hour
const response = await apiGet<Settings>('/settings', {
  enableCache: true,
  cacheTTL: 3600000,
});
```

#### Cache Invalidation

```typescript
import { apiCache } from '@/api/cache';

// Invalidate specific URL
apiCache.invalidate('/users/123');

// Invalidate by pattern (all matching URLs)
apiCache.invalidateByPattern('/users');
apiCache.invalidateByPattern('/products');

// Clear entire cache
apiCache.clear();

// Check cache size
console.log('Cached items:', apiCache.size());
```

#### Smart Cache Invalidation in Services

```typescript
// src/services/userService.ts
export const userService = {
  async createUser(data: CreateUserDTO) {
    const response = await apiPost<User>('/users', data);
    
    // After successful creation, invalidate list cache
    if (response.status === 'success') {
      apiCache.invalidateByPattern('/users');
    }
    
    return response;
  },

  async updateUser(id: string, data: UpdateUserDTO) {
    const response = await apiPut<User>(`/users/${id}`, data);
    
    if (response.status === 'success') {
      // Invalidate both list and detail cache
      apiCache.invalidateByPattern('/users');
      apiCache.invalidate(`/users/${id}`);
    }
    
    return response;
  },

  async deleteUser(id: string) {
    const response = await apiDelete<void>(`/users/${id}`);
    
    if (response.status === 'success') {
      apiCache.invalidateByPattern('/users');
    }
    
    return response;
  },
};
```

#### Cache Utilities

```typescript
// src/api/cache.ts - Available methods
export const apiCache = {
  // Get cached data
  get<T>(key: string): T | null,
  
  // Set cache with TTL
  set<T>(key: string, data: T, ttl: number): void,
  
  // Check if cache exists and is valid
  has(key: string): boolean,
  
  // Remove specific cache entry
  invalidate(key: string): void,
  
  // Remove all matching cache entries
  invalidateByPattern(pattern: string): void,
  
  // Clear all cache
  clear(): void,
  
  // Get cache size
  size(): number,
};
```

---

### Retry Configuration

#### Per-Request Retry

```typescript
// Retry up to 5 times
const response = await apiGet('/unstable-endpoint', {
  retryCount: 5,
});

// No retry
const response = await apiGet('/one-shot-endpoint', {
  retryCount: 0,
});
```

#### Retry Logic Details

The retry system uses **exponential backoff**:
- Attempt 1: Immediate
- Attempt 2: 1 second delay
- Attempt 3: 2 seconds delay
- Attempt 4: 4 seconds delay
- And so on...

Retries happen for:
- Network errors (no response)
- 5xx server errors (500, 502, 503, 504)

Retries do NOT happen for:
- 4xx client errors (400, 401, 403, 404)
- Successful responses
- Explicitly disabled (`retryCount: 0`)

```typescript
// How retry is implemented (in axiosInstance.ts)
const shouldRetry = (error: AxiosError, config: RequestConfig): boolean => {
  const retryCount = config.retryCount ?? DEFAULT_RETRY_COUNT;
  const currentRetry = config._retryCount ?? 0;
  
  // Check if we have retries left
  if (currentRetry >= retryCount) return false;
  
  // Only retry on network errors or 5xx
  if (!error.response) return true; // Network error
  if (error.response.status >= 500) return true;
  
  return false;
};
```

---

### Authentication Flow

#### Login Flow

```typescript
// 1. User submits login form
async function handleLogin(email: string, password: string) {
  const response = await authService.login({ email, password });
  
  if (response.status === 'success') {
    // Tokens are automatically stored by authService
    // Navigate to dashboard
    navigate('/dashboard');
  }
}

// 2. Tokens are stored in cookies (tokenManager.ts)
// - accessToken: Short-lived (15 min - 1 hour)
// - refreshToken: Long-lived (7 days - 30 days)

// 3. All subsequent requests automatically include the token
// (handled by axios interceptor)
```

#### Auto Token Refresh

```typescript
// When a request fails with 401:
// 1. Check if it's not already a retry
// 2. Check if it's not a refresh/logout endpoint
// 3. Call refresh token endpoint
// 4. Store new tokens
// 5. Retry the original request

// This is automatic - you don't need to do anything!
// Just make your API calls normally
const users = await userService.getUsers();
```

#### Logout Flow

```typescript
async function handleLogout() {
  // 1. Call logout endpoint (optional - invalidates token on server)
  // 2. Clear all tokens from cookies
  // 3. Redirect to login
  await authService.logout();
  navigate('/login');
}
```

#### Protected vs Public Endpoints

```typescript
// Public endpoint - no token attached
const publicData = await apiGet('/public/announcements', {
  requiresAuth: false,
});

// Protected endpoint - token auto-attached (default)
const userData = await apiGet('/users/me');

// Explicitly mark as protected
const secretData = await apiGet('/admin/secrets', {
  requiresAuth: true, // This is the default
});
```

---

### Complete Integration Example

Here's a full example of a User Management feature:

```typescript
// 1. Define types
// src/types/user.types.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'manager';
  status: 'active' | 'inactive';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// 2. Create service
// src/services/userService.ts
import { apiGet, apiPost, apiPut, apiDelete } from '@/api';
import { apiCache } from '@/api/cache';
import type { User } from '@/types/user.types';

export const userService = {
  getUsers: (params?: { page?: number; search?: string }) =>
    apiGet<{ users: User[]; total: number }>('/users', {
      params,
      enableCache: true,
      cacheTTL: 30000,
    }),

  getUserById: (id: string) =>
    apiGet<User>(`/users/${id}`, {
      enableCache: true,
      cacheTTL: 60000,
    }),

  createUser: async (data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    const response = await apiPost<User>('/users', data);
    apiCache.invalidateByPattern('/users');
    return response;
  },

  updateUser: async (id: string, data: Partial<User>) => {
    const response = await apiPut<User>(`/users/${id}`, data);
    apiCache.invalidateByPattern('/users');
    return response;
  },

  deleteUser: async (id: string) => {
    const response = await apiDelete<void>(`/users/${id}`);
    apiCache.invalidateByPattern('/users');
    return response;
  },
};

// 3. Create custom hook
// src/hooks/useUsers.ts
import { useFetch, useMutation } from '@/hooks';
import { userService } from '@/services/userService';

export function useUsers(params?: { page?: number; search?: string }) {
  const query = useFetch(
    () => userService.getUsers(params),
    [params?.page, params?.search]
  );

  const createMutation = useMutation(userService.createUser, {
    onSuccess: () => query.refetch(),
  });

  const updateMutation = useMutation(
    ({ id, data }: { id: string; data: Partial<User> }) => 
      userService.updateUser(id, data),
    { onSuccess: () => query.refetch() }
  );

  const deleteMutation = useMutation(userService.deleteUser, {
    onSuccess: () => query.refetch(),
  });

  return {
    users: query.data?.users ?? [],
    total: query.data?.total ?? 0,
    loading: query.loading,
    error: query.error,
    refetch: query.refetch,
    createUser: createMutation.mutate,
    updateUser: updateMutation.mutate,
    deleteUser: deleteMutation.mutate,
    isCreating: createMutation.loading,
    isUpdating: updateMutation.loading,
    isDeleting: deleteMutation.loading,
  };
}

// 4. Use in component
// src/pages/users/UsersPage.tsx
import { useState } from 'react';
import { useUsers } from '@/hooks/useUsers';
import { AsyncBoundary } from '@/components/ErrorBoundary';
import { RBAC } from '@/components/RBAC';

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  
  const {
    users,
    total,
    loading,
    error,
    refetch,
    createUser,
    updateUser,
    deleteUser,
    isDeleting,
  } = useUsers({ page, search });

  const handleCreateUser = async (formData: CreateUserForm) => {
    try {
      await createUser(formData);
      toast.success('User created!');
      closeModal();
    } catch {
      toast.error('Failed to create user');
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Delete this user?')) return;
    
    try {
      await deleteUser(id);
      toast.success('User deleted');
    } catch {
      toast.error('Failed to delete user');
    }
  };

  return (
    <div className="p-6">
      <header className="flex justify-between mb-6">
        <h1>Users ({total})</h1>
        
        <RBAC componentId="btn:create-user">
          <Button onClick={() => openCreateModal()}>
            Add User
          </Button>
        </RBAC>
      </header>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search users..."
      />

      <AsyncBoundary
        errorFallback={(err) => (
          <ErrorCard message={err.message} onRetry={refetch} />
        )}
        loadingFallback={<TableSkeleton rows={5} />}
      >
        <UserTable
          users={users}
          onEdit={(user) => openEditModal(user)}
          onDelete={handleDeleteUser}
          isDeleting={isDeleting}
        />
      </AsyncBoundary>

      <Pagination
        page={page}
        total={total}
        onPageChange={setPage}
      />
    </div>
  );
}
```

---

### API Reference Summary

| Function | Purpose | Example |
|----------|---------|---------|
| `apiGet<T>(url, config?)` | GET request | `apiGet<User[]>('/users')` |
| `apiPost<T>(url, data?, config?)` | POST request | `apiPost<User>('/users', data)` |
| `apiPut<T>(url, data?, config?)` | PUT request | `apiPut<User>('/users/1', data)` |
| `apiPatch<T>(url, data?, config?)` | PATCH request | `apiPatch<User>('/users/1', data)` |
| `apiDelete<T>(url, config?)` | DELETE request | `apiDelete<void>('/users/1')` |
| `apiCache.invalidate(key)` | Clear specific cache | `apiCache.invalidate('/users/1')` |
| `apiCache.invalidateByPattern(p)` | Clear matching caches | `apiCache.invalidateByPattern('/users')` |
| `apiCache.clear()` | Clear all cache | `apiCache.clear()` |
| `tokenManager.getAccessToken()` | Get current token | - |
| `tokenManager.setAccessToken(t)` | Set access token | - |
| `tokenManager.clearTokens()` | Clear all tokens | - |

### Config Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `requiresAuth` | `boolean` | `true` | Attach JWT token to request |
| `retryCount` | `number` | `3` | Max retry attempts |
| `enableCache` | `boolean` | `false` | Enable response caching |
| `cacheTTL` | `number` | `300000` | Cache time-to-live (ms) |
| `params` | `object` | - | URL query parameters |
| `headers` | `object` | - | Custom headers |
| `timeout` | `number` | `30000` | Request timeout (ms) |

---

## 🔍 Query String Utilities

The project includes a powerful query string management system for building complex API queries with pagination, sorting, filtering, and search.

### Query State Types

```typescript
// src/api/query/types.ts
export type QueryState = {
  // Pagination
  page: number;
  items_per_page: 10 | 30 | 50 | 100;
  
  // Sorting
  sort?: string;
  order?: 'asc' | 'desc';
  
  // Search
  search?: string;
  
  // Basic filters
  filter?: Record<string, any>;
  
  // Date range
  start_date?: string;
  end_date?: string;
  
  // Status
  status?: string | number | boolean;
  
  // Special params
  _fkey?: string | number;
  _level?: string | number;
  name?: string;
  
  // Field filters (colon-separated: f=status:active;type:user)
  f?: Record<string, any>;
  
  // Query params (colon-separated: q=name:john;age:25)
  q?: Record<string, any>;
};
```

### Query String Functions

#### `stringifyRequestQuery(state, options?)`

Convert QueryState to URL query string.

```typescript
import { stringifyRequestQuery } from '@/api/query';

const state = {
  page: 1,
  items_per_page: 30,
  sort: 'createdAt',
  order: 'desc',
  search: 'john',
  filter: { role: 'admin', status: 'active' },
  f: { type: 'user', category: 'premium' },
  q: { name: 'john', email: 'test' },
};

const queryString = stringifyRequestQuery(state);
// Result: "page=1&items_per_page=30&sort=createdAt&order=desc&search=john&role=admin&status=active&f=type:user;category:premium&q=name:john;email:test"
```

#### `parseRequestQuery(queryString)`

Parse URL query string back to QueryState.

```typescript
import { parseRequestQuery } from '@/api/query';

const state = parseRequestQuery('page=2&items_per_page=50&search=test&f=status:active');
// Result: { page: 2, items_per_page: 50, search: 'test', f: { status: 'active' } }
```

#### `createQueryBuilder(initialState?)`

Fluent API for building queries.

```typescript
import { createQueryBuilder } from '@/api/query';

const query = createQueryBuilder()
  .page(1)
  .perPage(30)
  .sortBy('name', 'asc')
  .search('john')
  .filter('status', 'active')
  .filter('role', 'admin')
  .f('type', 'user')
  .q('category', 'premium')
  .dateRange('2024-01-01', '2024-12-31')
  .build();

// Result: Full query string

// Or get as URL
const url = createQueryBuilder()
  .page(1)
  .search('test')
  .buildUrl('/api/users');
// Result: "/api/users?page=1&items_per_page=30&search=test"
```

#### `stringifyObjectToRequestQuery(object, options?)`

Convert any object to query string.

```typescript
import { stringifyObjectToRequestQuery } from '@/api/query';

const queryString = stringifyObjectToRequestQuery({
  name: 'John',
  roles: ['admin', 'user'],
  active: true,
});
// Result: "name=John&roles[]=admin&roles[]=user&active=true"
```

### Query Hooks

#### `useQueryState(initialState?)`

Manage query state in React components.

```typescript
import { useQueryState } from '@/api/query';

function UserList() {
  const { state, updateState, resetState } = useQueryState({
    page: 1,
    items_per_page: 30,
  });

  const handleSearch = (search: string) => {
    updateState({ search, page: 1 }); // Reset to page 1 on search
  };

  const handlePageChange = (page: number) => {
    updateState({ page });
  };

  return (
    <div>
      <SearchInput onChange={handleSearch} />
      <UserTable query={stringifyRequestQuery(state)} />
      <Pagination page={state.page} onChange={handlePageChange} />
    </div>
  );
}
```

#### `useQueryStateWithUrl(initialState?)`

Sync query state with URL (browser history).

```typescript
import { useQueryStateWithUrl } from '@/api/query';

function UserList() {
  const { state, updateState, queryString } = useQueryStateWithUrl({
    page: 1,
    items_per_page: 30,
  });

  // URL updates automatically when state changes
  // e.g., /users?page=2&search=john

  // Users can bookmark/share URLs with filters
  // State is restored from URL on page load
  
  return <UserTable query={queryString} />;
}
```

#### `useTableQuery(initialState?)`

All-in-one hook for data tables with pagination, sorting, search, filters, and selection.

```typescript
import { useTableQuery } from '@/api/query';

interface UserFilters {
  role?: string;
  status?: string;
}

function UsersTable() {
  const {
    // State
    state,
    queryString,
    
    // Pagination
    pagination,
    setPage,
    setPerPage,
    
    // Sorting
    sort,
    setSort,
    toggleSort,
    
    // Search
    searchTerm,
    setSearchTerm,
    
    // Filters
    filters,
    setFilter,
    setFilters,
    clearFilters,
    hasActiveFilters,
    
    // Selection
    selected,
    isSelected,
    toggleSelection,
    selectAll,
    clearSelection,
    
    // Reset
    resetAll,
  } = useTableQuery<UserFilters>({
    page: 1,
    items_per_page: 30,
    sort: 'createdAt',
    order: 'desc',
  });

  // Fetch data using queryString
  const { data, loading } = useFetch(
    () => apiGet(`/users?${queryString}`),
    [queryString]
  );

  return (
    <div>
      {/* Search */}
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search users..."
      />

      {/* Filters */}
      <select
        value={filters.role || ''}
        onChange={(e) => setFilter('role', e.target.value)}
      >
        <option value="">All Roles</option>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>

      {hasActiveFilters && (
        <button onClick={clearFilters}>Clear Filters</button>
      )}

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={selected.length === data?.users.length}
                onChange={() => 
                  selected.length === data?.users.length
                    ? clearSelection()
                    : selectAll(data?.users.map(u => u.id) || [])
                }
              />
            </th>
            <th onClick={() => toggleSort('name')}>
              Name {sort.sort === 'name' && (sort.order === 'asc' ? '↑' : '↓')}
            </th>
            <th onClick={() => toggleSort('email')}>
              Email {sort.sort === 'email' && (sort.order === 'asc' ? '↑' : '↓')}
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.users.map((user) => (
            <tr key={user.id}>
              <td>
                <input
                  type="checkbox"
                  checked={isSelected(user.id)}
                  onChange={() => toggleSelection(user.id)}
                />
              </td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div>
        <span>Page {pagination.page}</span>
        <button onClick={() => setPage(pagination.page - 1)} disabled={pagination.page === 1}>
          Previous
        </button>
        <button onClick={() => setPage(pagination.page + 1)}>
          Next
        </button>
        <select
          value={pagination.items_per_page}
          onChange={(e) => setPerPage(Number(e.target.value) as any)}
        >
          <option value={10}>10 per page</option>
          <option value={30}>30 per page</option>
          <option value={50}>50 per page</option>
          <option value={100}>100 per page</option>
        </select>
      </div>

      {/* Bulk Actions */}
      {selected.length > 0 && (
        <div>
          <span>{selected.length} selected</span>
          <button onClick={() => handleBulkDelete(selected)}>Delete Selected</button>
          <button onClick={clearSelection}>Clear Selection</button>
        </div>
      )}
    </div>
  );
}
```

#### Individual Hooks

```typescript
// Pagination only
const { pagination, setPage, setPerPage, nextPage, prevPage } = usePagination(1, 30);

// Sorting only
const { sort, setSort, toggleSort, clearSort } = useSort('name', 'asc');

// Search with debounce
const { searchTerm, debouncedSearchTerm, setSearchTerm, clearSearch } = useSearch('', 300);

// Filters only
const { filters, setFilter, clearFilters, hasActiveFilters, activeFilterCount } = useFilters({
  status: '',
  role: '',
});
```

### Advanced Filtering

#### Filter Operators

```typescript
import { stringifyAdvancedQuery, AdvancedFilter } from '@/api/query';

const filters: AdvancedFilter[] = [
  { field: 'age', operator: 'gte', value: 18 },
  { field: 'status', operator: 'in', value: ['active', 'pending'] },
  { field: 'name', operator: 'like', value: 'john' },
  { field: 'deletedAt', operator: 'null', value: true },
];

const query = stringifyAdvancedQuery({
  page: 1,
  items_per_page: 30,
  filters,
});
// Result: "page=1&items_per_page=30&age[gte]=18&status[in]=active,pending&name[like]=john&deletedAt[null]=1"
```

Available operators:
| Operator | Description | Example |
|----------|-------------|---------|
| `eq` | Equals | `status[eq]=active` |
| `neq` | Not equals | `status[neq]=deleted` |
| `gt` | Greater than | `age[gt]=18` |
| `gte` | Greater or equal | `age[gte]=18` |
| `lt` | Less than | `price[lt]=100` |
| `lte` | Less or equal | `price[lte]=100` |
| `like` | Contains | `name[like]=john` |
| `nlike` | Not contains | `name[nlike]=test` |
| `in` | In array | `status[in]=a,b,c` |
| `nin` | Not in array | `status[nin]=x,y` |
| `between` | Between values | `price[between]=10,100` |
| `null` | Is null | `deletedAt[null]=1` |
| `nnull` | Is not null | `email[nnull]=1` |

### Integration with API Service

```typescript
// src/services/userService.ts
import { apiGet } from '@/api';
import { stringifyRequestQuery, QueryState } from '@/api/query';

export const userService = {
  getUsers: (queryState: Partial<QueryState>) => {
    const query = stringifyRequestQuery({
      page: 1,
      items_per_page: 30,
      ...queryState,
    });
    
    return apiGet<{ users: User[]; total: number }>(`/users?${query}`, {
      enableCache: true,
      cacheTTL: 30000,
    });
  },
};

// Usage in component
const { data } = await userService.getUsers({
  page: 2,
  search: 'john',
  sort: 'name',
  order: 'asc',
  filter: { role: 'admin' },
});
```

### Query Builder Options

```typescript
interface QueryBuilderOptions {
  includeEmpty?: boolean;        // Include empty values (default: false)
  paramSeparator?: string;       // Separator for f/q params (default: ";")
  keyValueSeparator?: string;    // Key-value separator for f/q (default: ":")
  encode?: boolean;              // Encode URI components (default: true)
  arrayFormat?: 'brackets' | 'indices' | 'repeat' | 'comma'; // Array format (default: "brackets")
  skipNulls?: boolean;           // Skip null values (default: true)
}

// Example with custom options
const query = stringifyRequestQuery(state, {
  arrayFormat: 'comma',  // roles=admin,user instead of roles[]=admin&roles[]=user
  paramSeparator: '|',   // f=status:active|type:user
});
```

---

## 🔌 WebSocket Management

The project includes a comprehensive WebSocket management system using **Zustand** for state management, supporting multiple connections, channels, and real-time features.

### Features

- ✅ **Multiple Connections** - Connect to different WebSocket endpoints
- ✅ **Channel Subscriptions** - Subscribe to specific channels
- ✅ **Auto-Reconnection** - Exponential backoff reconnection
- ✅ **Heartbeat/Ping-Pong** - Keep connections alive
- ✅ **Message Queuing** - Queue messages when offline
- ✅ **Global Enable/Disable** - Toggle all WebSocket connections
- ✅ **Zustand Store** - Share state across components
- ✅ **Built-in Modules** - Notifications, Chat, Presence, Entity Updates
- ✅ **React Hooks** - Easy-to-use hooks for all features

### Project Structure

```
src/websocket/
├── types.ts        # TypeScript interfaces
├── config.ts       # Connection & module configurations
├── manager.ts      # WebSocket manager class
├── store.ts        # Zustand store
├── hooks.ts        # React hooks
├── provider.tsx    # React provider & components
└── index.ts        # Exports
```

### Quick Start

#### 1. Wrap your app with WebSocketProvider

```tsx
// src/main.tsx
import { WebSocketProvider } from '@/websocket';

root.render(
  <WebSocketProvider autoConnect={true} debug={import.meta.env.DEV}>
    <App />
  </WebSocketProvider>
);
```

#### 2. Configure Connections

```typescript
// src/websocket/config.ts
export const WS_CONNECTIONS = {
  MAIN: {
    id: 'main',
    url: 'ws://localhost:8080/ws',
    autoReconnect: true,
    maxReconnectAttempts: 10,
    reconnectDelay: 1000,
    heartbeatInterval: 30000,
    autoConnect: true,
    getAuthToken: () => tokenManager.getAccessToken(),
  },
  NOTIFICATIONS: {
    id: 'notifications',
    url: 'ws://localhost:8080/notifications',
    autoConnect: true,
    getAuthToken: () => tokenManager.getAccessToken(),
  },
};
```

### Connection Management

#### useWebSocket Hook

```typescript
import { useWebSocket } from '@/websocket';
import { WS_CONNECTIONS } from '@/websocket/config';

function MyComponent() {
  const {
    connectionId,
    connectionState,    // 'connecting' | 'connected' | 'disconnected' | 'reconnecting' | 'error'
    stats,              // Connection statistics
    isConnected,        // Boolean shorthand
    isEnabled,          // Global enabled state
    connect,            // Manual connect
    disconnect,         // Manual disconnect
    send,               // Send message
    subscribe,          // Subscribe to channel
    unsubscribe,        // Unsubscribe from channel
  } = useWebSocket(WS_CONNECTIONS.MAIN, {
    onOpen: (event, connId) => console.log('Connected!', connId),
    onClose: (event, connId) => console.log('Disconnected', connId),
    onError: (event, connId) => console.error('Error', connId),
    onMessage: (message, connId) => console.log('Message:', message),
    onReconnect: (attempt, connId) => console.log('Reconnecting...', attempt),
    onReconnectFailed: (connId) => console.log('Reconnect failed', connId),
  });

  // Send a message
  const handleSend = () => {
    send({
      type: 'chat',
      channel: 'room-1',
      payload: { text: 'Hello!' },
    });
  };

  // Subscribe to a channel
  useEffect(() => {
    const unsubscribe = subscribe('notifications', (message) => {
      console.log('Notification:', message);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <p>Status: {connectionState}</p>
      {!isConnected && <button onClick={connect}>Connect</button>}
      {isConnected && <button onClick={disconnect}>Disconnect</button>}
    </div>
  );
}
```

### Channel Subscriptions

#### useChannel Hook

```typescript
import { useChannel } from '@/websocket';

interface ChatMessage {
  id: string;
  user: string;
  text: string;
  timestamp: number;
}

function ChatRoom({ roomId }: { roomId: string }) {
  const { messages, send, clearMessages } = useChannel<ChatMessage>(
    'main',           // Connection ID
    `chat:${roomId}`, // Channel name
    {
      enabled: true,
      filter: (msg) => msg.type === 'chat',
      transform: (msg) => ({
        ...msg,
        payload: { ...msg.payload, processed: true },
      }),
    }
  );

  const handleSend = (text: string) => {
    send({ text, user: 'me' }, 'chat');
  };

  return (
    <div>
      {messages.map((msg) => (
        <div key={msg.id}>{msg.payload.text}</div>
      ))}
      <button onClick={() => handleSend('Hello!')}>Send</button>
    </div>
  );
}
```

### Notifications Module

#### useNotifications Hook

```typescript
import { useNotifications } from '@/websocket';

function NotificationCenter() {
  const {
    notifications,          // All notifications
    unreadNotifications,    // Unread only
    readNotifications,      // Read only
    unreadCount,            // Number badge
    markAsRead,             // Mark single as read
    markAllAsRead,          // Mark all as read
    remove,                 // Remove notification
    clear,                  // Clear all
    getByCategory,          // Filter by category
    getByType,              // Filter by type (info, success, warning, error)
  } = useNotifications();

  return (
    <div>
      <header>
        <h2>Notifications</h2>
        {unreadCount > 0 && (
          <span className="badge">{unreadCount}</span>
        )}
        <button onClick={markAllAsRead}>Mark all read</button>
      </header>

      <div className="notification-list">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={notif.read ? 'read' : 'unread'}
            onClick={() => markAsRead(notif.id)}
          >
            <h3>{notif.title}</h3>
            <p>{notif.message}</p>
            <span>{notif.type}</span>
            <button onClick={() => remove(notif.id)}>×</button>
          </div>
        ))}
      </div>

      {/* Filter examples */}
      <div>
        <h3>Alerts</h3>
        {getByCategory('alerts').map(n => <div key={n.id}>{n.title}</div>)}
      </div>

      <div>
        <h3>Errors</h3>
        {getByType('error').map(n => <div key={n.id}>{n.title}</div>)}
      </div>
    </div>
  );
}
```

### Presence/Online Status

#### usePresence Hook

```typescript
import { usePresence } from '@/websocket';

function OnlineUsers() {
  const {
    presence,           // All presence data
    onlineUsers,        // Users with status 'online'
    awayUsers,          // Users with status 'away'
    busyUsers,          // Users with status 'busy'
    getUserStatus,      // Get specific user's status
    isOnline,           // Check if user is online
    setMyStatus,        // Set current user's status
  } = usePresence('main');

  // Set your status
  useEffect(() => {
    setMyStatus('online');
    
    // Set to away when inactive
    const handleVisibilityChange = () => {
      setMyStatus(document.hidden ? 'away' : 'online');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      setMyStatus('offline');
    };
  }, []);

  return (
    <div>
      <h3>Online ({onlineUsers.length})</h3>
      {onlineUsers.map((user) => (
        <div key={user.userId}>
          <span className="online-dot" />
          {user.userId}
          {user.customStatus && <small>({user.customStatus})</small>}
        </div>
      ))}

      <h3>Away ({awayUsers.length})</h3>
      {awayUsers.map((user) => (
        <div key={user.userId}>
          <span className="away-dot" />
          {user.userId}
        </div>
      ))}

      {/* Check specific user */}
      {isOnline('user-123') ? 'User 123 is online' : 'User 123 is offline'}
    </div>
  );
}
```

### Real-time Chat

#### useChat Hook

```typescript
import { useChat } from '@/websocket';

function ChatRoom({ roomId }: { roomId: string }) {
  const { messages, sendMessage, sendTyping, clearChat } = useChat('chat', roomId);
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    sendMessage(input, 'text');
    setInput('');
  };

  const handleTyping = () => {
    sendTyping();
  };

  return (
    <div className="chat-room">
      <div className="messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.senderId === 'me' ? 'own' : ''}`}>
            <img src={msg.senderAvatar} alt={msg.senderName} />
            <div>
              <strong>{msg.senderName}</strong>
              <p>{msg.content}</p>
              <small>{new Date(msg.createdAt).toLocaleTimeString()}</small>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleTyping}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
```

### Real-time Entity Updates

#### useEntityUpdates Hook

```typescript
import { useEntityUpdates } from '@/websocket';

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  
  const {
    updates,
    latestUpdate,
    getById,
    getByAction,
    clearUpdates,
  } = useEntityUpdates<Product>('realtime', 'products');

  // Apply real-time updates
  useEffect(() => {
    if (!latestUpdate) return;

    setProducts((current) => {
      switch (latestUpdate.action) {
        case 'create':
          return [...current, latestUpdate.data!];
        
        case 'update':
          return current.map((p) =>
            p.id === latestUpdate.id ? { ...p, ...latestUpdate.data } : p
          );
        
        case 'delete':
          return current.filter((p) => p.id !== latestUpdate.id);
        
        default:
          return current;
      }
    });
  }, [latestUpdate]);

  // Show recent updates
  const recentCreates = getByAction('create');
  const recentDeletes = getByAction('delete');

  return (
    <div>
      {recentCreates.length > 0 && (
        <div className="alert success">
          {recentCreates.length} new products added!
        </div>
      )}

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name}
            {getById(product.id).length > 0 && (
              <span className="badge">Updated</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Global WebSocket Control

#### useWebSocketGlobal Hook

```typescript
import { useWebSocketGlobal } from '@/websocket';

function WebSocketSettings() {
  const {
    enabled,            // Global enabled state
    setEnabled,         // Set enabled state
    toggle,             // Toggle enabled state
    connections,        // All connection states
    stats,              // All connection statistics
    connectedCount,     // Number of connected connections
    totalConnections,   // Total number of connections
    getConnectionState, // Get specific connection state
    reset,              // Reset all connections and store
  } = useWebSocketGlobal();

  return (
    <div className="settings-section">
      <h3>WebSocket Settings</h3>
      
      <label className="switch">
        <input
          type="checkbox"
          checked={enabled}
          onChange={() => toggle()}
        />
        <span>Enable Real-time Updates</span>
      </label>

      <p>
        Connected: {connectedCount} / {totalConnections}
      </p>

      <div className="connection-list">
        {Object.entries(connections).map(([id, state]) => (
          <div key={id} className={`connection ${state}`}>
            <span>{id}</span>
            <span className="state">{state}</span>
            {stats[id] && (
              <small>
                ↑{stats[id].messagesSent} ↓{stats[id].messagesReceived}
                {stats[id].latency && ` (${stats[id].latency}ms)`}
              </small>
            )}
          </div>
        ))}
      </div>

      <button onClick={reset} className="danger">
        Reset All Connections
      </button>
    </div>
  );
}
```

### Connection Health Monitoring

#### useConnectionHealth Hook

```typescript
import { useConnectionHealth } from '@/websocket';

function ConnectionStatus({ connectionId }: { connectionId: string }) {
  const { state, stats, status, latency, uptime, errors } = useConnectionHealth(connectionId);

  const statusColors = {
    healthy: 'green',
    degraded: 'yellow',
    unhealthy: 'red',
  };

  return (
    <div className="connection-health">
      <div className={`status-indicator ${statusColors[status]}`} />
      
      <div className="details">
        <p>State: {state}</p>
        <p>Health: {status}</p>
        {latency && <p>Latency: {latency}ms</p>}
        <p>Uptime: {Math.round(uptime / 1000)}s</p>
        <p>Errors: {errors}</p>
      </div>
    </div>
  );
}
```

### Listen for Specific Message Types

#### useMessageListener Hook

```typescript
import { useMessageListener } from '@/websocket';

interface AlertPayload {
  severity: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
}

function AlertListener() {
  const [alerts, setAlerts] = useState<AlertPayload[]>([]);

  useMessageListener<AlertPayload>(
    'main',           // Connection ID
    'alert',          // Message type to listen for
    (payload, message) => {
      setAlerts((prev) => [...prev, payload]);
      
      // Show toast for critical alerts
      if (payload.severity === 'critical') {
        toast.error(payload.title);
      }
    },
    [] // Dependencies
  );

  return (
    <div className="alert-panel">
      {alerts.map((alert, i) => (
        <div key={i} className={`alert ${alert.severity}`}>
          <strong>{alert.title}</strong>
          <p>{alert.message}</p>
        </div>
      ))}
    </div>
  );
}
```

### UI Components

#### ConnectionIndicator

```tsx
import { ConnectionIndicator } from '@/websocket';

// Simple indicator
<ConnectionIndicator connectionId="main" />

// With label
<ConnectionIndicator connectionId="main" showLabel size="md" />

// Different sizes
<ConnectionIndicator connectionId="main" size="sm" />
<ConnectionIndicator connectionId="main" size="lg" />
```

#### WebSocketToggle

```tsx
import { WebSocketToggle } from '@/websocket';

// With status text
<WebSocketToggle showStatus />

// Without status text
<WebSocketToggle showStatus={false} />
```

#### ConnectionStatus

```tsx
import { ConnectionStatus } from '@/websocket';

<ConnectionStatus
  connectionId="main"
  renderConnected={() => <span>🟢 Online</span>}
  renderConnecting={() => <span>🟡 Connecting...</span>}
  renderDisconnected={() => <span>🔴 Offline</span>}
  renderError={() => <span>⚠️ Error</span>}
/>
```

### Direct Store Access

```typescript
import { useWebSocketStore } from '@/websocket';

// Subscribe to specific state
const notifications = useWebSocketStore((state) => state.notifications);
const unreadCount = useWebSocketStore((state) => state.unreadCount);
const isEnabled = useWebSocketStore((state) => state.enabled);

// Use selectors
import { selectConnectionState, selectNotifications } from '@/websocket';

const connectionState = useWebSocketStore(selectConnectionState('main'));
const notifications = useWebSocketStore(selectNotifications);

// Get state outside React
const state = useWebSocketStore.getState();
console.log('Current notifications:', state.notifications);

// Update state directly
useWebSocketStore.getState().addNotification({
  id: '1',
  title: 'Test',
  message: 'Hello',
  type: 'info',
  createdAt: new Date().toISOString(),
});
```

### WebSocket Manager Direct Access

```typescript
import { wsManager } from '@/websocket';

// Register a new connection
wsManager.registerConnection({
  id: 'custom',
  url: 'ws://custom.server.com/ws',
  autoConnect: true,
});

// Connect/disconnect
wsManager.connect('custom');
wsManager.disconnect('custom');
wsManager.disconnectAll();

// Send message
wsManager.send('main', {
  type: 'custom',
  payload: { data: 'value' },
});

// Subscribe to channel
const unsubscribe = wsManager.subscribe('main', 'events', (message) => {
  console.log('Event:', message);
});

// Enable/disable globally
wsManager.setEnabled(false);
wsManager.setEnabled(true);

// Check connection state
if (wsManager.isConnected('main')) {
  // Connection is active
}
```

### Message Types

```typescript
// Standard message structure
interface WSMessage<T = unknown> {
  id?: string;           // Unique message ID
  type: MessageType;     // Message type
  channel?: string;      // Target channel
  payload: T;            // Message data
  timestamp?: number;    // Unix timestamp
  metadata?: Record<string, unknown>;
}

// Built-in message types
type MessageType =
  | 'notification'  // Notification messages
  | 'chat'          // Chat messages
  | 'update'        // Entity updates
  | 'alert'         // Alert messages
  | 'sync'          // Sync messages
  | 'presence'      // Presence updates
  | 'event'         // Custom events
  | 'error'         // Error messages
  | 'ping'          // Heartbeat ping
  | 'pong'          // Heartbeat pong
  | 'subscribe'     // Channel subscribe
  | 'unsubscribe'   // Channel unsubscribe
  | 'ack'           // Acknowledgment
  | string;         // Custom types
```

### Configuration Reference

#### Connection Config

```typescript
interface WSConnectionConfig {
  id: string;                    // Unique connection ID
  url: string;                   // WebSocket URL
  autoReconnect?: boolean;       // Auto reconnect (default: true)
  maxReconnectAttempts?: number; // Max attempts (default: 10)
  reconnectDelay?: number;       // Base delay ms (default: 1000)
  maxReconnectDelay?: number;    // Max delay ms (default: 30000)
  heartbeatInterval?: number;    // Ping interval ms (default: 30000, 0 to disable)
  connectionTimeout?: number;    // Timeout ms (default: 10000)
  protocols?: string | string[]; // WebSocket protocols
  getAuthToken?: () => string;   // Auth token getter
  headers?: Record<string, string>; // Custom headers (via query params)
  debug?: boolean;               // Enable logging
  messageQueueSize?: number;     // Offline queue size (default: 100)
  autoConnect?: boolean;         // Connect on init (default: false)
}
```

#### Module Config

```typescript
interface WSModuleConfig {
  name: string;                  // Module name
  connectionId: string;          // Connection to use
  channels: string[];            // Channels to subscribe
  enabled?: boolean;             // Enable module
  handlers?: Record<string, (message: WSMessage) => void>;
}
```

### Environment Variables

```env
# .env
VITE_WS_URL=ws://localhost:8080
VITE_WS_DEBUG=true
```

---

## 🔔 Real-time Notification System

The project includes a comprehensive notification system with WebSocket integration, a beautiful popover UI, and granular settings control.

### Features

- ✅ **Real-time notifications** via WebSocket
- ✅ **Notification popover** with unread badge
- ✅ **Enable/disable** from settings
- ✅ **Category filtering** and search
- ✅ **Mark as read** (single or all)
- ✅ **Notification actions** (custom buttons)
- ✅ **Demo mode** with simulated notifications

### NotificationPopover Component

```tsx
import { NotificationPopover } from '@/components';

// In your header
function Header() {
  return (
    <header>
      {/* Other header content */}
      <NotificationPopover 
        maxHeight="400px"
        showSettingsLink={true}
      />
    </header>
  );
}
```

### Notification Simulator (Demo Mode)

For development/demo purposes, the project includes a notification simulator that generates random notifications:

```tsx
import { useNotificationSimulator } from '@/hooks';

function App() {
  const wsEnabled = useWebSocketStore((state) => state.enabled);
  
  // Simulator runs automatically when WebSocket is enabled
  useNotificationSimulator({
    enabled: wsEnabled,
    minInterval: 15000, // 15 seconds
    maxInterval: 45000, // 45 seconds
    categories: [], // Empty = all categories
  });

  // Manual trigger for testing
  const { triggerNotification } = useNotificationSimulator({ enabled: false });
  
  return (
    <button onClick={() => triggerNotification('tasks')}>
      Test Task Notification
    </button>
  );
}
```

### Production API Implementation

For production, replace the simulator with actual WebSocket/API calls. See `src/hooks/useNotificationSimulator.ts` for commented examples:

```typescript
// 1. Connect to WebSocket for real-time notifications
import { useWebSocket, useNotifications } from '@/websocket';
import { WS_CONFIGS } from '@/websocket/config';

export function useNotificationWebSocket() {
  const { notifications, addNotification, markAsRead, markAllAsRead } = useNotifications();
  
  const { isConnected, send } = useWebSocket(WS_CONFIGS.NOTIFICATIONS, {
    onMessage: (message) => {
      if (message.type === 'notification') {
        addNotification(message.payload as NotificationPayload);
      }
    },
  });

  return { notifications, isConnected, markAsRead, markAllAsRead };
}

// 2. Fetch initial notifications from REST API
useEffect(() => {
  const fetchInitialNotifications = async () => {
    const response = await apiGet<NotificationPayload[]>('/notifications', {
      params: { limit: 20, unread: true },
    });
    response.data?.forEach(addNotification);
  };
  fetchInitialNotifications();
}, []);

// 3. Mark as read via API
const markAsReadApi = async (id: string) => {
  await apiPost(`/notifications/${id}/read`, {});
  markAsRead(id);
};
```

### Notification Service (API Layer)

```typescript
// src/services/notificationService.ts
import { apiGet, apiPost, apiDelete } from '@/api';

export const notificationService = {
  // Get notifications with pagination
  async getNotifications(page = 1, limit = 20, filters?: NotificationFilters) {
    return apiGet('/notifications', { params: { page, limit, ...filters } });
  },

  // Get unread count
  async getUnreadCount() {
    return apiGet<{ count: number }>('/notifications/unread-count');
  },

  // Mark as read
  async markAsRead(id: string) {
    return apiPost(`/notifications/${id}/read`, {});
  },

  // Mark all as read
  async markAllAsRead() {
    return apiPost('/notifications/read-all', {});
  },

  // Delete notification
  async deleteNotification(id: string) {
    return apiDelete(`/notifications/${id}`);
  },

  // Update preferences
  async updatePreferences(preferences: Record<string, NotificationPreference>) {
    return apiPost('/notifications/preferences', preferences);
  },

  // Subscribe to push notifications
  async subscribeToPush(subscription: PushSubscription) {
    return apiPost('/notifications/push/subscribe', {
      endpoint: subscription.endpoint,
      keys: subscription.toJSON().keys,
    });
  },
};
```

### Backend WebSocket Message Format

Your backend should send notifications in this format:

```json
{
  "type": "notification",
  "channel": "user:notifications",
  "payload": {
    "id": "notif_123",
    "title": "New Task Assigned",
    "message": "You have been assigned a new maintenance task",
    "type": "info",
    "category": "tasks",
    "link": "/tasks/123",
    "read": false,
    "createdAt": "2024-01-15T10:30:00Z",
    "actions": [
      { "id": "view", "label": "View Task", "action": "view", "style": "primary" },
      { "id": "dismiss", "label": "Dismiss", "action": "dismiss", "style": "secondary" }
    ]
  },
  "timestamp": 1705315800000
}
```

### Notification Settings

Users can control notifications from Settings > Notifications:

1. **Global Toggle** - Enable/disable real-time notifications
2. **Per-Category Settings** - Enable/disable by category
3. **Per-Channel Settings** - Email, Push, In-App toggles
4. **Search** - Find notifications by keyword

```tsx
// Access notification settings
import { useSettings } from '@/context/SettingsContext';

function MyComponent() {
  const { settings, updateNotification } = useSettings();
  
  // Check if a notification type is enabled
  const isTaskNotifEnabled = settings.notifications['task-assigned']?.inApp;
  
  // Update notification preference
  updateNotification('task-assigned', 'inApp', true);
}
```

### Notification Types

| Type | Color | Icon | Use Case |
|------|-------|------|----------|
| `info` | Blue | ℹ️ | General information |
| `success` | Green | ✓ | Action completed |
| `warning` | Yellow | ⚠️ | Needs attention |
| `error` | Red | ✕ | Error occurred |

### Notification Categories

The following categories are pre-configured (customize in `useNotificationSimulator.ts`):

- `dashboard` - Dashboard metrics and alerts
- `tasks` - Task assignments and updates
- `approvals` - Approval workflow notifications
- `purchase` - Purchase request updates
- `staff` - Staff management notifications
- `transformers` - Equipment alerts
- `reports` - Report generation
- `security` - Security alerts and login notifications

---

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=https://api.yourservice.com
VITE_API_TIMEOUT=30000
```

---

## 🔧 Removing Vite (Migration to Webpack)

If you prefer **Webpack** over Vite, follow these steps:

### Step 1: Remove Vite Dependencies

```bash
npm uninstall vite @vitejs/plugin-react @tailwindcss/vite vite-plugin-singlefile
```

### Step 2: Install Webpack and Required Packages

```bash
npm install -D webpack webpack-cli webpack-dev-server \
  html-webpack-plugin mini-css-extract-plugin css-minimizer-webpack-plugin \
  babel-loader @babel/core @babel/preset-env @babel/preset-react @babel/preset-typescript \
  css-loader postcss-loader style-loader ts-loader \
  postcss autoprefixer @tailwindcss/postcss
```

### Step 3: Create webpack.config.js

```javascript
// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

const isDev = process.env.NODE_ENV !== 'production';

module.exports = {
  mode: isDev ? 'development' : 'production',
  entry: './src/main.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: isDev ? '[name].js' : '[name].[contenthash].js',
    publicPath: '/',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: [
          isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
          'css-loader',
          'postcss-loader',
        ],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif|ico)$/i,
        type: 'asset/resource',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
      favicon: './public/favicon.ico',
    }),
    !isDev && new MiniCssExtractPlugin({
      filename: '[name].[contenthash].css',
    }),
  ].filter(Boolean),
  optimization: {
    minimizer: [
      '...',
      new CssMinimizerPlugin(),
    ],
    splitChunks: {
      chunks: 'all',
    },
  },
  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
    open: true,
  },
  devtool: isDev ? 'source-map' : false,
};
```

### Step 4: Create postcss.config.js

```javascript
// postcss.config.js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
};
```

### Step 5: Create babel.config.js (Optional)

```javascript
// babel.config.js
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { browsers: 'last 2 versions' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
    '@babel/preset-typescript',
  ],
};
```

### Step 6: Update tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "node",
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### Step 7: Update package.json Scripts

```json
{
  "scripts": {
    "dev": "webpack serve --mode development",
    "build": "webpack --mode production",
    "preview": "npx serve dist"
  }
}
```

### Step 8: Update index.html

Move `index.html` to the root if not already there, and update:

```html
<!DOCTYPE html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#1e293b" />
    <title>React App</title>
    <script>
      // Theme initialization script (same as before)
    </script>
  </head>
  <body>
    <div id="root"></div>
    <!-- Webpack will inject scripts automatically -->
  </body>
</html>
```

### Step 9: Update Environment Variables

Replace `import.meta.env.VITE_*` with `process.env.REACT_APP_*`:

1. Install dotenv-webpack:
   ```bash
   npm install -D dotenv-webpack
   ```

2. Add to webpack.config.js:
   ```javascript
   const Dotenv = require('dotenv-webpack');
   
   plugins: [
     new Dotenv(),
     // ... other plugins
   ],
   ```

3. Update code references:
   ```typescript
   // Before (Vite)
   const baseURL = import.meta.env.VITE_API_BASE_URL;
   
   // After (Webpack)
   const baseURL = process.env.REACT_APP_API_BASE_URL;
   ```

### Step 10: Delete Vite Files

```bash
rm vite.config.ts
rm src/vite-env.d.ts
```

### Step 11: Run Your App

```bash
npm run dev
```

---

## 📝 Adding New Routes

### 1. Create the Page Component

```typescript
// src/pages/products/ProductsPage.tsx
export default function ProductsPage() {
  return <div>Products List</div>;
}
```

### 2. Add Route Configuration

```typescript
// src/config/routes/protected.routes.ts
{
  name: 'Products',
  path: '/products',
  component: lazy(() => import('@/pages/products/ProductsPage')),
  showInSideNav: true,
  access: ['admin', 'manager'],
  breadcrumbPath: ['Dashboard', 'Products'],
  sideNavGroupName: 'Management',
  icon: 'box',
  order: 3,
  meta: {
    title: 'Products',
    requiresAuth: true,
  },
}
```

### 3. Done!

The route is automatically:
- ✅ Added to the router
- ✅ Protected by authentication
- ✅ Added to the sidebar navigation
- ✅ Access controlled by roles

---

## 📚 API Reference

### Request Config Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `requiresAuth` | boolean | `true` | Attach JWT token |
| `retryCount` | number | `3` | Retry attempts |
| `enableCache` | boolean | `false` | Enable caching |
| `cacheTTL` | number | `300000` | Cache TTL (ms) |

### Theme Context API

| Property/Method | Type | Description |
|-----------------|------|-------------|
| `theme` | `'light' \| 'dark' \| 'system'` | Current theme setting |
| `resolvedTheme` | `'light' \| 'dark'` | Actual applied theme |
| `isDark` | `boolean` | Is dark mode active |
| `setTheme(theme)` | `function` | Set theme |
| `toggleTheme()` | `function` | Toggle dark/light |

### Route Config Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `name` | string | ✅ | Display name |
| `path` | string | ✅ | URL path |
| `component` | LazyComponent | ❌ | Page component |
| `access` | string[] | ✅ | Allowed roles |
| `showInSideNav` | boolean | ✅ | Show in navigation |
| `children` | RouteConfig[] | ❌ | Nested routes |
| `meta` | RouteMeta | ❌ | Additional metadata |

---

## 📄 License

MIT License - feel free to use this in your projects!


✅ Comprehensive Error Handling System Created
📁 Files Created
File	Description
src/components/errors/ErrorCard.tsx	Card-style error display with retry button
src/components/errors/ErrorBanner.tsx	Banner-style error for page tops
src/components/errors/ErrorInline.tsx	Inline error for form fields
src/components/errors/ErrorToast.tsx	Toast notification for errors
src/components/errors/ErrorPage.tsx	Full page error (404, 500, etc.)
src/components/errors/ComponentErrorBoundary.tsx	React Error Boundary wrapper
src/components/errors/AsyncBoundary.tsx	Combined Suspense + Error Boundary
src/components/errors/index.ts	Barrel exports
src/hooks/useErrorHandler.tsx	Hook for API error handling
src/pages/examples/ErrorHandlingDemo.tsx	Demo page with all patterns
🎯 Error Handling Components
1. ErrorCard
Card-style error display with optional retry button:

React

<ErrorCard 
  title="Failed to load data"
  message="Network connection lost"
  onRetry={() => refetch()}
  variant="error" // error | warning | info
/>
2. ErrorBanner
Banner for page-level errors (dismissible):

React

<ErrorBanner
  message="Your session is about to expire"
  variant="warning"
  onDismiss={() => setShowBanner(false)}
  action={{ label: "Refresh", onClick: () => refresh() }}
/>
3. ErrorInline
For form field validation errors:

React

<ErrorInline message="Email is required" />
4. ErrorToast
Toast notifications with auto-dismiss:

React

<ErrorToast
  message="Failed to save changes"
  variant="error"
  duration={5000}
  onClose={() => setShowToast(false)}
/>
5. ErrorPage
Full page errors (404, 500, etc.):

React

<ErrorPage
  code="404"
  title="Page Not Found"
  message="The page you're looking for doesn't exist"
  showHomeButton
  showBackButton
/>
🛡️ Error Boundaries
ComponentErrorBoundary
Catches JavaScript errors in child components:

React

<ComponentErrorBoundary
  fallback={<ErrorCard message="Component crashed" />}
  onError={(error, errorInfo) => logToService(error)}
>
  <MyComponent />
</ComponentErrorBoundary>
AsyncBoundary (Combined Suspense + Error Boundary)
Perfect for async data loading:

React

<AsyncBoundary
  loadingFallback={<TableSkeleton rows={5} />}
  errorFallback={(error, reset) => (
    <ErrorCard 
      message={error.message} 
      onRetry={reset}
    />
  )}
>
  <UserTable users={users} />
</AsyncBoundary>
🪝 Error Handling Hooks
useErrorHandler
Comprehensive error handling hook:

React

const {
  error,
  setError,
  clearError,
  handleError,
  isError,
  errorMessage,
  errorCode,
  withErrorHandling,
  showErrorToast,
} = useErrorHandler({
  onError: (error) => console.error(error),
  showToast: true,
  autoHide: true,
  autoHideDelay: 5000,
});

// Wrap async functions with error handling
const fetchData = withErrorHandling(async () => {
  const response = await api.get('/users');
  return response.data;
});
useApiError
Specialized hook for API errors with retry:

React

const {
  error,
  isError,
  isRetrying,
  retryCount,
  maxRetries,
  handleApiError,
  retry,
  reset,
  canRetry,
  getErrorDisplay,
} = useApiError({
  maxRetries: 3,
  retryDelay: 1000,
  onMaxRetriesReached: () => showFatalError(),
});

// Handle API call with retry
try {
  const data = await fetchUsers();
} catch (err) {
  handleApiError(err);
}

// Retry button
<Button onClick={retry} disabled={!canRetry || isRetrying}>
  {isRetrying ? 'Retrying...' : `Retry (${retryCount}/${maxRetries})`}
</Button>
📄 Demo Page
Navigate to Examples → Error Handling Demo in the sidebar to see:

API Error Handling

Simulated API calls that fail
Retry with exponential backoff
Error toast notifications
Component Error Boundary

Component that crashes on button click
Error boundary catches and displays fallback
Reset button to recover
AsyncBoundary

Combined loading + error states
Loading skeleton while fetching
Error card if request fails
Error UI Components

ErrorCard variants (error, warning, info)
ErrorBanner (dismissible)
ErrorInline (form validation)
ErrorToast (auto-dismiss)
ErrorPage (404, 500)
Form Validation Errors

Field-level validation
Form-level errors
API submission errors
📖 Usage Examples
Example 1: Data Table with Error Handling
React

function UserListPage() {
  const { data, isLoading, error, refetch } = useQuery('users', fetchUsers);

  return (
    <AsyncBoundary
      loadingFallback={<TableSkeleton rows={10} />}
      errorFallback={(err, reset) => (
        <ErrorCard
          title="Failed to load users"
          message={err.message}
          onRetry={() => {
            reset();
            refetch();
          }}
        />
      )}
    >
      <UserTable users={data} />
    </AsyncBoundary>
  );
}
Example 2: Form with API Error Handling
React

function CreateUserForm() {
  const { handleError, error, clearError } = useErrorHandler({ showToast: true });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: UserFormData) => {
    setIsSubmitting(true);
    clearError();
    
    try {
      await createUser(data);
      toast.success('User created successfully');
    } catch (err) {
      handleError(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <ErrorBanner message={error.message} onDismiss={clearError} />}
      {/* form fields */}
      <Button type="submit" loading={isSubmitting}>
        Create User
      </Button>
    </form>
  );
}
Example 3: Nested Error Boundaries
React

function Dashboard() {
  return (
    <ComponentErrorBoundary fallback={<ErrorPage code="500" />}>
      <div className="grid grid-cols-3 gap-4">
        {/* Each widget has its own error boundary */}
        <ComponentErrorBoundary fallback={<ErrorCard message="Stats failed" />}>
          <StatsWidget />
        </ComponentErrorBoundary>
        
        <ComponentErrorBoundary fallback={<ErrorCard message="Chart failed" />}>
          <ChartWidget />
        </ComponentErrorBoundary>
        
        <ComponentErrorBoundary fallback={<ErrorCard message="Tasks failed" />}>
          <TasksWidget />
        </ComponentErrorBoundary>
      </div>
    </ComponentErrorBoundary>
  );
}
🧪 How to Test
Login: admin@demo.com / admin123
Navigate to Examples → Error Handling Demo in the sidebar
Try each section:
Click "Fetch Data (Will Fail)" to see API error handling
Click "Trigger Error" to see component error boundary
Click "Fetch with AsyncBoundary" to see combined loading/error
Click "Show Toast" to see error toast
See all error UI component variants