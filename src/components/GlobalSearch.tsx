import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  LayoutDashboard,
  Zap,
  ClipboardList,
  Users,
  ShoppingCart,
  CheckCircle,
  BarChart3,
  User,
  Shield,
  Palette,
  Bell,
  Moon,
  Download,
  LogOut,
  Plus,
  Calendar,
  Package,
  Settings,
  ArrowRight,
  Command,
  Clock,
  Trash2,
  UserCog,
  PieChart,
  Activity,
  TrendingUp,
  FileText,
  Table,
  BarChart,
  PanelLeft,
  Maximize2,
  BellRing,
  Filter,
  CheckSquare,
  Type,
  ChevronDown,
  CalendarDays,
  Key,
  CreditCard,
  Layers,
  Upload,
  Wifi,
  Keyboard,
  UserPlus,
  CheckCheck,
  RefreshCw,
  BellOff,
  ChevronRight,
  Hash,
} from 'lucide-react';
import { 
  searchAllItems, 
  categoryConfig, 
  SearchItem,
  getRecentSearches,
  saveRecentSearch,
  clearRecentSearches,
  getAllSearchItems,
} from '../config/search.config';
import { useAuth } from '../context/AuthContext';

// Extended icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Zap,
  ClipboardList,
  Users,
  ShoppingCart,
  CheckCircle,
  BarChart3,
  User,
  Shield,
  Palette,
  Bell,
  Moon,
  Download,
  Search,
  LogOut,
  Plus,
  Calendar,
  Package,
  Settings,
  UserCog,
  PieChart,
  Activity,
  TrendingUp,
  FileText,
  Clock,
  Table,
  FormInput: Type,
  BarChart,
  PanelLeft,
  Maximize2,
  BellRing,
  ChevronLeftRight: ChevronRight,
  Filter,
  CheckSquare,
  Type,
  ChevronDown,
  CalendarDays,
  Key,
  CreditCard,
  Layers,
  Upload,
  Wifi,
  Keyboard,
  UserPlus,
  CheckCheck,
  RefreshCw,
  BellOff,
};

interface GlobalSearchProps {
  className?: string;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const [groupedResults, setGroupedResults] = useState<Record<string, SearchItem[]>>({});
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [showRecent, setShowRecent] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Load recent searches on mount
  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  // Keyboard shortcut to open search (Cmd+K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setRecentSearches(getRecentSearches());
      setShowRecent(true);
    } else {
      setQuery('');
      setResults([]);
      setGroupedResults({});
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Search when query changes
  useEffect(() => {
    if (query.length > 0) {
      const role = user?.role || 'user';
      const searchResults = searchAllItems(query, role);
      // Group results by category
      const grouped = searchResults.reduce((acc, item) => {
        const category = item.category;
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(item);
        return acc;
      }, {} as Record<string, SearchItem[]>);
      setResults(searchResults);
      setGroupedResults(grouped);
      setSelectedIndex(0);
      setShowRecent(false);
    } else {
      // Show popular items when no query
      const role = user?.role || 'user';
      const allItems = getAllSearchItems(role);
      const popularItems = allItems.filter(item => 
        ['page', 'feature', 'action'].includes(item.category)
      ).slice(0, 8);
      const grouped = popularItems.reduce((acc, item) => {
        const category = item.category;
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(item);
        return acc;
      }, {} as Record<string, SearchItem[]>);
      setResults(popularItems);
      setGroupedResults(grouped);
      setShowRecent(true);
    }
  }, [query, user?.role]);

  // Get flattened results for keyboard navigation
  const flatResults = Object.values(groupedResults).flat();

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, flatResults.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (flatResults[selectedIndex]) {
          handleSelect(flatResults[selectedIndex]);
        } else if (showRecent && recentSearches[selectedIndex]) {
          setQuery(recentSearches[selectedIndex]);
        }
      }
    },
    [flatResults, selectedIndex, showRecent, recentSearches]
  );

  // Scroll selected item into view
  useEffect(() => {
    if (resultsRef.current && flatResults.length > 0) {
      const selectedElement = resultsRef.current.querySelector(`[data-index="${selectedIndex}"]`) as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex, flatResults.length]);

  const handleSelect = (item: SearchItem) => {
    // Save to recent searches
    saveRecentSearch(item.title);
    setIsOpen(false);
    
    // Handle special actions
    if (item.id === 'action-logout') {
      logout();
      navigate('/auth/login');
      return;
    }
    
    if (item.id === 'action-refresh-data') {
      window.location.reload();
      return;
    }
    
    if (item.id === 'action-clear-notifications') {
      // Dispatch clear notifications event
      window.dispatchEvent(new CustomEvent('clear-notifications'));
      return;
    }
    
    if (item.path !== '#' && !item.path.startsWith('#')) {
      navigate(item.path);
    }
  };

  const handleRecentClick = (searchQuery: string) => {
    setQuery(searchQuery);
  };

  const handleClearRecent = () => {
    clearRecentSearches();
    setRecentSearches([]);
  };

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName] || Hash;
    return <IconComponent className="h-4 w-4" />;
  };

  // Render category group
  const renderCategoryGroup = (category: string, items: SearchItem[], startIndex: number) => {
    const config = categoryConfig[category as keyof typeof categoryConfig];
    if (!config || items.length === 0) return null;

    return (
      <div key={category} className="py-2">
        <div className="px-4 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${config.bgColor}`} />
          {config.label}s ({items.length})
        </div>
        {items.map((item, idx) => {
          const globalIndex = startIndex + idx;
          return (
            <button
              key={item.id}
              data-index={globalIndex}
              onClick={() => handleSelect(item)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                globalIndex === selectedIndex
                  ? 'bg-primary/10 border-l-2 border-primary'
                  : 'hover:bg-muted/50 border-l-2 border-transparent'
              }`}
            >
              <div className={`p-2 rounded-lg ${config.bgColor} ${config.borderColor} border`}>
                {getIcon(item.icon)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground truncate">
                    {item.title}
                  </span>
                  {item.parent && (
                    <span className="text-xs text-muted-foreground">
                      in {item.parent}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {item.description}
                </p>
              </div>
              {item.shortcut && (
                <kbd className="hidden sm:inline px-2 py-1 text-xs font-medium bg-muted border rounded">
                  {item.shortcut}
                </kbd>
              )}
              <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </button>
          );
        })}
      </div>
    );
  };

  // searchConfig is already imported at the top

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground bg-muted/50 hover:bg-muted rounded-lg transition-colors border border-transparent hover:border-border ${className}`}
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-medium bg-background border rounded">
          <Command className="h-3 w-3" />K
        </kbd>
      </button>
    );
  }

  // Calculate start indices for each category
  let currentIndex = 0;
  const categoryStartIndices: Record<string, number> = {};
  const categoryOrder = ['page', 'module', 'sub-module', 'feature', 'action', 'component', 'sub-component', 'setting'];
  
  categoryOrder.forEach(category => {
    if (groupedResults[category]) {
      categoryStartIndices[category] = currentIndex;
      currentIndex += groupedResults[category].length;
    }
  });

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-in fade-in-0 duration-200"
        onClick={() => setIsOpen(false)}
      />

      {/* Search Modal */}
      <div className="fixed inset-x-4 top-[8%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50 animate-in slide-in-from-top-4 duration-200">
        <div className="bg-card border rounded-xl shadow-2xl overflow-hidden">
          {/* Search Input */}
          <div className="flex items-center gap-3 px-4 py-3 border-b">
            <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search pages, modules, components, features..."
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-base"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-muted rounded text-muted-foreground"
            >
              <kbd className="text-xs font-medium">ESC</kbd>
            </button>
          </div>

          {/* Results */}
          <div ref={resultsRef} className="max-h-[60vh] overflow-y-auto">
            {/* Recent Searches */}
            {showRecent && recentSearches.length > 0 && (
              <div className="py-2">
                <div className="px-4 py-1.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    Recent Searches
                  </span>
                  <button
                    onClick={handleClearRecent}
                    className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </button>
                </div>
                {recentSearches.map((recent, idx) => (
                  <button
                    key={recent}
                    onClick={() => handleRecentClick(recent)}
                    className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-colors ${
                      idx === selectedIndex && showRecent
                        ? 'bg-primary/10'
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{recent}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Empty State */}
            {query.length === 0 && recentSearches.length === 0 && (
              <div className="px-4 py-12 text-center text-muted-foreground">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-30" />
                <p className="text-base font-medium">Start typing to search</p>
                <p className="text-sm mt-1">
                  Search for pages, modules, components, features, and more
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  {['Dashboard', 'Tasks', 'Reports', 'Settings'].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setQuery(suggestion.toLowerCase())}
                      className="px-3 py-1 text-xs bg-muted hover:bg-muted/80 rounded-full transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {query.length > 0 && results.length === 0 && (
              <div className="px-4 py-12 text-center text-muted-foreground">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-30" />
                <p className="text-base font-medium">No results found for "{query}"</p>
                <p className="text-sm mt-1">Try different keywords or browse categories</p>
              </div>
            )}

            {/* Grouped Results */}
            {query.length > 0 && results.length > 0 && (
              <>
                {categoryOrder.map((category) => {
                  const items = groupedResults[category];
                  if (!items || items.length === 0) return null;
                  return renderCategoryGroup(category, items, categoryStartIndices[category]);
                })}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-2 border-t bg-muted/30 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-background border rounded font-medium">↑</kbd>
                <kbd className="px-1.5 py-0.5 bg-background border rounded font-medium">↓</kbd>
                navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-background border rounded font-medium">↵</kbd>
                select
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-background border rounded font-medium">⌘</kbd>
                <kbd className="px-1.5 py-0.5 bg-background border rounded font-medium">K</kbd>
                open
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-background border rounded font-medium">esc</kbd>
                close
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GlobalSearch;
