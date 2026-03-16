// src/websocket/index.ts

// Types
export type {
  ConnectionState,
  MessageType,
  WSMessage,
  NotificationPayload,
  NotificationAction,
  ChatPayload,
  ChatReaction,
  PresencePayload,
  DataUpdatePayload,
  WSConnectionConfig,
  WSEventHandlers,
  ChannelSubscription,
  ChannelOptions,
  ConnectionStats,
  WSStoreState,
  UseWebSocketOptions,
  WSModuleConfig,
} from './types';

// Store
export {
  useWebSocketStore,
  selectConnectionState,
  selectConnectionStats,
  selectMessages,
  selectNotifications,
  selectUnreadCount,
  selectUnreadNotifications,
  selectPresence,
  selectAllPresence,
  selectOnlineUsers,
  selectChatMessages,
  selectEntityUpdates,
  selectIsEnabled,
  selectIsConnected,
} from './store';

// Manager
export { WebSocketManager, wsManager } from './manager';

// Hooks
export {
  useWebSocket,
  useChannel,
  useNotifications,
  usePresence,
  useChat,
  useEntityUpdates,
  useWebSocketGlobal,
  useMessageListener,
  useConnectionHealth,
} from './hooks';

// Provider & Components
export {
  WebSocketProvider,
  useWebSocketContext,
  ConnectionStatus,
  ConnectionIndicator,
  WebSocketToggle,
} from './provider';

// Configuration
export { WS_CONNECTIONS, WS_MODULES, WS_CHANNELS } from './config';
