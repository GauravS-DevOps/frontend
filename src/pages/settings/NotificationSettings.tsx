// src/pages/settings/NotificationSettings.tsx

import React from 'react';
import { Bell, Mail, Smartphone, MessageSquare, Search, Wifi, WifiOff, Zap, TestTube2 } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { notificationSettings } from '../../config/settings.config';
import { useWebSocketStore } from '../../websocket/store';
import { useNotificationSimulator } from '../../hooks/useNotificationSimulator';

export const NotificationSettings: React.FC = () => {
  const { settings, updateNotification } = useSettings();
  const [searchQuery, setSearchQuery] = React.useState('');
  
  // WebSocket global state
  const wsEnabled = useWebSocketStore((state) => state.enabled);
  const setWsEnabled = useWebSocketStore((state) => state.setEnabled);
  const unreadCount = useWebSocketStore((state) => state.unreadCount);
  const clearNotifications = useWebSocketStore((state) => state.clearNotifications);
  
  // Notification simulator for testing
  const { triggerNotification } = useNotificationSimulator({ enabled: wsEnabled });

  const filteredNotifications = notificationSettings.filter((setting) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      setting.title.toLowerCase().includes(query) ||
      setting.description.toLowerCase().includes(query) ||
      setting.keywords.some((k) => k.includes(query))
    );
  });

  const groupedNotifications = filteredNotifications.reduce((acc, setting) => {
    const screen = setting.screens[0] || 'Other';
    if (!acc[screen]) acc[screen] = [];
    acc[screen].push(setting);
    return acc;
  }, {} as Record<string, typeof notificationSettings>);

  const screenLabels: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/tasks': 'Tasks & Maintenance',
    '/approvals': 'Approvals',
    '/purchase-requests': 'Purchase Requests',
    '/transformers': 'Transformers',
    '/reports': 'Reports',
    '/staff': 'Staff Management',
    '/settings/security': 'Security',
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Notification Settings</h2>
        <p className="text-muted-foreground">
          Manage how and when you receive notifications
        </p>
      </div>

      {/* Real-time Notifications Toggle */}
      <div className="p-6 bg-card border rounded-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {wsEnabled ? (
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <Wifi className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            ) : (
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <WifiOff className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
            )}
            <div>
              <h3 className="font-medium">Real-time Notifications</h3>
              <p className="text-sm text-muted-foreground">
                {wsEnabled 
                  ? 'WebSocket connection is active. You will receive instant notifications.'
                  : 'WebSocket connection is disabled. Enable to receive real-time updates.'}
              </p>
            </div>
          </div>
          
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={wsEnabled}
              onChange={(e) => setWsEnabled(e.target.checked)}
              className="sr-only"
            />
            <div
              className={`relative w-14 h-8 rounded-full transition-colors ${
                wsEnabled ? 'bg-green-500' : 'bg-switch-background'
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform flex items-center justify-center ${
                  wsEnabled ? 'left-7' : 'left-1'
                }`}
              >
                {wsEnabled ? (
                  <Zap className="w-3 h-3 text-green-500" />
                ) : (
                  <WifiOff className="w-3 h-3 text-gray-400" />
                )}
              </div>
            </div>
          </label>
        </div>

        {/* Status Info */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Status:</span>
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${
              wsEnabled 
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            }`}>
              {wsEnabled ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Unread:</span>
            <span className="font-medium">{unreadCount}</span>
          </div>
          
          {/* Test Buttons */}
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => triggerNotification()}
              disabled={!wsEnabled}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <TestTube2 className="w-4 h-4" />
              Test Notification
            </button>
            <button
              onClick={() => {
                if (confirm('Clear all notifications?')) {
                  clearNotifications();
                }
              }}
              className="px-3 py-1.5 text-sm border rounded-lg hover:bg-muted transition-colors"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notifications by keyword..."
          className="w-full pl-10 pr-4 py-2 bg-input-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
        />
      </div>

      {/* Channel Legend */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-muted/30 rounded-lg">
        <span className="text-sm font-medium">Notification Channels:</span>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-blue-500" />
          <span className="text-sm text-muted-foreground">Email</span>
        </div>
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-green-500" />
          <span className="text-sm text-muted-foreground">Push</span>
        </div>
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-purple-500" />
          <span className="text-sm text-muted-foreground">In-App</span>
        </div>
      </div>

      {/* Notification Groups */}
      {Object.entries(groupedNotifications).map(([screen, notifications]) => (
        <div key={screen} className="p-6 bg-card border rounded-lg space-y-4">
          <div className="flex items-center gap-2 border-b pb-3">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="font-medium">{screenLabels[screen] || screen}</h3>
            <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded">
              {notifications.length} notifications
            </span>
          </div>

          <div className="space-y-4">
            {notifications.map((notification) => {
              const notifSettings = settings.notifications[notification.id] || {
                email: false,
                push: false,
                inApp: false,
              };

              return (
                <div
                  key={notification.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-muted/30 rounded-lg"
                >
                  <div className="flex-1">
                    <h4 className="font-medium">{notification.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {notification.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {notification.keywords.slice(0, 4).map((keyword) => (
                        <span
                          key={keyword}
                          className="text-xs px-1.5 py-0.5 bg-muted rounded"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {/* Email Toggle */}
                    {notification.channels.includes('email') && (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifSettings.email}
                          onChange={(e) =>
                            updateNotification(notification.id, 'email', e.target.checked)
                          }
                          className="sr-only"
                        />
                        <div
                          className={`relative w-10 h-6 rounded-full transition-colors ${
                            notifSettings.email ? 'bg-blue-500' : 'bg-switch-background'
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                              notifSettings.email ? 'left-5' : 'left-1'
                            }`}
                          />
                        </div>
                        <Mail className="w-4 h-4 text-muted-foreground" />
                      </label>
                    )}

                    {/* Push Toggle */}
                    {notification.channels.includes('push') && (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifSettings.push}
                          onChange={(e) =>
                            updateNotification(notification.id, 'push', e.target.checked)
                          }
                          className="sr-only"
                        />
                        <div
                          className={`relative w-10 h-6 rounded-full transition-colors ${
                            notifSettings.push ? 'bg-green-500' : 'bg-switch-background'
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                              notifSettings.push ? 'left-5' : 'left-1'
                            }`}
                          />
                        </div>
                        <Smartphone className="w-4 h-4 text-muted-foreground" />
                      </label>
                    )}

                    {/* In-App Toggle */}
                    {notification.channels.includes('inApp') && (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifSettings.inApp}
                          onChange={(e) =>
                            updateNotification(notification.id, 'inApp', e.target.checked)
                          }
                          className="sr-only"
                        />
                        <div
                          className={`relative w-10 h-6 rounded-full transition-colors ${
                            notifSettings.inApp ? 'bg-purple-500' : 'bg-switch-background'
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                              notifSettings.inApp ? 'left-5' : 'left-1'
                            }`}
                          />
                        </div>
                        <MessageSquare className="w-4 h-4 text-muted-foreground" />
                      </label>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => {
            notificationSettings.forEach((n) => {
              n.channels.forEach((channel) => {
                updateNotification(n.id, channel, true);
              });
            });
          }}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          Enable All
        </button>
        <button
          onClick={() => {
            notificationSettings.forEach((n) => {
              n.channels.forEach((channel) => {
                updateNotification(n.id, channel, false);
              });
            });
          }}
          className="px-4 py-2 border rounded-lg hover:bg-muted transition-colors"
        >
          Disable All
        </button>
        <button
          onClick={() => {
            notificationSettings.forEach((n) => {
              n.channels.forEach((channel) => {
                updateNotification(n.id, channel, n.channels.includes(channel) && n.defaultEnabled);
              });
            });
          }}
          className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          Reset to Defaults
        </button>
      </div>

      {/* API Integration Info */}
      <div className="p-6 bg-muted/30 border rounded-lg space-y-4">
        <h3 className="font-medium flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          API Integration
        </h3>
        <p className="text-sm text-muted-foreground">
          For production, connect to your WebSocket server to receive real-time notifications.
          See the commented code in <code className="px-1.5 py-0.5 bg-muted rounded text-xs">src/hooks/useNotificationSimulator.ts</code> for 
          API-based implementation examples including:
        </p>
        <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
          <li>WebSocket connection with authentication</li>
          <li>Fetching initial notifications from REST API</li>
          <li>Mark as read via API calls</li>
          <li>Notification preferences sync</li>
          <li>Push notification subscription</li>
        </ul>
      </div>
    </div>
  );
};
