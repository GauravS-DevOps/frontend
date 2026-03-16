// src/websocket/config.ts
import { WSConnectionConfig, WSModuleConfig } from './types';
import { tokenManager } from '../api/tokenManager';

/**
 * Environment-based WebSocket URLs
 */
const WS_BASE_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8080';

/**
 * Connection Configurations
 */
export const WS_CONNECTIONS = {
  /**
   * Main application WebSocket connection
   */
  MAIN: {
    id: 'main',
    url: `${WS_BASE_URL}/ws`,
    autoReconnect: true,
    maxReconnectAttempts: 10,
    reconnectDelay: 1000,
    maxReconnectDelay: 30000,
    heartbeatInterval: 30000,
    connectionTimeout: 10000,
    debug: import.meta.env.DEV,
    messageQueueSize: 100,
    autoConnect: true,
    getAuthToken: () => tokenManager.getAccessToken(),
  } as WSConnectionConfig,

  /**
   * Notifications WebSocket connection
   */
  NOTIFICATIONS: {
    id: 'notifications',
    url: `${WS_BASE_URL}/notifications`,
    autoReconnect: true,
    maxReconnectAttempts: 5,
    reconnectDelay: 2000,
    heartbeatInterval: 60000,
    debug: import.meta.env.DEV,
    autoConnect: true,
    getAuthToken: () => tokenManager.getAccessToken(),
  } as WSConnectionConfig,

  /**
   * Chat WebSocket connection
   */
  CHAT: {
    id: 'chat',
    url: `${WS_BASE_URL}/chat`,
    autoReconnect: true,
    maxReconnectAttempts: 10,
    reconnectDelay: 500,
    heartbeatInterval: 20000,
    debug: import.meta.env.DEV,
    autoConnect: false, // Connect only when needed
    getAuthToken: () => tokenManager.getAccessToken(),
  } as WSConnectionConfig,

  /**
   * Real-time data updates connection
   */
  REALTIME: {
    id: 'realtime',
    url: `${WS_BASE_URL}/realtime`,
    autoReconnect: true,
    maxReconnectAttempts: 15,
    reconnectDelay: 1000,
    heartbeatInterval: 15000,
    debug: import.meta.env.DEV,
    autoConnect: true,
    getAuthToken: () => tokenManager.getAccessToken(),
  } as WSConnectionConfig,
} as const;

/**
 * Module Configurations
 */
export const WS_MODULES: Record<string, WSModuleConfig> = {
  /**
   * Notification module
   */
  NOTIFICATIONS: {
    name: 'notifications',
    connectionId: 'notifications',
    channels: ['notifications', 'alerts', 'system'],
    enabled: true,
  },

  /**
   * Dashboard real-time updates
   */
  DASHBOARD: {
    name: 'dashboard',
    connectionId: 'realtime',
    channels: ['dashboard:stats', 'dashboard:activity'],
    enabled: true,
  },

  /**
   * Transformers real-time updates
   */
  TRANSFORMERS: {
    name: 'transformers',
    connectionId: 'realtime',
    channels: ['transformers:status', 'transformers:alerts'],
    enabled: true,
  },

  /**
   * Tasks real-time updates
   */
  TASKS: {
    name: 'tasks',
    connectionId: 'realtime',
    channels: ['tasks:updates', 'tasks:assignments'],
    enabled: true,
  },

  /**
   * User presence tracking
   */
  PRESENCE: {
    name: 'presence',
    connectionId: 'main',
    channels: ['presence'],
    enabled: true,
  },

  /**
   * Chat module
   */
  CHAT: {
    name: 'chat',
    connectionId: 'chat',
    channels: [], // Dynamic based on rooms
    enabled: true,
  },
} as const;

/**
 * Channel Definitions
 */
export const WS_CHANNELS = {
  // Notification channels
  NOTIFICATIONS: 'notifications',
  ALERTS: 'alerts',
  SYSTEM: 'system',

  // Dashboard channels
  DASHBOARD_STATS: 'dashboard:stats',
  DASHBOARD_ACTIVITY: 'dashboard:activity',

  // Entity channels
  TRANSFORMERS_STATUS: 'transformers:status',
  TRANSFORMERS_ALERTS: 'transformers:alerts',
  TASKS_UPDATES: 'tasks:updates',
  TASKS_ASSIGNMENTS: 'tasks:assignments',
  STAFF_UPDATES: 'staff:updates',
  PURCHASE_REQUESTS: 'purchase:requests',
  APPROVALS: 'approvals:updates',

  // Presence
  PRESENCE: 'presence',

  // Chat (dynamic)
  getChatRoom: (roomId: string) => `chat:${roomId}`,
} as const;
