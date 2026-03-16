// src/websocket/hooks.ts
import { useEffect, useCallback, useMemo, useRef } from 'react';
import { wsManager } from './manager';
import { useWebSocketStore } from './store';
import {
  WSConnectionConfig,
  WSEventHandlers,
  WSMessage,
  UseWebSocketOptions,
  ConnectionState,
  NotificationPayload,
  ChatPayload,
  PresencePayload,
  DataUpdatePayload,
} from './types';

/**
 * Hook to manage WebSocket connection
 */
export function useWebSocket(
  config: WSConnectionConfig,
  handlers?: WSEventHandlers
) {
  const connectionId = config.id;
  
  const connectionState = useWebSocketStore(
    (state) => state.connections[connectionId] || 'disconnected'
  );
  
  const stats = useWebSocketStore(
    (state) => state.connectionStats[connectionId]
  );

  const isEnabled = useWebSocketStore((state) => state.enabled);

  // Register and connect on mount
  useEffect(() => {
    wsManager.registerConnection(config, handlers);

    if (config.autoConnect !== false && isEnabled) {
      wsManager.connect(connectionId);
    }

    return () => {
      wsManager.disconnect(connectionId);
    };
  }, [connectionId]);

  // Update handlers if they change
  useEffect(() => {
    if (handlers) {
      wsManager.registerConnection(config, handlers);
    }
  }, [handlers]);

  const connect = useCallback(() => {
    wsManager.connect(connectionId);
  }, [connectionId]);

  const disconnect = useCallback(() => {
    wsManager.disconnect(connectionId, false);
  }, [connectionId]);

  const send = useCallback(
    <T = unknown>(message: WSMessage<T>) => {
      return wsManager.send(connectionId, message);
    },
    [connectionId]
  );

  const subscribe = useCallback(
    (channel: string, handler: (message: WSMessage) => void) => {
      return wsManager.subscribe(connectionId, channel, handler);
    },
    [connectionId]
  );

  const unsubscribe = useCallback(
    (channel: string, handler?: (message: WSMessage) => void) => {
      wsManager.unsubscribe(connectionId, channel, handler);
    },
    [connectionId]
  );

  const isConnected = connectionState === 'connected';

  return {
    connectionId,
    connectionState,
    stats,
    isConnected,
    isEnabled,
    connect,
    disconnect,
    send,
    subscribe,
    unsubscribe,
  };
}

/**
 * Hook to subscribe to a channel
 */
export function useChannel<T = unknown>(
  connectionId: string,
  channel: string,
  options?: UseWebSocketOptions
) {
  const { enabled = true, filter, transform } = options || {};
  
  const messages = useWebSocketStore((state) => state.messages[channel] || []);
  
  const handlersRef = useRef<Set<(message: WSMessage<T>) => void>>(new Set());

  // Subscribe to channel
  useEffect(() => {
    if (!enabled) return;

    const handler = (message: WSMessage) => {
      let processedMessage = message as WSMessage<T>;

      // Apply filter
      if (filter && !filter(message)) return;

      // Apply transform
      if (transform) {
        processedMessage = transform(message) as WSMessage<T>;
      }

      // Call all registered handlers
      handlersRef.current.forEach((h) => h(processedMessage));
    };

    const unsubscribe = wsManager.subscribe(connectionId, channel, handler);

    return () => {
      unsubscribe();
    };
  }, [connectionId, channel, enabled, filter, transform]);

  const onMessage = useCallback((handler: (message: WSMessage<T>) => void) => {
    handlersRef.current.add(handler);
    return () => handlersRef.current.delete(handler);
  }, []);

  const send = useCallback(
    (payload: T, type: string = 'message') => {
      return wsManager.send(connectionId, {
        type,
        channel,
        payload,
      });
    },
    [connectionId, channel]
  );

  const clearMessages = useCallback(() => {
    useWebSocketStore.getState().clearMessages(channel);
  }, [channel]);

  return {
    messages: messages as WSMessage<T>[],
    send,
    onMessage,
    clearMessages,
  };
}

/**
 * Hook for notifications
 */
export function useNotifications() {
  const notifications = useWebSocketStore((state) => state.notifications);
  const unreadCount = useWebSocketStore((state) => state.unreadCount);
  
  const {
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
    removeNotification,
    clearNotifications,
  } = useWebSocketStore.getState();

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => !n.read),
    [notifications]
  );

  const readNotifications = useMemo(
    () => notifications.filter((n) => n.read),
    [notifications]
  );

  const getByCategory = useCallback(
    (category: string) => notifications.filter((n) => n.category === category),
    [notifications]
  );

  const getByType = useCallback(
    (type: NotificationPayload['type']) =>
      notifications.filter((n) => n.type === type),
    [notifications]
  );

  return {
    notifications,
    unreadNotifications,
    readNotifications,
    unreadCount,
    addNotification,
    markAsRead: markNotificationRead,
    markAllAsRead: markAllNotificationsRead,
    remove: removeNotification,
    clear: clearNotifications,
    getByCategory,
    getByType,
  };
}

/**
 * Hook for presence/online status
 */
export function usePresence(connectionId: string) {
  const presence = useWebSocketStore((state) => state.presence);
  const { updatePresence, removePresence } = useWebSocketStore.getState();

  const onlineUsers = useMemo(
    () => Object.values(presence).filter((p) => p.status === 'online'),
    [presence]
  );

  const awayUsers = useMemo(
    () => Object.values(presence).filter((p) => p.status === 'away'),
    [presence]
  );

  const busyUsers = useMemo(
    () => Object.values(presence).filter((p) => p.status === 'busy'),
    [presence]
  );

  const offlineUsers = useMemo(
    () => Object.values(presence).filter((p) => p.status === 'offline'),
    [presence]
  );

  const getUserStatus = useCallback(
    (userId: string) => presence[userId],
    [presence]
  );

  const isOnline = useCallback(
    (userId: string) => presence[userId]?.status === 'online',
    [presence]
  );

  const setMyStatus = useCallback(
    (status: PresencePayload['status'], customStatus?: string) => {
      wsManager.send(connectionId, {
        type: 'presence',
        payload: { status, customStatus },
      });
    },
    [connectionId]
  );

  return {
    presence,
    onlineUsers,
    awayUsers,
    busyUsers,
    offlineUsers,
    getUserStatus,
    isOnline,
    setMyStatus,
    updatePresence,
    removePresence,
  };
}

/**
 * Hook for chat
 */
export function useChat(connectionId: string, roomId: string) {
  const messages = useWebSocketStore(
    (state) => state.chatRooms[roomId] || []
  );
  
  const { addChatMessage, clearChatRoom } = useWebSocketStore.getState();

  // Subscribe to room channel
  useEffect(() => {
    const unsubscribe = wsManager.subscribe(
      connectionId,
      `chat:${roomId}`,
      (message) => {
        if (message.type === 'chat') {
          addChatMessage(roomId, message.payload as ChatPayload);
        }
      }
    );

    return () => unsubscribe();
  }, [connectionId, roomId]);

  const sendMessage = useCallback(
    (content: string, contentType: ChatPayload['contentType'] = 'text') => {
      return wsManager.send(connectionId, {
        type: 'chat',
        channel: `chat:${roomId}`,
        payload: {
          roomId,
          content,
          contentType,
        },
      });
    },
    [connectionId, roomId]
  );

  const sendTyping = useCallback(() => {
    return wsManager.send(connectionId, {
      type: 'event',
      channel: `chat:${roomId}`,
      payload: { event: 'typing', roomId },
    });
  }, [connectionId, roomId]);

  const clearChat = useCallback(() => {
    clearChatRoom(roomId);
  }, [roomId]);

  return {
    messages,
    sendMessage,
    sendTyping,
    clearChat,
  };
}

/**
 * Hook for real-time entity updates
 */
export function useEntityUpdates<T = unknown>(
  connectionId: string,
  entity: string
) {
  const updates = useWebSocketStore(
    (state) => state.entityUpdates[entity] || []
  ) as DataUpdatePayload<T>[];
  
  const { addEntityUpdate, clearEntityUpdates } = useWebSocketStore.getState();

  // Subscribe to entity channel
  useEffect(() => {
    const unsubscribe = wsManager.subscribe(
      connectionId,
      `entity:${entity}`,
      (message) => {
        if (message.type === 'update') {
          addEntityUpdate(entity, message.payload as DataUpdatePayload);
        }
      }
    );

    return () => unsubscribe();
  }, [connectionId, entity]);

  const latestUpdate = useMemo(
    () => updates[updates.length - 1],
    [updates]
  );

  const getById = useCallback(
    (id: string | number) => updates.filter((u) => u.id === id),
    [updates]
  );

  const getByAction = useCallback(
    (action: DataUpdatePayload['action']) =>
      updates.filter((u) => u.action === action),
    [updates]
  );

  const clearUpdates = useCallback(() => {
    clearEntityUpdates(entity);
  }, [entity]);

  return {
    updates,
    latestUpdate,
    getById,
    getByAction,
    clearUpdates,
  };
}

/**
 * Hook to manage WebSocket global state
 */
export function useWebSocketGlobal() {
  const enabled = useWebSocketStore((state) => state.enabled);
  const connections = useWebSocketStore((state) => state.connections);
  const stats = useWebSocketStore((state) => state.connectionStats);

  const setEnabled = useCallback((value: boolean) => {
    wsManager.setEnabled(value);
  }, []);

  const toggle = useCallback(() => {
    wsManager.setEnabled(!enabled);
  }, [enabled]);

  const connectedCount = useMemo(
    () =>
      Object.values(connections).filter((s) => s === 'connected').length,
    [connections]
  );

  const totalConnections = useMemo(
    () => Object.keys(connections).length,
    [connections]
  );

  const getConnectionState = useCallback(
    (connectionId: string): ConnectionState =>
      connections[connectionId] || 'disconnected',
    [connections]
  );

  const reset = useCallback(() => {
    wsManager.disconnectAll();
    useWebSocketStore.getState().reset();
  }, []);

  return {
    enabled,
    setEnabled,
    toggle,
    connections,
    stats,
    connectedCount,
    totalConnections,
    getConnectionState,
    reset,
  };
}

/**
 * Hook to listen for specific message types
 */
export function useMessageListener<T = unknown>(
  connectionId: string,
  messageType: string,
  handler: (payload: T, message: WSMessage<T>) => void,
  deps: React.DependencyList = []
) {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    const unsubscribe = wsManager.subscribe(
      connectionId,
      '*', // Subscribe to all channels
      (message) => {
        if (message.type === messageType) {
          handlerRef.current(message.payload as T, message as WSMessage<T>);
        }
      }
    );

    return () => unsubscribe();
  }, [connectionId, messageType, ...deps]);
}

/**
 * Hook for connection health monitoring
 */
export function useConnectionHealth(connectionId: string) {
  const state = useWebSocketStore(
    (state) => state.connections[connectionId] || 'disconnected'
  );
  const stats = useWebSocketStore(
    (state) => state.connectionStats[connectionId]
  );

  const health = useMemo(() => {
    if (state !== 'connected') {
      return {
        status: 'unhealthy' as const,
        latency: null,
        uptime: 0,
        errors: stats?.errors || 0,
      };
    }

    const uptime = stats?.connectedAt
      ? Date.now() - stats.connectedAt
      : 0;

    let status: 'healthy' | 'degraded' | 'unhealthy' = 'healthy';
    if (stats?.latency && stats.latency > 1000) {
      status = 'degraded';
    }
    if (stats?.errors && stats.errors > 5) {
      status = 'unhealthy';
    }

    return {
      status,
      latency: stats?.latency || null,
      uptime,
      errors: stats?.errors || 0,
    };
  }, [state, stats]);

  return {
    state,
    stats,
    ...health,
  };
}
