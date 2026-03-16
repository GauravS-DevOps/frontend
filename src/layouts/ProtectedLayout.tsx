import React, { useMemo, useState, useEffect } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarInset, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarMenuSub, 
  SidebarMenuSubButton, 
  SidebarMenuSubItem, 
  SidebarTrigger, 
  useSidebar 
} from '../components/ui/sidebar';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useRBAC } from '../context/RBACContext';
import { protectedRoutes } from '../config/routes/protected.routes';
import { RouteConfig } from '../types/route-config.types';
import { getIcon } from '../utils/iconMap';
import { GlobalSearch } from '../components/GlobalSearch';
import { sidebarColors } from '../config/settings.config';

// Icons
import { 
  Bell, 
  Sun, 
  Moon, 
  Settings,
  LogOut,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelLeft,
  Zap,
} from 'lucide-react';

// Sidebar color mapping with bg colors
const sidebarColorStyles: Record<string, { bgLight: string; bgDark: string }> = {
  default: { bgLight: '#fafafa', bgDark: '#1a1a1a' },
  dark: { bgLight: '#1e293b', bgDark: '#0f172a' },
  blue: { bgLight: '#1e40af', bgDark: '#1e3a8a' },
  green: { bgLight: '#166534', bgDark: '#14532d' },
  purple: { bgLight: '#7c3aed', bgDark: '#6d28d9' },
  orange: { bgLight: '#c2410c', bgDark: '#9a3412' },
  slate: { bgLight: '#334155', bgDark: '#1e293b' },
  indigo: { bgLight: '#4338ca', bgDark: '#3730a3' },
};

// Get sidebar color style
const getSidebarColorStyle = (colorId: string, isDark: boolean): React.CSSProperties => {
  const colorConfig = sidebarColorStyles[colorId];
  if (!colorConfig || colorId === 'default') return {};
  
  return {
    backgroundColor: isDark ? colorConfig.bgDark : colorConfig.bgLight,
    color: '#ffffff',
  };
};

// Group routes by sideNavGroupName
interface GroupedRoutes {
  [groupName: string]: RouteConfig[];
}

// Helper function to get current page info from routes
const findRouteByPath = (routes: RouteConfig[], pathname: string): RouteConfig | undefined => {
  for (const route of routes) {
    if (route.path === pathname) {
      return route;
    }
    if (route.children) {
      const childRoute = route.children.find(child => 
        pathname === `${route.path}/${child.path}` || 
        pathname.startsWith(`${route.path}/${child.path}/`)
      );
      if (childRoute) {
        return childRoute;
      }
    }
    if (pathname.startsWith(route.path + '/')) {
      return route;
    }
  }
  return undefined;
};

// Simple Notification Bell
const NotificationBell: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'Welcome!',
      message: 'Welcome to PowerGrid dashboard',
      type: 'info',
      read: false,
      createdAt: new Date(),
    },
    {
      id: '2',
      title: 'New Task Assigned',
      message: 'You have been assigned a new maintenance task',
      type: 'info',
      read: false,
      createdAt: new Date(Date.now() - 3600000),
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg hover:bg-muted transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] text-[10px] font-bold text-white bg-destructive rounded-full px-1">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 bg-card border rounded-lg shadow-lg z-50">
            <div className="p-3 border-b font-semibold flex items-center justify-between">
              <span>Notifications</span>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllRead}
                  className="text-xs text-primary hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  No notifications
                </div>
              ) : (
                notifications.map(n => (
                  <div 
                    key={n.id} 
                    className={`p-3 hover:bg-muted/50 border-b last:border-b-0 ${!n.read ? 'bg-primary/5' : ''}`}
                  >
                    <div className="flex items-start gap-2">
                      {!n.read && <span className="w-2 h-2 mt-1.5 rounded-full bg-primary flex-shrink-0" />}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{n.title}</p>
                        <p className="text-xs text-muted-foreground">{n.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(n.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-2 border-t">
              <Link 
                to="/settings?tab=notifications" 
                onClick={() => setIsOpen(false)}
                className="block text-center text-sm text-primary hover:underline"
              >
                Notification Settings
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// Header Component
const AppHeader: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { isMobile } = useSidebar();
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const currentRoute = useMemo(() => 
    findRouteByPath(protectedRoutes, location.pathname), 
    [location.pathname]
  );
  
  const pageInfo = useMemo(() => ({
    title: currentRoute?.meta?.title || currentRoute?.name || 'Page',
    description: currentRoute?.meta?.description || '',
    breadcrumbPath: currentRoute?.breadcrumbPath || location.pathname.split('/').filter(Boolean),
  }), [currentRoute, location.pathname]);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border bg-background px-4">
      {isMobile && <SidebarTrigger />}

      {/* Breadcrumb & Title */}
      <div className="flex-1 min-w-0">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-0.5">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          {pageInfo.breadcrumbPath.map((crumb, index) => (
            <React.Fragment key={crumb}>
              <ChevronRight className="w-3 h-3" />
              <span className={index === pageInfo.breadcrumbPath.length - 1 ? 'text-foreground font-medium truncate' : 'truncate'}>
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </nav>
        <h1 className="text-lg font-semibold text-foreground truncate">{pageInfo.title}</h1>
      </div>

      {/* Global Search */}
      <GlobalSearch />

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <NotificationBell />

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-3 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-foreground">{user?.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
          </div>
          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </button>
            
            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="p-3 border-b border-border">
                    <p className="font-medium text-foreground">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <div className="p-1">
                    <Link
                      to="/settings"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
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

// Sidebar Component
const AppSidebar: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { hasRole } = useRBAC();
  const { theme } = useTheme();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    return saved === 'true';
  });
  const [sidebarColor, setSidebarColor] = useState(() => {
    return localStorage.getItem('sidebarColor') || 'default';
  });

  // Listen for sidebar color changes
  useEffect(() => {
    const handleColorChange = (event?: Event) => {
      const newColor = localStorage.getItem('sidebarColor') || 'default';
      console.log('Sidebar color changed to:', newColor);
      setSidebarColor(newColor);
    };
    
    // Initial load
    handleColorChange();
    
    // Listen for changes
    window.addEventListener('storage', handleColorChange);
    window.addEventListener('sidebarColorChange', handleColorChange);
    
    return () => {
      window.removeEventListener('storage', handleColorChange);
      window.removeEventListener('sidebarColorChange', handleColorChange);
    };
  }, []);

  // Persist collapsed state
  useEffect(() => {
    localStorage.setItem('sidebarCollapsed', String(isCollapsed));
  }, [isCollapsed]);

  // Get sidebar styles based on color
  const isDark = theme === 'dark';
  const colorStyle = getSidebarColorStyle(sidebarColor, isDark);
  const isColoredSidebar = sidebarColor !== 'default';

  // Group routes by sideNavGroupName
  const groupedRoutes = useMemo(() => {
    const groups: GroupedRoutes = {};
    
    const filteredRoutes = protectedRoutes
      .filter(route => route.showInSideNav && hasRole(route.access))
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    
    filteredRoutes.forEach(route => {
      const groupName = route.sideNavGroupName || 'Other';
      if (!groups[groupName]) {
        groups[groupName] = [];
      }
      groups[groupName].push(route);
    });
    
    return groups;
  }, [hasRole]);

  const groupOrder = ['Dashboards', 'Operations', "Users & Staff Managments", 'Management', 'Admin', 'Other'];
  const orderedGroups = useMemo(() => {
    const existingGroups = Object.keys(groupedRoutes);
    return groupOrder.filter(g => existingGroups.includes(g));
  }, [groupedRoutes]);

  const toggleExpanded = (path: string) => {
    setExpandedItems(prev =>
      prev.includes(path) ? prev.filter(p => p !== path) : [...prev, path]
    );
  };

  const isActive = (path: string) => 
    location.pathname === path || location.pathname.startsWith(path + '/');

  const renderNavItem = (route: RouteConfig) => {
    const IconComponent = getIcon(route.icon);
    const hasChildren = route.children && route.children.length > 0;
    const isExpanded = expandedItems.includes(route.path);
    const active = isActive(route.path);

    const visibleChildren = route.children?.filter(
      child => child.showInSideNav && hasRole(child.access)
    ) || [];

    // Text and icon color classes for colored sidebar
    const textClass = isColoredSidebar 
      ? 'text-white/80 hover:text-white hover:bg-white/10' 
      : '';
    const activeClass = isColoredSidebar 
      ? 'bg-white/20 text-white' 
      : '';

    if (isCollapsed) {
      return (
        <SidebarMenuItem key={route.path}>
          <Link to={route.path} title={route.name}>
            <SidebarMenuButton 
              isActive={active}
              className={`justify-center px-2 ${isColoredSidebar ? (active ? activeClass : textClass) : ''}`}
            >
              <IconComponent className="w-5 h-5" />
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      );
    }

    return (
      <SidebarMenuItem key={route.path}>
        {hasChildren && visibleChildren.length > 0 ? (
          <>
            <SidebarMenuButton
              onClick={() => toggleExpanded(route.path)}
              isActive={active}
              className={`w-full ${isColoredSidebar ? (active ? activeClass : textClass) : ''}`}
            >
              <IconComponent className="w-5 h-5" />
              <span className="flex-1">{route.name}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
              />
            </SidebarMenuButton>
            {isExpanded && (
              <SidebarMenuSub>
                {visibleChildren
                  .sort((a, b) => (a.order || 0) - (b.order || 0))
                  .map((child) => {
                    const childPath = `${route.path}/${child.path}`;
                    const ChildIcon = getIcon(child.icon);
                    const childActive = isActive(childPath);
                    return (
                      <SidebarMenuSubItem key={childPath}>
                        <SidebarMenuSubButton 
                          asChild 
                          isActive={childActive}
                          className={isColoredSidebar ? (childActive ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white hover:bg-white/10') : ''}
                        >
                          <Link to={childPath}>
                            {child.icon && <ChildIcon className="w-4 h-4" />}
                            {child.name}
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    );
                  })}
              </SidebarMenuSub>
            )}
          </>
        ) : (
          <SidebarMenuButton 
            asChild 
            isActive={active}
            className={isColoredSidebar ? (active ? activeClass : textClass) : ''}
          >
            <Link to={route.path}>
              <IconComponent className="w-5 h-5" />
              <span>{route.name}</span>
            </Link>
          </SidebarMenuButton>
        )}
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar 
      className={`transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}
      style={colorStyle}
    >
      <SidebarHeader className={`border-b p-4 ${isColoredSidebar ? 'border-white/20' : 'border-sidebar-border'}`}>
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isColoredSidebar ? 'bg-white/20' : 'bg-sidebar-primary'}`}>
            <Zap className={`w-5 h-5 ${isColoredSidebar ? 'text-white' : 'text-sidebar-primary-foreground'}`} />
          </div>
          {!isCollapsed && (
            <span className={`font-semibold ${isColoredSidebar ? 'text-white' : 'text-sidebar-foreground'}`}>
              PowerGrid
            </span>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="p-2 flex-1 overflow-y-auto">
        {orderedGroups.map((groupName) => (
          <div key={groupName} className="mb-4">
            {!isCollapsed && (
              <div className="px-3 py-2">
                <span className={`text-xs font-semibold uppercase tracking-wider ${isColoredSidebar ? 'text-white/50' : 'text-sidebar-foreground/50'}`}>
                  {groupName}
                </span>
              </div>
            )}
            <SidebarMenu>
              {groupedRoutes[groupName].map(route => renderNavItem(route))}
            </SidebarMenu>
          </div>
        ))}
      </SidebarContent>

      <SidebarFooter className={`border-t p-2 ${isColoredSidebar ? 'border-white/20' : 'border-sidebar-border'}`}>
        {/* Collapse Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`w-full flex items-center justify-center gap-2 p-2 rounded-lg transition-colors ${
            isColoredSidebar 
              ? 'hover:bg-white/10 text-white/80 hover:text-white' 
              : 'hover:bg-sidebar-accent text-sidebar-foreground/70 hover:text-sidebar-foreground'
          }`}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <PanelLeft className="w-5 h-5" />
          ) : (
            <>
              <PanelLeftClose className="w-5 h-5" />
              <span className="text-sm">Collapse</span>
            </>
          )}
        </button>

        {/* User Info */}
        {!isCollapsed && (
          <div className={`flex items-center gap-3 p-2 mt-2 rounded-lg ${isColoredSidebar ? 'bg-white/10' : 'bg-sidebar-accent/50'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              isColoredSidebar 
                ? 'bg-white/20 text-white' 
                : 'bg-sidebar-primary text-sidebar-primary-foreground'
            }`}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${isColoredSidebar ? 'text-white' : 'text-sidebar-foreground'}`}>
                {user?.name}
              </p>
              <p className={`text-xs truncate ${isColoredSidebar ? 'text-white/60' : 'text-sidebar-foreground/60'}`}>
                {user?.email}
              </p>
            </div>
          </div>
        )}

        {isCollapsed && (
          <div className="flex justify-center py-2" title={user?.name}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              isColoredSidebar 
                ? 'bg-white/20 text-white' 
                : 'bg-sidebar-primary text-sidebar-primary-foreground'
            }`}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
};

// Main Protected Layout
const ProtectedLayout: React.FC = () => {

  

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset className="flex flex-col flex-1 overflow-auto">
        <AppHeader />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </SidebarInset>
    </div>
  );
};

export default ProtectedLayout;
