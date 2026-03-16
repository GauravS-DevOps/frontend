// src/websocket/manager.ts
import {
  WSConnectionConfig,
  WSEventHandlers,
  WSMessage,
  ConnectionState,
  ChannelSubscription,
} from './types';
import { useWebSocketStore } from './store';

/**
 * Default WebSocket configuration
 */
const DEFAULT_CONFIG: Partial<WSConnectionConfig> = {
  autoReconnect: true,
  maxReconnectAttempts: 10,
  reconnectDelay: 1000,
  maxReconnectDelay: 30000,
  heartbeatInterval: 30000,
  connectionTimeout: 10000,
  debug: false,
  messageQueueSize: 100,
  autoConnect: false,
};

/**
 * WebSocket Manager Class
 * Handles WebSocket connections with automatic reconnection,
 * heartbeat, message queuing, and channel subscriptions.
 */
export class WebSocketManager {
  private static instance: WebSocketManager;
  private connections: Map<string, WebSocket> = new Map();
  private configs: Map<string, WSConnectionConfig> = new Map();
  private handlers: Map<string, WSEventHandlers> = new Map();
  private reconnectAttempts: Map<string, number> = new Map();
  private reconnectTimeouts: Map<string, NodeJS.Timeout> = new Map();
  private heartbeatIntervals: Map<string, NodeJS.Timeout> = new Map();
  private messageQueues: Map<string, WSMessage[]> = new Map();
  private channelSubscriptions: Map<string, ChannelSubscription> = new Map();
  private connectionTimeouts: Map<string, NodeJS.Timeout> = new Map();

  private constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): WebSocketManager {
    if (!WebSocketManager.instance) {
      WebSocketManager.instance = new WebSocketManager();
    }
    return WebSocketManager.instance;
  }

  /**
   * Register a new connection configuration
   */
  registerConnection(config: WSConnectionConfig, handlers?: WSEventHandlers): void {
    const fullConfig = { ...DEFAULT_CONFIG, ...config };
    this.configs.set(config.id, fullConfig as WSConnectionConfig);
    
    if (handlers) {
      this.handlers.set(config.id, handlers);
    }

    this.messageQueues.set(config.id, []);
    this.reconnectAttempts.set(config.id, 0);

    if (fullConfig.autoConnect) {
      this.connect(config.id);
    }

    this.log(config.id, 'Connection registered');
  }

  /**
   * Connect to WebSocket server
   */
  connect(connectionId: string): void {
    const config = this.configs.get(connectionId);
    if (!config) {
      console.error(`[WS:${connectionId}] No configuration found`);
      return;
    }

    // Check if globally enabled
    const enabled = useWebSocketStore.getState().enabled;
    if (!enabled) {
      this.log(connectionId, 'WebSocket is globally disabled');
      return;
    }

    // Close existing connection if any
    this.disconnect(connectionId, false);

    this.updateState(connectionId, 'connecting');

    try {
      // Build URL with auth token if needed
      let url = config.url;
      const token = config.getAuthToken?.();
      if (token) {
        const separator = url.includes('?') ? '&' : '?';
        url = `${url}${separator}token=${encodeURIComponent(token)}`;
      }

      // Add custom headers as query params (WebSocket doesn't support headers)
      if (config.headers) {
        Object.entries(config.headers).forEach(([key, value]) => {
          const separator = url.includes('?') ? '&' : '?';
          url = `${url}${separator}${key}=${encodeURIComponent(value)}`;
        });
      }

      const ws = new WebSocket(url, config.protocols);
      this.connections.set(connectionId, ws);

      // Set connection timeout
      if (config.connectionTimeout && config.connectionTimeout > 0) {
        const timeout = setTimeout(() => {
          if (ws.readyState !== WebSocket.OPEN) {
            this.log(connectionId, 'Connection timeout');
            ws.close();
            this.handleReconnect(connectionId);
          }
        }, config.connectionTimeout);
        this.connectionTimeouts.set(connectionId, timeout);
      }

      // Setup event handlers
      ws.onopen = (event) => this.handleOpen(connectionId, event);
      ws.onclose = (event) => this.handleClose(connectionId, event);
      ws.onerror = (event) => this.handleError(connectionId, event);
      ws.onmessage = (event) => this.handleMessage(connectionId, event);

    } catch (error) {
      this.log(connectionId, 'Connection error', error);
      this.updateState(connectionId, 'error');
      this.handleReconnect(connectionId);
    }
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect(connectionId: string, clearConfig: boolean = true): void {
    const ws = this.connections.get(connectionId);
    if (ws) {
      ws.close(1000, 'Manual disconnect');
      this.connections.delete(connectionId);
    }

    // Clear timeouts and intervals
    this.clearConnectionTimeout(connectionId);
    this.clearReconnectTimeout(connectionId);
    this.clearHeartbeat(connectionId);

    if (clearConfig) {
      this.configs.delete(connectionId);
      this.handlers.delete(connectionId);
      this.messageQueues.delete(connectionId);
      this.reconnectAttempts.delete(connectionId);
    }

    this.updateState(connectionId, 'disconnected');
    this.log(connectionId, 'Disconnected');
  }

  /**
   * Disconnect all connections
   */
  disconnectAll(): void {
    const connectionIds = Array.from(this.connections.keys());
    connectionIds.forEach((id) => this.disconnect(id, true));
  }

  /**
   * Send a message
   */
  send<T = unknown>(connectionId: string, message: WSMessage<T>): boolean {
    const ws = this.connections.get(connectionId);
    const config = this.configs.get(connectionId);

    // Add message metadata
    const fullMessage: WSMessage<T> = {
      ...message,
      id: message.id || this.generateId(),
      timestamp: message.timestamp || Date.now(),
    };

    if (ws && ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify(fullMessage));
        useWebSocketStore.getState().updateConnectionStats(connectionId, {
          messagesSent: (useWebSocketStore.getState().connectionStats[connectionId]?.messagesSent || 0) + 1,
        });
        return true;
      } catch (error) {
        this.log(connectionId, 'Send error', error);
        this.queueMessage(connectionId, fullMessage);
        return false;
      }
    } else {
      // Queue message for later
      this.queueMessage(connectionId, fullMessage);
      this.log(connectionId, 'Message queued (not connected)');
      return false;
    }
  }

  /**
   * Subscribe to a channel
   */
  subscribe(
    connectionId: string,
    channel: string,
    handler: (message: WSMessage) => void
  ): () => void {
    const key = `${connectionId}:${channel}`;
    
    let subscription = this.channelSubscriptions.get(key);
    if (!subscription) {
      subscription = {
        channel,
        connectionId,
        handlers: new Set(),
        options: { autoResubscribe: true },
      };
      this.channelSubscriptions.set(key, subscription);

      // Send subscribe message
      this.send(connectionId, {
        type: 'subscribe',
        channel,
        payload: { channel },
      });
    }

    subscription.handlers.add(handler);

    // Return unsubscribe function
    return () => this.unsubscribe(connectionId, channel, handler);
  }

  /**
   * Unsubscribe from a channel
   */
  unsubscribe(
    connectionId: string,
    channel: string,
    handler?: (message: WSMessage) => void
  ): void {
    const key = `${connectionId}:${channel}`;
    const subscription = this.channelSubscriptions.get(key);

    if (!subscription) return;

    if (handler) {
      subscription.handlers.delete(handler);
    } else {
      subscription.handlers.clear();
    }

    // If no more handlers, remove subscription
    if (subscription.handlers.size === 0) {
      this.channelSubscriptions.delete(key);
      this.send(connectionId, {
        type: 'unsubscribe',
        channel,
        payload: { channel },
      });
    }
  }

  /**
   * Get connection state
   */
  getState(connectionId: string): ConnectionState {
    return useWebSocketStore.getState().connections[connectionId] || 'disconnected';
  }

  /**
   * Check if connection is open
   */
  isConnected(connectionId: string): boolean {
    return this.getState(connectionId) === 'connected';
  }

  /**
   * Enable/disable WebSocket globally
   */
  setEnabled(enabled: boolean): void {
    useWebSocketStore.getState().setEnabled(enabled);
    
    if (enabled) {
      // Reconnect all registered connections
      this.configs.forEach((_, id) => {
        if (!this.isConnected(id)) {
          this.connect(id);
        }
      });
    } else {
      // Disconnect all
      this.connections.forEach((_, id) => {
        this.disconnect(id, false);
      });
    }
  }

  // ============================================================================
  // Private Methods
  // ============================================================================

  private handleOpen(connectionId: string, event: Event): void {
    this.clearConnectionTimeout(connectionId);
    this.reconnectAttempts.set(connectionId, 0);
    this.updateState(connectionId, 'connected');

    // Start heartbeat
    this.startHeartbeat(connectionId);

    // Flush queued messages
    this.flushMessageQueue(connectionId);

    // Resubscribe to channels
    this.resubscribeChannels(connectionId);

    // Call handler
    const handlers = this.handlers.get(connectionId);
    handlers?.onOpen?.(event, connectionId);

    this.log(connectionId, 'Connected');
  }

  private handleClose(connectionId: string, event: CloseEvent): void {
    this.clearConnectionTimeout(connectionId);
    this.clearHeartbeat(connectionId);
    this.connections.delete(connectionId);

    const handlers = this.handlers.get(connectionId);
    handlers?.onClose?.(event, connectionId);

    // Only attempt reconnect if not a clean close
    if (event.code !== 1000) {
      this.handleReconnect(connectionId);
    } else {
      this.updateState(connectionId, 'disconnected');
    }

    this.log(connectionId, `Closed (code: ${event.code}, reason: ${event.reason})`);
  }

  private handleError(connectionId: string, event: Event): void {
    useWebSocketStore.getState().updateConnectionStats(connectionId, {
      errors: (useWebSocketStore.getState().connectionStats[connectionId]?.errors || 0) + 1,
    });

    const handlers = this.handlers.get(connectionId);
    handlers?.onError?.(event, connectionId);

    this.log(connectionId, 'Error', event);
  }

  private handleMessage(connectionId: string, event: MessageEvent): void {
    try {
      const message: WSMessage = JSON.parse(event.data);

      // Update stats
      useWebSocketStore.getState().updateConnectionStats(connectionId, {
        messagesReceived:
          (useWebSocketStore.getState().connectionStats[connectionId]?.messagesReceived || 0) + 1,
        lastMessageAt: Date.now(),
      });

      // Handle pong (heartbeat response)
      if (message.type === 'pong') {
        const latency = Date.now() - (message.payload as any)?.timestamp;
        useWebSocketStore.getState().updateConnectionStats(connectionId, { latency });
        return;
      }

      // Store message in appropriate store section
      this.processMessage(connectionId, message);

      // Call channel handlers
      if (message.channel) {
        const key = `${connectionId}:${message.channel}`;
        const subscription = this.channelSubscriptions.get(key);
        subscription?.handlers.forEach((handler) => handler(message));
      }

      // Call global handler
      const handlers = this.handlers.get(connectionId);
      handlers?.onMessage?.(message, connectionId);

    } catch {
      this.log(connectionId, 'Failed to parse message', event.data);
    }
  }

  private processMessage(connectionId: string, message: WSMessage): void {
    const store = useWebSocketStore.getState();

    // Store message by channel
    if (message.channel) {
      store.addMessage(message.channel, message);
    }

    // Process based on message type
    switch (message.type) {
      case 'notification':
        store.addNotification(message.payload as any);
        break;

      case 'presence':
        const presence = message.payload as any;
        store.updatePresence(presence.userId, presence);
        break;

      case 'chat':
        const chat = message.payload as any;
        store.addChatMessage(chat.roomId, chat);
        break;

      case 'update':
        const update = message.payload as any;
        store.addEntityUpdate(update.entity, update);
        break;
    }
  }

  private handleReconnect(connectionId: string): void {
    const config = this.configs.get(connectionId);
    if (!config?.autoReconnect) {
      this.updateState(connectionId, 'disconnected');
      return;
    }

    // Check if globally enabled
    if (!useWebSocketStore.getState().enabled) {
      this.updateState(connectionId, 'disconnected');
      return;
    }

    const attempts = this.reconnectAttempts.get(connectionId) || 0;
    const maxAttempts = config.maxReconnectAttempts || 10;

    if (attempts >= maxAttempts) {
      this.log(connectionId, 'Max reconnection attempts reached');
      this.updateState(connectionId, 'error');
      const handlers = this.handlers.get(connectionId);
      handlers?.onReconnectFailed?.(connectionId);
      return;
    }

    this.updateState(connectionId, 'reconnecting');

    // Calculate delay with exponential backoff
    const baseDelay = config.reconnectDelay || 1000;
    const maxDelay = config.maxReconnectDelay || 30000;
    const delay = Math.min(baseDelay * Math.pow(2, attempts), maxDelay);

    this.log(connectionId, `Reconnecting in ${delay}ms (attempt ${attempts + 1}/${maxAttempts})`);

    const timeout = setTimeout(() => {
      this.reconnectAttempts.set(connectionId, attempts + 1);
      this.connect(connectionId);

      const handlers = this.handlers.get(connectionId);
      handlers?.onReconnect?.(attempts + 1, connectionId);
    }, delay);

    this.reconnectTimeouts.set(connectionId, timeout);
  }

  private startHeartbeat(connectionId: string): void {
    const config = this.configs.get(connectionId);
    if (!config?.heartbeatInterval || config.heartbeatInterval <= 0) return;

    this.clearHeartbeat(connectionId);

    const interval = setInterval(() => {
      if (this.isConnected(connectionId)) {
        this.send(connectionId, {
          type: 'ping',
          payload: { timestamp: Date.now() },
        });
      }
    }, config.heartbeatInterval);

    this.heartbeatIntervals.set(connectionId, interval);
  }

  private clearHeartbeat(connectionId: string): void {
    const interval = this.heartbeatIntervals.get(connectionId);
    if (interval) {
      clearInterval(interval);
      this.heartbeatIntervals.delete(connectionId);
    }
  }

  private clearReconnectTimeout(connectionId: string): void {
    const timeout = this.reconnectTimeouts.get(connectionId);
    if (timeout) {
      clearTimeout(timeout);
      this.reconnectTimeouts.delete(connectionId);
    }
  }

  private clearConnectionTimeout(connectionId: string): void {
    const timeout = this.connectionTimeouts.get(connectionId);
    if (timeout) {
      clearTimeout(timeout);
      this.connectionTimeouts.delete(connectionId);
    }
  }

  private queueMessage(connectionId: string, message: WSMessage): void {
    const config = this.configs.get(connectionId);
    const queue = this.messageQueues.get(connectionId) || [];
    const maxSize = config?.messageQueueSize || 100;

    if (queue.length >= maxSize) {
      queue.shift(); // Remove oldest
    }
    queue.push(message);
    this.messageQueues.set(connectionId, queue);
  }

  private flushMessageQueue(connectionId: string): void {
    const queue = this.messageQueues.get(connectionId) || [];
    this.messageQueues.set(connectionId, []);

    queue.forEach((message) => {
      this.send(connectionId, message);
    });

    if (queue.length > 0) {
      this.log(connectionId, `Flushed ${queue.length} queued messages`);
    }
  }

  private resubscribeChannels(connectionId: string): void {
    this.channelSubscriptions.forEach((subscription) => {
      if (
        subscription.connectionId === connectionId &&
        subscription.options?.autoResubscribe
      ) {
        this.send(connectionId, {
          type: 'subscribe',
          channel: subscription.channel,
          payload: { channel: subscription.channel },
        });
      }
    });
  }

  private updateState(connectionId: string, state: ConnectionState): void {
    useWebSocketStore.getState().setConnectionState(connectionId, state);
  }

  private log(connectionId: string, message: string, data?: any): void {
    const config = this.configs.get(connectionId);
    if (config?.debug) {
      console.log(`[WS:${connectionId}] ${message}`, data || '');
    }
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// Export singleton instance
export const wsManager = WebSocketManager.getInstance();
