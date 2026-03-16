# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.0] - 2024-01-XX

### Added

- **Theme System (Dark/Light Mode)**
  - `ThemeProvider` context for managing theme state
  - `useTheme` hook for accessing theme in components
  - Three theme modes: Light, Dark, System (follows OS)
  - Theme persisted to localStorage
  - No flash of wrong theme on page load
  - Smooth CSS transitions for theme changes

- **Theme Components**
  - `ThemeToggle` - Dropdown or simple toggle button
  - `ThemeToggleButton` - Cycling button through themes
  - Theme toggle added to PublicLayout and ProtectedLayout

- **CSS Custom Properties**
  - Complete color system using CSS variables
  - `@custom-variant dark` for Tailwind CSS 4 dark mode
  - Semantic color tokens (background, foreground, primary, etc.)
  - Chart colors for data visualization
  - Sidebar-specific colors
  - Typography base styles

- **Documentation**
  - Complete Vite removal guide with Webpack migration steps
  - Theme system documentation with usage examples
  - Updated README with all features

### Changed

- Updated `index.css` with full theme configuration
- Updated `index.html` with theme initialization script (prevents flash)
- Added `theme-color` meta tag for mobile browsers
- Updated layouts to use theme-aware color classes

---

## [2.0.0] - 2024-01-XX

### Added

- **Dynamic Route Generation**
  - JSON-based route configuration
  - Recursive route rendering
  - Support for nested/child routes
  - Automatic navigation menu generation
  
- **Role-Based Access Control (RBAC)**
  - `AccessGuard` component for route protection
  - `GuestGuard` for auth pages (login, register)
  - Role-based route access (`access: ['admin', 'user']`)
  - Permission-based access (`permissions: ['users.view']`)
  - Role-based default redirects (`isDefaultFor: ['admin']`)

- **Authentication Context**
  - `AuthProvider` with user state management
  - `useAuth` hook for accessing auth state
  - `hasAccess`, `hasRole`, `hasPermission` utilities
  - Persistent user state in localStorage

- **Route Context**
  - `RouteProvider` for current route info
  - `useRouteContext` hook
  - Dynamic breadcrumb generation

- **Layouts**
  - `PublicLayout` - For public pages with header/footer
  - `AuthLayout` - For authentication pages with guest guard
  - `ProtectedLayout` - Dashboard layout with sidebar navigation

- **Components**
  - `LoadingSpinner` - Suspense fallback
  - `NotFound` (404) - Layout-aware not found page
  - `Unauthorized` (403) - Access denied page
  - `RoleBasedIndex` - Role-based index redirect
  - `Breadcrumbs` - Dynamic breadcrumb navigation

- **Sample Pages**
  - Public: Home, About, Contact
  - Auth: Login, Register, Forgot Password
  - Dashboard: Dashboard overview
  - Users: List, Detail, Edit
  - Settings: Profile, Security
  - Reports: Analytics page

- **Route Configuration Types**
  - `RouteConfig` interface
  - `RouteMeta` interface
  - `NavItem`, `NavGroup` types
  - `BreadcrumbItem` type

### Changed

- Restructured project to separate concerns (router, context, pages, config)
- Updated App.tsx to use new routing system

---

## [1.0.0] - 2024-01-XX

### Added

- **API Interceptor Core**
  - Axios instance with request/response interceptors
  - Automatic JWT token attachment from cookies
  - Configurable authentication per request (`requiresAuth`)
  
- **Token Management**
  - Secure cookie-based token storage
  - Access token and refresh token support
  - Automatic token refresh on 401 responses
  - Request queuing during token refresh
  - Redirect to login on refresh failure

- **Retry Logic**
  - Configurable retry count per request
  - Exponential backoff delay
  - Automatic retry on 5xx errors and network failures
  - Skip retry for 4xx client errors

- **Response Caching**
  - In-memory cache with TTL support
  - Per-request cache configuration
  - Pattern-based cache invalidation
  - Cache statistics

- **TypeScript Support**
  - Full type safety with generics
  - `ApiResponse` interface
  - Custom `RequestConfig` types
  - `ApiError` class for error handling

- **React Hooks**
  - `useApi` - Immediate data fetching
  - `useLazyApi` - On-demand data fetching

- **Example Services**
  - Authentication service (login, logout, register, refresh)
  - User service (CRUD operations)

### Technical Stack

- React 19
- TypeScript 5
- Tailwind CSS 4
- Axios
- React Router DOM 6
- Vite 7
