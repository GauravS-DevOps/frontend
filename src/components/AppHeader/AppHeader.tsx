import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Bell, Search, Moon, Sun, Monitor } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { RouteConfig } from '@/types/route-config.types';
import { useTheme } from '@/context/ThemeContext';
import { useRBAC } from '@/context/RBACContext';

interface AppHeaderProps {
  routes: RouteConfig[];
}

interface BreadcrumbItem {
  label: string;
  path: string;
  isLast: boolean;
}

// Find route by path
const findRouteByPath = (
  routes: RouteConfig[],
  pathname: string,
  basePath = ''
): { route: RouteConfig; fullPath: string } | null => {
  for (const route of routes) {
    const fullPath = basePath ? `${basePath}/${route.path}`.replace(/\/+/g, '/') : route.path;
    
    if (pathname === fullPath || pathname.startsWith(fullPath + '/')) {
      if (route.children) {
        const childMatch = findRouteByPath(route.children, pathname, fullPath);
        if (childMatch) return childMatch;
      }
      return { route, fullPath };
    }
  }
  return null;
};

// Generate breadcrumbs from current route
const generateBreadcrumbs = (
  routes: RouteConfig[],
  pathname: string
): BreadcrumbItem[] => {
  const breadcrumbs: BreadcrumbItem[] = [];
  const pathSegments = pathname.split('/').filter(Boolean);
  let currentPath = '';

  for (let i = 0; i < pathSegments.length; i++) {
    currentPath += '/' + pathSegments[i];
    const match = findRouteByPath(routes, currentPath);
    
    if (match) {
      breadcrumbs.push({
        label: match.route.name,
        path: match.fullPath,
        isLast: i === pathSegments.length - 1,
      });
    } else {
      // Handle dynamic segments like :id
      const label = pathSegments[i].charAt(0).toUpperCase() + pathSegments[i].slice(1);
      breadcrumbs.push({
        label,
        path: currentPath,
        isLast: i === pathSegments.length - 1,
      });
    }
  }

  return breadcrumbs;
};

// Get current page title and description
const getCurrentPageInfo = (
  routes: RouteConfig[],
  pathname: string
): { title: string; description?: string } => {
  const match = findRouteByPath(routes, pathname);
  
  if (match) {
    return {
      title: match.route.meta?.title || match.route.name,
      description: match.route.meta?.description,
    };
  }
  
  return { title: 'Page' };
};

// User Profile Mini Component
const UserProfileMini: React.FC = () => {
  const { user, userRole } = useRBAC();

  const handleLogout = () => {
    document.cookie = 'accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = 'refreshToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    window.location.href = '/auth/login';
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage src="/avatar.png" alt={user?.name || 'User'} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {user?.name?.charAt(0) || userRole?.charAt(0).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">
              {user?.name || 'John Doe'}
            </p>
            <p className="text-xs leading-none text-muted-foreground">
              {user?.email || 'john@example.com'}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/settings/profile">Profile Settings</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/settings/security">Security</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-destructive">
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// Theme Toggle Button
const ThemeToggleButton: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          {theme === 'dark' ? (
            <Moon className="h-4 w-4" />
          ) : theme === 'light' ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Monitor className="h-4 w-4" />
          )}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme('light')}>
          <Sun className="mr-2 h-4 w-4" />
          Light
          {theme === 'light' && <span className="ml-auto text-xs">✓</span>}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')}>
          <Moon className="mr-2 h-4 w-4" />
          Dark
          {theme === 'dark' && <span className="ml-auto text-xs">✓</span>}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('system')}>
          <Monitor className="mr-2 h-4 w-4" />
          System
          {theme === 'system' && <span className="ml-auto text-xs">✓</span>}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// Main AppHeader Component
const AppHeader: React.FC<AppHeaderProps> = ({ routes }) => {
  const location = useLocation();
  const breadcrumbs = generateBreadcrumbs(routes, location.pathname);
  const pageInfo = getCurrentPageInfo(routes, location.pathname);

  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 bg-background border-b px-4">
      {/* Left side - Sidebar trigger and breadcrumb */}
      <div className="flex items-center gap-2 flex-1">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4" />
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1 text-sm">
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
          {breadcrumbs.map((crumb) => (
            <React.Fragment key={crumb.path}>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              {crumb.isLast ? (
                <span className="font-medium text-foreground">
                  {crumb.label}
                </span>
              ) : (
                <Link
                  to={crumb.path}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {crumb.label}
                </Link>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Center - Page Title (visible on larger screens) */}
      <div className="hidden md:flex flex-col items-center">
        <h1 className="text-sm font-semibold">{pageInfo.title}</h1>
        {pageInfo.description && (
          <p className="text-xs text-muted-foreground">{pageInfo.description}</p>
        )}
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-2 flex-1 justify-end">
        {/* Search */}
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Search className="h-4 w-4" />
          <span className="sr-only">Search</span>
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="h-9 w-9 relative">
          <Bell className="h-4 w-4" />
          <span className="sr-only">Notifications</span>
          {/* Notification badge */}
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
        </Button>

        {/* Theme Toggle */}
        <ThemeToggleButton />

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* User Profile */}
        <UserProfileMini />
      </div>
    </header>
  );
};

export default AppHeader;
