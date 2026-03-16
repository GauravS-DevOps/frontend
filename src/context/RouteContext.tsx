import { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { RouteConfig, BreadcrumbItem, RouteContextValue } from '@/types';

const RouteContext = createContext<RouteContextValue | undefined>(undefined);

interface RouteProviderProps {
  children: ReactNode;
}

/**
 * Route Context Provider
 * Provides current route information and breadcrumbs
 */
export function RouteProvider({ children }: RouteProviderProps) {
  const [currentRoute, setCurrentRoute] = useState<RouteConfig | null>(null);

  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    if (!currentRoute) return [];
    
    return currentRoute.breadcrumbPath.map((label, index) => ({
      label,
      path: index < currentRoute.breadcrumbPath.length - 1 
        ? `/${currentRoute.breadcrumbPath.slice(0, index + 1).join('/')}` 
        : undefined,
    }));
  }, [currentRoute]);

  const value = useMemo<RouteContextValue>(() => ({
    currentRoute,
    breadcrumbs,
    setCurrentRoute,
  }), [currentRoute, breadcrumbs]);

  return (
    <RouteContext.Provider value={value}>
      {children}
    </RouteContext.Provider>
  );
}

/**
 * Hook to access route context
 */
export function useRouteContext(): RouteContextValue {
  const context = useContext(RouteContext);
  if (context === undefined) {
    throw new Error('useRouteContext must be used within a RouteProvider');
  }
  return context;
}

export default RouteContext;
