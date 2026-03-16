// src/websocket/store.ts
import { create } from 'zustand';
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware';
import {
  WSStoreState,
  ConnectionState,
  ConnectionStats,
  WSMessage,
  NotificationPayload,
  PresencePayload,
  ChatPayload,
  DataUpdatePayload,
} from './types';

const MAX_MESSAGES_PER_CHANNEL = 100;
const MAX_NOTIFICATIONS = 50;
const MAX_CHAT_MESSAGES = 200;
const MAX_ENTITY_UPDATES = 50;

/**
 * Create initial connection stats
 */
const createInitialStats = (connectionId: string): ConnectionStats => ({
  connectionId,
  state: 'disconnected',
  reconnectAttempts: 0,
  messagesSent: 0,
  messagesReceived: 0,
  errors: 0,
});

/**
 * WebSocket Store using Zustand
 */
export const useWebSocketStore = create<WSStoreState>()(
  devtools(
    subscribeWithSelector(
      persist(
        (set) => ({
          // Initial state
          connections: {},
          connectionStats: {},
          messages: {},
          notifications: [],
          unreadCount: 0,
          presence: {},
          chatRooms: {},
          entityUpdates: {},
          enabled: true,

          // Connection management
          setConnectionState: (connectionId: string, state: ConnectionState) =>
            set((prev) => ({
              connections: { ...prev.connections, [connectionId]: state },
              connectionStats: {
                ...prev.connectionStats,
                [connectionId]: {
                  ...(prev.connectionStats[connectionId] || createInitialStats(connectionId)),
                  state,
                  ...(state === 'connected' ? { connectedAt: Date.now() } : {}),
                  ...(state === 'disconnected' ? { disconnectedAt: Date.now() } : {}),
                },
              },
            })),

          updateConnectionStats: (connectionId: string, stats: Partial<ConnectionStats>) =>
            set((prev) => ({
              connectionStats: {
                ...prev.connectionStats,
                [connectionId]: {
                  ...(prev.connectionStats[connectionId] || createInitialStats(connectionId)),
                  ...stats,
                },
              },
            })),

          // Message management
          addMessage: (channel: string, message: WSMessage) =>
            set((prev) => {
              const channelMessages = prev.messages[channel] || [];
              const newMessages = [
                ...channelMessages,
                { ...message, timestamp: message.timestamp || Date.now() },
              ].slice(-MAX_MESSAGES_PER_CHANNEL);
              return {
                messages: { ...prev.messages, [channel]: newMessages },
              };
            }),

          clearMessages: (channel: string) =>
            set((prev) => {
              const { [channel]: _, ...rest } = prev.messages;
              return { messages: rest };
            }),

          // Notification management
          addNotification: (notification: NotificationPayload) =>
            set((prev) => {
              const exists = prev.notifications.some((n) => n.id === notification.id);
              if (exists) return prev;

              const newNotification = { ...notification, read: notification.read ?? false };
              let notifications = [newNotification, ...prev.notifications];
              let unreadCount = prev.unreadCount + (newNotification.read ? 0 : 1);

              // Keep only last N notifications
              if (notifications.length > MAX_NOTIFICATIONS) {
                const removed = notifications.pop();
                if (removed && !removed.read) {
                  unreadCount = Math.max(0, unreadCount - 1);
                }
              }

              return { notifications, unreadCount };
            }),

          markNotificationRead: (id: string) =>
            set((prev) => {
              const notification = prev.notifications.find((n) => n.id === id);
              if (!notification || notification.read) return prev;

              return {
                notifications: prev.notifications.map((n) =>
                  n.id === id ? { ...n, read: true } : n
                ),
                unreadCount: Math.max(0, prev.unreadCount - 1),
              };
            }),

          markAllNotificationsRead: () =>
            set((prev) => ({
              notifications: prev.notifications.map((n) => ({ ...n, read: true })),
              unreadCount: 0,
            })),

          removeNotification: (id: string) =>
            set((prev) => {
              const notification = prev.notifications.find((n) => n.id === id);
              if (!notification) return prev;

              return {
                notifications: prev.notifications.filter((n) => n.id !== id),
                unreadCount: notification.read
                  ? prev.unreadCount
                  : Math.max(0, prev.unreadCount - 1),
              };
            }),

          clearNotifications: () =>
            set(() => ({ notifications: [], unreadCount: 0 })),

          // Presence management
          updatePresence: (userId: string, presence: PresencePayload) =>
            set((prev) => ({
              presence: { ...prev.presence, [userId]: presence },
            })),

          removePresence: (userId: string) =>
            set((prev) => {
              const { [userId]: _, ...rest } = prev.presence;
              return { presence: rest };
            }),

          // Chat management
          addChatMessage: (roomId: string, message: ChatPayload) =>
            set((prev) => {
              const roomMessages = prev.chatRooms[roomId] || [];
              const exists = roomMessages.some((m) => m.id === message.id);
              if (exists) return prev;

              const newMessages = [...roomMessages, message].slice(-MAX_CHAT_MESSAGES);
              return {
                chatRooms: { ...prev.chatRooms, [roomId]: newMessages },
              };
            }),

          clearChatRoom: (roomId: string) =>
            set((prev) => {
              const { [roomId]: _, ...rest } = prev.chatRooms;
              return { chatRooms: rest };
            }),

          // Entity updates management
          addEntityUpdate: (entity: string, update: DataUpdatePayload) =>
            set((prev) => {
              const entityUpdates = prev.entityUpdates[entity] || [];
              const newUpdates = [...entityUpdates, update].slice(-MAX_ENTITY_UPDATES);
              return {
                entityUpdates: { ...prev.entityUpdates, [entity]: newUpdates },
              };
            }),

          clearEntityUpdates: (entity: string) =>
            set((prev) => {
              const { [entity]: _, ...rest } = prev.entityUpdates;
              return { entityUpdates: rest };
            }),

          // Global state
          setEnabled: (enabled: boolean) => set(() => ({ enabled })),

          reset: () =>
            set(() => ({
              connections: {},
              connectionStats: {},
              messages: {},
              notifications: [],
              unreadCount: 0,
              presence: {},
              chatRooms: {},
              entityUpdates: {},
            })),
        }),
        {
          name: 'websocket-store',
          // Only persist notifications and settings
          partialize: (state) => ({
            notifications: state.notifications,
            unreadCount: state.unreadCount,
            enabled: state.enabled,
          }),
        }
      )
    ),
    { name: 'WebSocketStore' }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectConnectionState = (connectionId: string) => (state: WSStoreState) =>
  state.connections[connectionId] || 'disconnected';

export const selectConnectionStats = (connectionId: string) => (state: WSStoreState) =>
  state.connectionStats[connectionId];

export const selectMessages = (channel: string) => (state: WSStoreState) =>
  state.messages[channel] || [];

export const selectNotifications = (state: WSStoreState) => state.notifications;

export const selectUnreadCount = (state: WSStoreState) => state.unreadCount;

export const selectUnreadNotifications = (state: WSStoreState) =>
  state.notifications.filter((n) => !n.read);

export const selectPresence = (userId: string) => (state: WSStoreState) =>
  state.presence[userId];

export const selectAllPresence = (state: WSStoreState) => state.presence;

export const selectOnlineUsers = (state: WSStoreState) =>
  Object.values(state.presence).filter((p) => p.status === 'online');

export const selectChatMessages = (roomId: string) => (state: WSStoreState) =>
  state.chatRooms[roomId] || [];

export const selectEntityUpdates = (entity: string) => (state: WSStoreState) =>
  state.entityUpdates[entity] || [];

export const selectIsEnabled = (state: WSStoreState) => state.enabled;

export const selectIsConnected = (connectionId: string) => (state: WSStoreState) =>
  state.connections[connectionId] === 'connected';
