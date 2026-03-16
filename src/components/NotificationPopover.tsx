// src/components/NotificationPopover.tsx

import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Check, 
  CheckCheck, 
  Trash2, 
  Settings, 
  X,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Info,
  ExternalLink,
  MoreHorizontal,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../websocket/hooks';
import { NotificationPayload } from '../websocket/types';
import { useWebSocketStore } from '../websocket/store';
import { cn } from '../utils/cn';

// ============================================================================
// NOTIFICATION ICON BY TYPE
// ============================================================================

const NotificationIcon: React.FC<{ type: NotificationPayload['type'] }> = ({ type }) => {
  const iconClass = "w-4 h-4";
  
  switch (type) {
    case 'success':
      return <CheckCircle2 className={cn(iconClass, "text-green-500")} />;
    case 'warning':
      return <AlertTriangle className={cn(iconClass, "text-yellow-500")} />;
    case 'error':
      return <AlertCircle className={cn(iconClass, "text-red-500")} />;
    case 'info':
    default:
      return <Info className={cn(iconClass, "text-blue-500")} />;
  }
};

// ============================================================================
// NOTIFICATION ITEM
// ============================================================================

interface NotificationItemProps {
  notification: NotificationPayload;
  onMarkAsRead: (id: string) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onMarkAsRead,
  onRemove,
  onClose,
}) => {
  const [showActions, setShowActions] = useState(false);
  
  const timeAgo = React.useMemo(() => {
    const now = new Date();
    const created = new Date(notification.createdAt);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return created.toLocaleDateString();
  }, [notification.createdAt]);

  const handleClick = () => {
    if (!notification.read) {
      onMarkAsRead(notification.id);
    }
    if (notification.link) {
      onClose();
    }
  };

  const content = (
    <div
      className={cn(
        "relative p-3 hover:bg-muted/50 transition-colors cursor-pointer group",
        !notification.read && "bg-primary/5"
      )}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      onClick={handleClick}
    >
      <div className="flex gap-3">
        {/* Unread indicator */}
        {!notification.read && (
          <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full" />
        )}
        
        {/* Icon */}
        <div className="flex-shrink-0 mt-0.5">
          <NotificationIcon type={notification.type} />
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-sm font-medium truncate",
            !notification.read && "text-foreground",
            notification.read && "text-muted-foreground"
          )}>
            {notification.title}
          </p>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
            {notification.message}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-xs text-muted-foreground">{timeAgo}</span>
            {notification.category && (
              <span className="text-xs px-1.5 py-0.5 bg-muted rounded capitalize">
                {notification.category}
              </span>
            )}
          </div>
          
          {/* Actions buttons from notification */}
          {notification.actions && notification.actions.length > 0 && (
            <div className="flex gap-2 mt-2">
              {notification.actions.map((action) => (
                <button
                  key={action.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle action
                    console.log('Action clicked:', action);
                  }}
                  className={cn(
                    "text-xs px-2 py-1 rounded transition-colors",
                    action.style === 'primary' && "bg-primary text-primary-foreground hover:bg-primary/90",
                    action.style === 'secondary' && "bg-muted hover:bg-muted/80",
                    action.style === 'danger' && "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  )}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Quick actions */}
        <div className={cn(
          "flex-shrink-0 flex flex-col gap-1 transition-opacity",
          showActions ? "opacity-100" : "opacity-0"
        )}>
          {!notification.read && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMarkAsRead(notification.id);
              }}
              className="p-1 hover:bg-muted rounded transition-colors"
              title="Mark as read"
            >
              <Check className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove(notification.id);
            }}
            className="p-1 hover:bg-destructive/10 rounded transition-colors"
            title="Remove"
          >
            <X className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
          </button>
        </div>
        
        {/* External link indicator */}
        {notification.link && (
          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </div>
    </div>
  );

  if (notification.link) {
    return (
      <Link to={notification.link} className="block">
        {content}
      </Link>
    );
  }

  return content;
};

// ============================================================================
// NOTIFICATION POPOVER
// ============================================================================

interface NotificationPopoverProps {
  maxHeight?: string;
  showSettingsLink?: boolean;
}

export const NotificationPopover: React.FC<NotificationPopoverProps> = ({
  maxHeight = '400px',
  showSettingsLink = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');
  const popoverRef = useRef<HTMLDivElement>(null);
  
  const {
    notifications,
    unreadNotifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    remove,
    clear,
  } = useNotifications();

  // Check if WebSocket is enabled
  const wsEnabled = useWebSocketStore((state) => state.enabled);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const displayedNotifications = activeTab === 'unread' ? unreadNotifications : notifications;

  return (
    <div className="relative" ref={popoverRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative p-2 rounded-lg transition-colors",
          isOpen ? "bg-muted" : "hover:bg-muted"
        )}
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
      >
        <Bell className="w-5 h-5" />
        
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] text-[10px] font-bold text-white bg-destructive rounded-full px-1">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
        
        {/* Offline indicator */}
        {!wsEnabled && (
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-yellow-500 border-2 border-background rounded-full" />
        )}
      </button>

      {/* Popover */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-card border rounded-lg shadow-lg z-50 overflow-hidden animate-in fade-in-0 zoom-in-95">
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b bg-muted/30">
            <h3 className="font-semibold">Notifications</h3>
            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  onClick={() => markAllAsRead()}
                  className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                  title="Mark all as read"
                >
                  <CheckCheck className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to clear all notifications?')) {
                      clear();
                    }
                  }}
                  className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                  title="Clear all"
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
              {showSettingsLink && (
                <Link
                  to="/settings"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                  title="Notification settings"
                >
                  <Settings className="w-4 h-4 text-muted-foreground" />
                </Link>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('all')}
              className={cn(
                "flex-1 py-2 text-sm font-medium transition-colors",
                activeTab === 'all'
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setActiveTab('unread')}
              className={cn(
                "flex-1 py-2 text-sm font-medium transition-colors",
                activeTab === 'unread'
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Unread ({unreadCount})
            </button>
          </div>

          {/* WebSocket disabled warning */}
          {!wsEnabled && (
            <div className="flex items-center gap-2 p-2 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>Real-time notifications are disabled</span>
              <Link
                to="/settings"
                onClick={() => setIsOpen(false)}
                className="ml-auto underline hover:no-underline"
              >
                Enable
              </Link>
            </div>
          )}

          {/* Notifications List */}
          <div className="overflow-y-auto divide-y" style={{ maxHeight }}>
            {displayedNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <Bell className="w-12 h-12 text-muted-foreground/30 mb-3" />
                <p className="text-muted-foreground font-medium">
                  {activeTab === 'unread' ? 'No unread notifications' : 'No notifications yet'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activeTab === 'unread'
                    ? 'You\'re all caught up!'
                    : 'Notifications will appear here'}
                </p>
              </div>
            ) : (
              displayedNotifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={markAsRead}
                  onRemove={remove}
                  onClose={() => setIsOpen(false)}
                />
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t p-2 bg-muted/30">
              <Link
                to="/notifications"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center text-sm text-primary hover:underline py-1"
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// NOTIFICATION BELL ICON (Simple version)
// ============================================================================

interface NotificationBellProps {
  onClick?: () => void;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({ onClick }) => {
  const unreadCount = useWebSocketStore((state) => state.unreadCount);
  const wsEnabled = useWebSocketStore((state) => state.enabled);

  return (
    <button
      onClick={onClick}
      className="relative p-2 hover:bg-muted rounded-lg transition-colors"
      aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
    >
      <Bell className="w-5 h-5" />
      
      {/* Unread Badge */}
      {unreadCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] text-[10px] font-bold text-white bg-destructive rounded-full px-1 animate-pulse">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
      
      {/* Offline indicator */}
      {!wsEnabled && (
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-yellow-500 border-2 border-background rounded-full" />
      )}
    </button>
  );
};

export default NotificationPopover;
