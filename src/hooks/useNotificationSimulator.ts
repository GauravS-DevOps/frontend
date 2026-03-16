// src/hooks/useNotificationSimulator.ts
// This hook simulates WebSocket notifications for demo purposes
// In production, replace with actual WebSocket connection

import { useEffect, useRef, useCallback } from 'react';
import { useWebSocketStore } from '../websocket/store';
import { NotificationPayload } from '../websocket/types';
import { useSettings } from '../context/SettingsContext';

// ============================================================================
// NOTIFICATION TEMPLATES
// ============================================================================

interface NotificationTemplate {
  category: string;
  titleTemplate: string;
  messageTemplate: string;
  type: NotificationPayload['type'];
  link?: string;
  variables?: Record<string, string[]>;
}

const notificationTemplates: NotificationTemplate[] = [
  // Dashboard
  {
    category: 'dashboard',
    titleTemplate: 'Dashboard Alert',
    messageTemplate: 'Your {metric} has {action} by {percentage}% in the last hour.',
    type: 'info',
    link: '/dashboard',
    variables: {
      metric: ['revenue', 'user signups', 'page views', 'conversion rate'],
      action: ['increased', 'decreased'],
      percentage: ['5', '10', '15', '20', '25'],
    },
  },
  // Tasks
  {
    category: 'tasks',
    titleTemplate: 'Task {status}',
    messageTemplate: 'Task "{taskName}" has been {status} by {user}.',
    type: 'success',
    link: '/tasks',
    variables: {
      status: ['completed', 'updated', 'assigned'],
      taskName: ['Transformer Inspection', 'Maintenance Check', 'Safety Audit', 'Equipment Calibration'],
      user: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'],
    },
  },
  // Approvals
  {
    category: 'approvals',
    titleTemplate: 'Approval Required',
    messageTemplate: 'New {documentType} from {department} requires your approval.',
    type: 'warning',
    link: '/approvals',
    variables: {
      documentType: ['purchase request', 'expense report', 'leave request', 'budget proposal'],
      department: ['Engineering', 'Operations', 'HR', 'Finance'],
    },
  },
  // Purchase Requests
  {
    category: 'purchase',
    titleTemplate: 'Purchase Request Update',
    messageTemplate: 'PR #{prNumber} for {item} has been {status}.',
    type: 'info',
    link: '/purchase-requests',
    variables: {
      prNumber: ['1234', '1235', '1236', '1237', '1238'],
      item: ['Safety Equipment', 'Transformers', 'Tools', 'Spare Parts'],
      status: ['approved', 'rejected', 'pending review', 'shipped'],
    },
  },
  // Staff
  {
    category: 'staff',
    titleTemplate: 'Staff Notification',
    messageTemplate: '{staffName} has {action} their {document}.',
    type: 'info',
    link: '/staff',
    variables: {
      staffName: ['John Doe', 'Jane Smith', 'Mike Johnson'],
      action: ['submitted', 'updated', 'requested'],
      document: ['timesheet', 'leave application', 'profile information'],
    },
  },
  // Transformers
  {
    category: 'transformers',
    titleTemplate: 'Transformer Alert',
    messageTemplate: 'Transformer {transformerId} at {location} - {alertType}.',
    type: 'error',
    link: '/transformers',
    variables: {
      transformerId: ['TRF-001', 'TRF-002', 'TRF-003', 'TRF-004'],
      location: ['Substation A', 'Substation B', 'Plant C', 'Facility D'],
      alertType: ['temperature warning', 'maintenance due', 'oil level low', 'overload detected'],
    },
  },
  // Reports
  {
    category: 'reports',
    titleTemplate: 'Report Ready',
    messageTemplate: 'Your {reportType} report for {period} is ready to download.',
    type: 'success',
    link: '/reports',
    variables: {
      reportType: ['Monthly Analytics', 'Weekly Summary', 'Performance', 'Audit'],
      period: ['Q1 2024', 'January 2024', 'Last Week', 'This Month'],
    },
  },
  // Security
  {
    category: 'security',
    titleTemplate: 'Security Alert',
    messageTemplate: '{action} from {location} on {device}.',
    type: 'warning',
    link: '/settings/security',
    variables: {
      action: ['New login detected', 'Password changed', 'Two-factor enabled', 'Session expired'],
      location: ['New York, US', 'London, UK', 'Tokyo, JP', 'Sydney, AU'],
      device: ['Chrome on Windows', 'Safari on Mac', 'Mobile App', 'Firefox on Linux'],
    },
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

const getRandomElement = <T>(arr: T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};

const generateId = (): string => {
  return `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const interpolateTemplate = (template: string, variables: Record<string, string[]>): string => {
  let result = template;
  Object.entries(variables).forEach(([key, values]) => {
    result = result.replace(`{${key}}`, getRandomElement(values));
  });
  return result;
};

const generateRandomNotification = (): NotificationPayload => {
  const template = getRandomElement(notificationTemplates);
  
  const title = template.variables 
    ? interpolateTemplate(template.titleTemplate, template.variables)
    : template.titleTemplate;
    
  const message = template.variables
    ? interpolateTemplate(template.messageTemplate, template.variables)
    : template.messageTemplate;

  return {
    id: generateId(),
    title,
    message,
    type: template.type,
    category: template.category,
    link: template.link,
    read: false,
    createdAt: new Date().toISOString(),
    actions: template.type === 'warning' ? [
      { id: 'view', label: 'View', action: 'view', style: 'primary' },
      { id: 'dismiss', label: 'Dismiss', action: 'dismiss', style: 'secondary' },
    ] : undefined,
  };
};

// ============================================================================
// NOTIFICATION SIMULATOR HOOK
// ============================================================================

interface UseNotificationSimulatorOptions {
  /** Enable/disable the simulator */
  enabled?: boolean;
  /** Minimum interval between notifications (ms) */
  minInterval?: number;
  /** Maximum interval between notifications (ms) */
  maxInterval?: number;
  /** Categories to generate notifications for (empty = all) */
  categories?: string[];
}

export function useNotificationSimulator(options: UseNotificationSimulatorOptions = {}) {
  const {
    enabled = true,
    minInterval = 10000, // 10 seconds
    maxInterval = 30000, // 30 seconds
    categories = [],
  } = options;

  const { settings } = useSettings();
  const { addNotification } = useWebSocketStore.getState();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Check if notifications are globally enabled
  const wsEnabled = useWebSocketStore((state) => state.enabled);

  const generateAndAddNotification = useCallback(() => {
    let notification = generateRandomNotification();
    
    // Filter by categories if specified
    if (categories.length > 0) {
      const attempts = 10;
      for (let i = 0; i < attempts; i++) {
        if (categories.includes(notification.category || '')) break;
        notification = generateRandomNotification();
      }
    }

    // Check if this notification category is enabled in settings
    const notifSettings = settings.notifications[notification.category || ''];
    if (notifSettings?.inApp === false) {
      return; // Skip this notification
    }

    addNotification(notification);
  }, [addNotification, categories, settings.notifications]);

  const scheduleNext = useCallback(() => {
    const delay = Math.floor(Math.random() * (maxInterval - minInterval)) + minInterval;
    timeoutRef.current = setTimeout(() => {
      generateAndAddNotification();
      scheduleNext();
    }, delay);
  }, [generateAndAddNotification, minInterval, maxInterval]);

  useEffect(() => {
    if (enabled && wsEnabled) {
      // Generate first notification after a short delay
      timeoutRef.current = setTimeout(() => {
        generateAndAddNotification();
        scheduleNext();
      }, 5000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [enabled, wsEnabled, generateAndAddNotification, scheduleNext]);

  // Manual trigger for testing
  const triggerNotification = useCallback((category?: string) => {
    let notification = generateRandomNotification();
    if (category) {
      const attempts = 10;
      for (let i = 0; i < attempts; i++) {
        if (notification.category === category) break;
        notification = generateRandomNotification();
      }
    }
    addNotification(notification);
    return notification;
  }, [addNotification]);

  return {
    triggerNotification,
    generateRandomNotification,
  };
}

// ============================================================================
// API-BASED IMPLEMENTATION (PRODUCTION)
// ============================================================================

/*
// For production, use this implementation instead of the simulator

import { useWebSocket, useNotifications } from '../websocket/hooks';
import { WS_CONFIGS } from '../websocket/config';
import { apiGet } from '../api';

export function useNotificationWebSocket() {
  const { notifications, unreadCount, addNotification, markAsRead, markAllAsRead } = useNotifications();
  
  // Connect to WebSocket
  const { isConnected, send } = useWebSocket(WS_CONFIGS.NOTIFICATIONS, {
    onMessage: (message, connectionId) => {
      if (message.type === 'notification') {
        addNotification(message.payload as NotificationPayload);
      }
    },
    onOpen: (event, connectionId) => {
      console.log('Notification WebSocket connected');
      // Optionally subscribe to specific channels
      send({
        type: 'subscribe',
        channel: 'user:notifications',
        payload: {},
      });
    },
    onError: (event, connectionId) => {
      console.error('Notification WebSocket error');
    },
  });

  // Fetch initial notifications from API
  useEffect(() => {
    const fetchInitialNotifications = async () => {
      try {
        const response = await apiGet<NotificationPayload[]>('/notifications', {
          params: { limit: 20, unread: true },
        });
        
        if (response.data) {
          response.data.forEach((notification) => {
            addNotification(notification);
          });
        }
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
      }
    };

    fetchInitialNotifications();
  }, []);

  // Mark notification as read via API
  const markAsReadApi = async (id: string) => {
    try {
      await apiPost(`/notifications/${id}/read`, {});
      markAsRead(id);
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  // Mark all notifications as read via API
  const markAllAsReadApi = async () => {
    try {
      await apiPost('/notifications/read-all', {});
      markAllAsRead();
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
    }
  };

  return {
    notifications,
    unreadCount,
    isConnected,
    markAsRead: markAsReadApi,
    markAllAsRead: markAllAsReadApi,
  };
}

// ============================================================================
// NOTIFICATION SERVICE (API LAYER)
// ============================================================================

// src/services/notificationService.ts

import { apiGet, apiPost, apiDelete } from '../api';
import { NotificationPayload } from '../websocket/types';

export interface NotificationFilters {
  unread?: boolean;
  category?: string;
  type?: NotificationPayload['type'];
  startDate?: string;
  endDate?: string;
}

export interface NotificationListResponse {
  notifications: NotificationPayload[];
  total: number;
  unreadCount: number;
  hasMore: boolean;
}

export const notificationService = {
  // Get all notifications with filters
  async getNotifications(
    page: number = 1,
    limit: number = 20,
    filters?: NotificationFilters
  ): Promise<NotificationListResponse> {
    const response = await apiGet<NotificationListResponse>('/notifications', {
      params: { page, limit, ...filters },
    });
    return response.data;
  },

  // Get unread count
  async getUnreadCount(): Promise<number> {
    const response = await apiGet<{ count: number }>('/notifications/unread-count');
    return response.data.count;
  },

  // Mark single notification as read
  async markAsRead(id: string): Promise<void> {
    await apiPost(`/notifications/${id}/read`, {});
  },

  // Mark multiple notifications as read
  async markMultipleAsRead(ids: string[]): Promise<void> {
    await apiPost('/notifications/mark-read', { ids });
  },

  // Mark all notifications as read
  async markAllAsRead(): Promise<void> {
    await apiPost('/notifications/read-all', {});
  },

  // Delete notification
  async deleteNotification(id: string): Promise<void> {
    await apiDelete(`/notifications/${id}`);
  },

  // Delete all notifications
  async deleteAllNotifications(): Promise<void> {
    await apiDelete('/notifications/all');
  },

  // Get notification preferences
  async getPreferences(): Promise<Record<string, NotificationPreference>> {
    const response = await apiGet<Record<string, NotificationPreference>>('/notifications/preferences');
    return response.data;
  },

  // Update notification preferences
  async updatePreferences(
    preferences: Record<string, Partial<NotificationPreference>>
  ): Promise<void> {
    await apiPost('/notifications/preferences', preferences);
  },

  // Subscribe to push notifications
  async subscribeToPush(subscription: PushSubscription): Promise<void> {
    await apiPost('/notifications/push/subscribe', {
      endpoint: subscription.endpoint,
      keys: subscription.toJSON().keys,
    });
  },

  // Unsubscribe from push notifications
  async unsubscribeFromPush(): Promise<void> {
    await apiPost('/notifications/push/unsubscribe', {});
  },
};

interface NotificationPreference {
  email: boolean;
  push: boolean;
  inApp: boolean;
}

// ============================================================================
// BACKEND WEBSOCKET INTEGRATION EXAMPLE
// ============================================================================

// Backend should send notifications in this format:
// {
//   "type": "notification",
//   "channel": "user:notifications",
//   "payload": {
//     "id": "notif_123",
//     "title": "New Task Assigned",
//     "message": "You have been assigned a new maintenance task",
//     "type": "info",
//     "category": "tasks",
//     "link": "/tasks/123",
//     "read": false,
//     "createdAt": "2024-01-15T10:30:00Z",
//     "actions": [
//       { "id": "view", "label": "View Task", "action": "view", "style": "primary" },
//       { "id": "dismiss", "label": "Dismiss", "action": "dismiss", "style": "secondary" }
//     ]
//   },
//   "timestamp": 1705315800000
// }

// Connect to WebSocket with authentication:
// const config: WSConnectionConfig = {
//   id: 'notifications',
//   url: 'wss://api.example.com/ws/notifications',
//   autoReconnect: true,
//   maxReconnectAttempts: 10,
//   heartbeatInterval: 30000,
//   getAuthToken: () => getCookie('access_token'),
//   debug: process.env.NODE_ENV === 'development',
// };

*/
