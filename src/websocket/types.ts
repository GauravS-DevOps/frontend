// src/websocket/types.ts

/**
 * WebSocket Connection States
 */
export type ConnectionState = 'connecting' | 'connected' | 'disconnected' | 'reconnecting' | 'error';

/**
 * WebSocket Message Types
 */
export type MessageType =
  | 'notification'
  | 'chat'
  | 'update'
  | 'alert'
  | 'sync'
  | 'presence'
  | 'event'
  | 'error'
  | 'ping'
  | 'pong'
  | 'subscribe'
  | 'unsubscribe'
  | 'ack'
  | string;

/**
 * Base WebSocket Message Structure
 */
export interface WSMessage<T = unknown> {
  id?: string;
  type: MessageType;
  channel?: string;
  payload: T;
  timestamp?: number;
  metadata?: Record<string, unknown>;
}

/**
 * Notification Message Payload
 */
export interface NotificationPayload {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category?: string;
  link?: string;
  read?: boolean;
  createdAt: string;
  expiresAt?: string;
  actions?: NotificationAction[];
  data?: Record<string, unknown>;
}

export interface NotificationAction {
  id: string;
  label: string;
  action: string;
  style?: 'primary' | 'secondary' | 'danger';
}

/**
 * Chat Message Payload
 */
export interface ChatPayload {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  contentType: 'text' | 'image' | 'file' | 'system';
  replyTo?: string;
  createdAt: string;
  editedAt?: string;
  reactions?: ChatReaction[];
}

export interface ChatReaction {
  emoji: string;
  users: string[];
}

/**
 * Presence Payload
 */
export interface PresencePayload {
  userId: string;
  status: 'online' | 'away' | 'busy' | 'offline';
  lastSeen?: string;
  customStatus?: string;
}

/**
 * Real-time Data Update Payload
 */
export interface DataUpdatePayload<T = unknown> {
  entity: string;
  action: 'create' | 'update' | 'delete';
  id: string | number;
  data?: T;
  previousData?: T;
  updatedBy?: string;
  updatedAt: string;
}

/**
 * WebSocket Connection Config
 */
export interface WSConnectionConfig {
  /** Unique identifier for the connection */
  id: string;
  /** WebSocket server URL */
  url: string;
  /** Enable auto-reconnect */
  autoReconnect?: boolean;
  /** Maximum reconnection attempts */
  maxReconnectAttempts?: number;
  /** Base reconnection delay in ms */
  reconnectDelay?: number;
  /** Maximum reconnection delay in ms */
  maxReconnectDelay?: number;
  /** Heartbeat interval in ms (0 to disable) */
  heartbeatInterval?: number;
  /** Connection timeout in ms */
  connectionTimeout?: number;
  /** Protocols for WebSocket */
  protocols?: string | string[];
  /** Auth token getter function */
  getAuthToken?: () => string | null;
  /** Headers to send on connect (via query params for WebSocket) */
  headers?: Record<string, string>;
  /** Enable debug logging */
  debug?: boolean;
  /** Message queue size for offline messages */
  messageQueueSize?: number;
  /** Auto-connect on creation */
  autoConnect?: boolean;
}

/**
 * WebSocket Event Handlers
 */
export interface WSEventHandlers {
  onOpen?: (event: Event, connectionId: string) => void;
  onClose?: (event: CloseEvent, connectionId: string) => void;
  onError?: (event: Event, connectionId: string) => void;
  onMessage?: (message: WSMessage, connectionId: string) => void;
  onReconnect?: (attempt: number, connectionId: string) => void;
  onReconnectFailed?: (connectionId: string) => void;
}

/**
 * Channel Subscription
 */
export interface ChannelSubscription {
  channel: string;
  connectionId: string;
  handlers: Set<(message: WSMessage) => void>;
  options?: ChannelOptions;
}

export interface ChannelOptions {
  /** Auto-resubscribe on reconnect */
  autoResubscribe?: boolean;
  /** Message history to fetch on subscribe */
  fetchHistory?: boolean;
  /** Number of historical messages to fetch */
  historyCount?: number;
}

/**
 * Connection Statistics
 */
export interface ConnectionStats {
  connectionId: string;
  state: ConnectionState;
  connectedAt?: number;
  disconnectedAt?: number;
  reconnectAttempts: number;
  messagesSent: number;
  messagesReceived: number;
  lastMessageAt?: number;
  latency?: number;
  errors: number;
}

/**
 * WebSocket Store State (Zustand)
 */
export interface WSStoreState {
  // Connection states
  connections: Record<string, ConnectionState>;
  connectionStats: Record<string, ConnectionStats>;
  
  // Message storage by channel
  messages: Record<string, WSMessage[]>;
  
  // Notifications module
  notifications: NotificationPayload[];
  unreadCount: number;
  
  // Presence module
  presence: Record<string, PresencePayload>;
  
  // Chat module
  chatRooms: Record<string, ChatPayload[]>;
  
  // Real-time updates
  entityUpdates: Record<string, DataUpdatePayload[]>;
  
  // Global enabled state
  enabled: boolean;
  
  // Actions
  setConnectionState: (connectionId: string, state: ConnectionState) => void;
  updateConnectionStats: (connectionId: string, stats: Partial<ConnectionStats>) => void;
  
  addMessage: (channel: string, message: WSMessage) => void;
  clearMessages: (channel: string) => void;
  
  addNotification: (notification: NotificationPayload) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  
  updatePresence: (userId: string, presence: PresencePayload) => void;
  removePresence: (userId: string) => void;
  
  addChatMessage: (roomId: string, message: ChatPayload) => void;
  clearChatRoom: (roomId: string) => void;
  
  addEntityUpdate: (entity: string, update: DataUpdatePayload) => void;
  clearEntityUpdates: (entity: string) => void;
  
  setEnabled: (enabled: boolean) => void;
  reset: () => void;
}

/**
 * WebSocket Hook Options
 */
export interface UseWebSocketOptions {
  /** Connection ID to use */
  connectionId?: string;
  /** Channels to subscribe to */
  channels?: string[];
  /** Auto-subscribe on mount */
  autoSubscribe?: boolean;
  /** Message filter function */
  filter?: (message: WSMessage) => boolean;
  /** Transform incoming messages */
  transform?: (message: WSMessage) => WSMessage;
  /** Enable/disable this specific hook */
  enabled?: boolean;
}

/**
 * Module Configuration
 */
export interface WSModuleConfig {
  /** Module name */
  name: string;
  /** Connection ID to use */
  connectionId: string;
  /** Channels this module subscribes to */
  channels: string[];
  /** Enable the module */
  enabled?: boolean;
  /** Message handlers for this module */
  handlers?: Record<MessageType, (message: WSMessage) => void>;
}
