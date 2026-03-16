import React, { Suspense } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layouts
import ProtectedLayout from './layouts/ProtectedLayout';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';

// Protected Pages
// import TaskDetailsPage from './pages/tasks/TaskDetailsPage';

// Admin Pages
import { protectedRoutes } from './config/routes';
import { NotFound } from './router/components/NotFound';
import { RouteConfig } from './types';

// Loading component
const LoadingScreen: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-muted-foreground">Loading...</p>
    </div>
  </div>
);

// Protected Route wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return <>{children}</>;
};

// Guest Route wrapper (redirects to dashboard if already logged in)
const GuestRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};


const AccessGuard: React.FC<{ route: RouteConfig }> = ({ route }) => {
  const { user } = useAuth();

  // Role-based access check (auth is already handled by ProtectedRoute)
  const hasAccess =
    route.access.includes('*') ||
    (user?.role && route.access.includes(user.role));

  if (!hasAccess) {
    // Redirect to dashboard or a "403 Forbidden" page
    return <Navigate to="/dashboard" replace />;
  }

  const Component = route.component;

  // Layout-only route (no component, just passes through to children)
  if (!Component) {
    return <Outlet />;
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      <Component />
    </Suspense>
  );
};

// ✅ renderRoute — only handles nesting logic
const renderRoute = (route: RouteConfig): React.ReactNode => {
  const element = <AccessGuard route={route} />;

  if (route.children?.length) {
    return (
      <Route key={route.path} path={route.path} element={element}>
        {route.children.map((child) => {
          const childElement = <AccessGuard route={child} />;

          // Empty path = index route
          if (child.path === '' || child.path === '/') {
            return <Route key={`${route.path}-index`} index element={childElement} />;
          }

          // Recursively handle nested children
          return renderRoute(child);
        })}
      </Route>
    );
  }

  return <Route key={route.path} path={route.path} element={element} />;
};

const App: React.FC = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Routes>
      {/* Auth Routes */}
      <Route
        path="/auth/login"
        element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        }
      />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <ProtectedLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        {protectedRoutes.map(renderRoute)}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
};

export default App;
