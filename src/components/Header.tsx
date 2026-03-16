// src/components/Header.tsx

import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Menu, ChevronRight, User, LogOut, Settings, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { GlobalSearch } from './GlobalSearch';
import { NotificationPopover } from './NotificationPopover';
import { protectedRoutes } from '../config/routes/protected.routes';
import { RouteConfig } from '../types/route-config.types';

interface HeaderProps {
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { settings, updateSettings } = useSettings();
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  // Find current route from config
  const findRoute = (routes: RouteConfig[], path: string): RouteConfig | undefined => {
    for (const route of routes) {
      if (route.path === path || path.startsWith(route.path + '/')) {
        return route;
      }
      if (route.children) {
        const found = findRoute(route.children, path);
        if (found) return found;
      }
    }
    return undefined;
  };

  const currentRoute = findRoute(protectedRoutes, location.pathname);
  const pageTitle = currentRoute?.meta?.title || currentRoute?.name || 'Dashboard';
  const breadcrumbs = currentRoute?.breadcrumbPath || ['Dashboard'];

  const toggleTheme = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : settings.theme === 'light' ? 'dark' : 'light';
    updateSettings({ theme: newTheme });
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-background/95 backdrop-blur border-b">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left Side - Menu & Breadcrumb */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:block">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && (
                    <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground" />
                  )}
                  {index === breadcrumbs.length - 1 ? (
                    <span className="font-medium text-foreground">{crumb}</span>
                  ) : (
                    <Link
                      to={`/${crumb.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {crumb}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>
            {/* Page Title */}
            <h1 className="text-lg font-semibold">{pageTitle}</h1>
          </div>
        </div>

        {/* Right Side - Search, Notifications, User */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Global Search */}
          <GlobalSearch />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            title={`Current: ${settings.theme} mode`}
          >
            {settings.theme === 'dark' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>

          {/* Notifications Popover */}
          <NotificationPopover />

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 p-1.5 pr-3 hover:bg-muted rounded-lg transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-4 h-4 text-primary" />
                )}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium leading-none">{user?.name || 'User'}</p>
                <p className="text-xs text-muted-foreground capitalize">{user?.role || 'user'}</p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowUserMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-card border rounded-lg shadow-lg z-50 py-1 animate-in fade-in-0 zoom-in-95">
                  <div className="px-4 py-3 border-b">
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/settings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                  </div>

                  <div className="border-t py-1">
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-2 text-sm text-destructive hover:bg-muted transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
