// src/websocket/provider.tsx
import React, { createContext, useContext, useEffect, useMemo, ReactNode } from 'react';
import { wsManager } from './manager';
import { useWebSocketStore } from './store';
import { WS_CONNECTIONS, WS_MODULES } from './config';
import { WSConnectionConfig, WSModuleConfig } from './types';

interface WebSocketProviderProps {
  children: ReactNode;
  /** Custom connections to use instead of defaults */
  connections?: WSConnectionConfig[];
  /** Modules to enable */
  modules?: WSModuleConfig[];
  /** Auto-connect on mount */
  autoConnect?: boolean;
  /** Enable WebSocket on mount */
  enabled?: boolean;
  /** Enable debug logging */
  debug?: boolean;
}

interface WebSocketContextValue {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  connect: (connectionId: string) => void;
  disconnect: (connectionId: string) => void;
  disconnectAll: () => void;
  isConnected: (connectionId: string) => boolean;
}

const WebSocketContext = createContext<WebSocketContextValue | null>(null);

/**
 * WebSocket Provider Component
 * Initializes and manages WebSocket connections
 */
export function WebSocketProvider({
  children,
  connections,
  modules,
  autoConnect = true,
  enabled: initialEnabled = true,
  debug = false,
}: WebSocketProviderProps) {
  const storeEnabled = useWebSocketStore((state) => state.enabled);
  const connectionStates = useWebSocketStore((state) => state.connections);

  // Initialize connections on mount
  useEffect(() => {
    // Set initial enabled state
    if (!initialEnabled) {
      useWebSocketStore.getState().setEnabled(false);
    }

    // Get connections to register
    const connectionsToRegister = connections || Object.values(WS_CONNECTIONS);
    const modulesToUse = modules || Object.values(WS_MODULES);

    // Register all connections
    connectionsToRegister.forEach((config) => {
      wsManager.registerConnection({
        ...config,
        debug: debug || config.debug,
        autoConnect: autoConnect && config.autoConnect !== false,
      });
    });

    // Log enabled modules
    if (debug) {
      console.log('[WebSocket] Enabled modules:', modulesToUse.filter((m) => m.enabled).map((m) => m.name));
    }

    // Cleanup on unmount
    return () => {
      wsManager.disconnectAll();
    };
  }, []);

  const contextValue = useMemo<WebSocketContextValue>(
    () => ({
      enabled: storeEnabled,
      setEnabled: (value: boolean) => wsManager.setEnabled(value),
      connect: (connectionId: string) => wsManager.connect(connectionId),
      disconnect: (connectionId: string) => wsManager.disconnect(connectionId, false),
      disconnectAll: () => wsManager.disconnectAll(),
      isConnected: (connectionId: string) => connectionStates[connectionId] === 'connected',
    }),
    [storeEnabled, connectionStates]
  );

  return (
    <WebSocketContext.Provider value={contextValue}>
      {children}
    </WebSocketContext.Provider>
  );
}

/**
 * Hook to access WebSocket context
 */
export function useWebSocketContext(): WebSocketContextValue {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocketContext must be used within a WebSocketProvider');
  }
  return context;
}

/**
 * Component to render based on connection state
 */
interface ConnectionStatusProps {
  connectionId: string;
  children?: ReactNode;
  renderConnected?: () => ReactNode;
  renderConnecting?: () => ReactNode;
  renderDisconnected?: () => ReactNode;
  renderError?: () => ReactNode;
}

export function ConnectionStatus({
  connectionId,
  children,
  renderConnected,
  renderConnecting,
  renderDisconnected,
  renderError,
}: ConnectionStatusProps) {
  const state = useWebSocketStore(
    (s) => s.connections[connectionId] || 'disconnected'
  );

  switch (state) {
    case 'connected':
      return <>{renderConnected?.() ?? children}</>;
    case 'connecting':
    case 'reconnecting':
      return <>{renderConnecting?.() ?? null}</>;
    case 'error':
      return <>{renderError?.() ?? null}</>;
    default:
      return <>{renderDisconnected?.() ?? null}</>;
  }
}

/**
 * Component to show connection indicator
 */
interface ConnectionIndicatorProps {
  connectionId: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ConnectionIndicator({
  connectionId,
  showLabel = false,
  size = 'md',
  className = '',
}: ConnectionIndicatorProps) {
  const state = useWebSocketStore(
    (s) => s.connections[connectionId] || 'disconnected'
  );

  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const stateColors = {
    connected: 'bg-green-500',
    connecting: 'bg-yellow-500 animate-pulse',
    reconnecting: 'bg-yellow-500 animate-pulse',
    disconnected: 'bg-gray-400',
    error: 'bg-red-500',
  };

  const stateLabels = {
    connected: 'Connected',
    connecting: 'Connecting...',
    reconnecting: 'Reconnecting...',
    disconnected: 'Disconnected',
    error: 'Error',
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        className={`rounded-full ${sizeClasses[size]} ${stateColors[state]}`}
        title={stateLabels[state]}
      />
      {showLabel && (
        <span className="text-sm text-muted-foreground">{stateLabels[state]}</span>
      )}
    </div>
  );
}

/**
 * Component to control WebSocket globally
 */
interface WebSocketToggleProps {
  showStatus?: boolean;
  className?: string;
}

export function WebSocketToggle({ showStatus = true, className = '' }: WebSocketToggleProps) {
  const enabled = useWebSocketStore((state) => state.enabled);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {showStatus && (
        <span className="text-sm text-muted-foreground">
          WebSocket: {enabled ? 'Enabled' : 'Disabled'}
        </span>
      )}
      <button
        onClick={() => wsManager.setEnabled(!enabled)}
        className={`
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          ${enabled ? 'bg-primary' : 'bg-muted'}
        `}
      >
        <span
          className={`
            inline-block h-4 w-4 transform rounded-full bg-white transition-transform
            ${enabled ? 'translate-x-6' : 'translate-x-1'}
          `}
        />
      </button>
    </div>
  );
}
