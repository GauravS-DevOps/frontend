import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Error types for categorization
export type ErrorType = 'component' | 'api' | 'network' | 'unknown';

export interface ErrorDetails {
  type: ErrorType;
  message: string;
  stack?: string;
  componentStack?: string;
  timestamp: Date;
  retryCount?: number;
}

// Props for custom error UI
export interface ErrorFallbackProps {
  error: Error;
  errorDetails: ErrorDetails;
  resetErrorBoundary: () => void;
  retry?: () => void;
}

// Default error fallback component
export const DefaultErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  errorDetails,
  resetErrorBoundary,
}) => {
  const isDev = import.meta.env.DEV;

  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] p-6 bg-destructive/5 border border-destructive/20 rounded-lg">
      <div className="flex items-center gap-2 text-destructive mb-4">
        <AlertTriangle className="h-6 w-6" />
        <h3 className="text-lg font-semibold">Something went wrong</h3>
      </div>
      
      <p className="text-muted-foreground text-center mb-4 max-w-md">
        {errorDetails.type === 'api' 
          ? 'Failed to load data. Please try again.'
          : errorDetails.type === 'network'
          ? 'Network error. Please check your connection.'
          : 'An unexpected error occurred in this component.'}
      </p>

      {isDev && (
        <details className="mb-4 w-full max-w-lg">
          <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
            <Bug className="h-4 w-4 inline mr-1" />
            Error Details (Dev Mode)
          </summary>
          <div className="mt-2 p-3 bg-muted rounded text-xs font-mono overflow-auto max-h-40">
            <p className="text-destructive font-semibold">{error.message}</p>
            {errorDetails.stack && (
              <pre className="mt-2 text-muted-foreground whitespace-pre-wrap">
                {errorDetails.stack}
              </pre>
            )}
          </div>
        </details>
      )}

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={resetErrorBoundary}
          className="gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => window.location.href = '/'}
          className="gap-2"
        >
          <Home className="h-4 w-4" />
          Go Home
        </Button>
      </div>
    </div>
  );
};

// Compact error fallback for smaller components
export const CompactErrorFallback: React.FC<ErrorFallbackProps> = ({
  resetErrorBoundary,
}) => {
  return (
    <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded text-sm">
      <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0" />
      <span className="text-muted-foreground">Error loading component</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={resetErrorBoundary}
        className="h-6 px-2 ml-auto"
      >
        <RefreshCw className="h-3 w-3" />
      </Button>
    </div>
  );
};

// Inline error fallback
export const InlineErrorFallback: React.FC<ErrorFallbackProps> = ({
  resetErrorBoundary,
}) => {
  return (
    <span className="inline-flex items-center gap-1 text-destructive text-sm">
      <AlertTriangle className="h-3 w-3" />
      Error
      <button
        onClick={resetErrorBoundary}
        className="underline hover:no-underline ml-1"
      >
        Retry
      </button>
    </span>
  );
};

// Page-level error fallback
export const PageErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  errorDetails,
  resetErrorBoundary,
}) => {
  const isDev = import.meta.env.DEV;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
        <AlertTriangle className="h-8 w-8 text-destructive" />
      </div>
      
      <h1 className="text-2xl font-bold text-foreground mb-2">
        Page Error
      </h1>
      
      <p className="text-muted-foreground text-center mb-6 max-w-md">
        We encountered an error while loading this page. 
        This might be a temporary issue.
      </p>

      {isDev && (
        <div className="mb-6 w-full max-w-2xl p-4 bg-muted rounded-lg">
          <p className="text-sm font-semibold text-destructive mb-2">
            {error.message}
          </p>
          <p className="text-xs text-muted-foreground">
            Type: {errorDetails.type} | Time: {errorDetails.timestamp.toISOString()}
          </p>
          {errorDetails.componentStack && (
            <pre className="mt-2 text-xs text-muted-foreground overflow-auto max-h-32">
              {errorDetails.componentStack}
            </pre>
          )}
        </div>
      )}

      <div className="flex gap-3">
        <Button onClick={resetErrorBoundary} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Reload Page
        </Button>
        <Button
          variant="outline"
          onClick={() => window.location.href = '/'}
          className="gap-2"
        >
          <Home className="h-4 w-4" />
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
};

// Error Boundary Props
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: React.ComponentType<ErrorFallbackProps>;
  fallbackRender?: (props: ErrorFallbackProps) => ReactNode;
  onError?: (error: Error, errorDetails: ErrorDetails) => void;
  onReset?: () => void;
  resetKeys?: any[];
  level?: 'page' | 'component' | 'inline';
  maxRetries?: number;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorDetails: ErrorDetails | null;
  retryCount: number;
}

// Helper to detect error type
function detectErrorType(error: Error): ErrorType {
  const message = error.message.toLowerCase();
  const name = error.name.toLowerCase();

  if (
    name.includes('axios') ||
    message.includes('api') ||
    message.includes('fetch') ||
    message.includes('request') ||
    message.includes('response') ||
    message.includes('status code')
  ) {
    return 'api';
  }

  if (
    message.includes('network') ||
    message.includes('timeout') ||
    message.includes('connection') ||
    name === 'networkerror'
  ) {
    return 'network';
  }

  return 'component';
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorDetails: null,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    const errorDetails: ErrorDetails = {
      type: detectErrorType(error),
      message: error.message,
      stack: error.stack,
      timestamp: new Date(),
    };

    return {
      hasError: true,
      error,
      errorDetails,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const errorDetails: ErrorDetails = {
      type: detectErrorType(error),
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack || undefined,
      timestamp: new Date(),
      retryCount: this.state.retryCount,
    };

    this.setState({ errorDetails });

    // Call onError callback
    this.props.onError?.(error, errorDetails);

    // Log to console in development
    if (import.meta.env.DEV) {
      console.group('ErrorBoundary caught an error');
      console.error('Error:', error);
      console.error('Component Stack:', errorInfo.componentStack);
      console.groupEnd();
    }
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    // Reset error boundary if resetKeys change
    if (this.state.hasError && this.props.resetKeys) {
      const hasKeyChanged = this.props.resetKeys.some(
        (key, index) => key !== prevProps.resetKeys?.[index]
      );

      if (hasKeyChanged) {
        this.resetErrorBoundary();
      }
    }
  }

  resetErrorBoundary = () => {
    const { maxRetries = 3 } = this.props;
    const newRetryCount = this.state.retryCount + 1;

    if (newRetryCount <= maxRetries) {
      this.props.onReset?.();
      this.setState({
        hasError: false,
        error: null,
        errorDetails: null,
        retryCount: newRetryCount,
      });
    }
  };

  render() {
    const { hasError, error, errorDetails } = this.state;
    const {
      children,
      fallback: FallbackComponent,
      fallbackRender,
      level = 'component',
    } = this.props;

    if (hasError && error && errorDetails) {
      const fallbackProps: ErrorFallbackProps = {
        error,
        errorDetails,
        resetErrorBoundary: this.resetErrorBoundary,
      };

      // Use custom fallbackRender if provided
      if (fallbackRender) {
        return fallbackRender(fallbackProps);
      }

      // Use custom Fallback component if provided
      if (FallbackComponent) {
        return <FallbackComponent {...fallbackProps} />;
      }

      // Use level-specific default fallback
      switch (level) {
        case 'page':
          return <PageErrorFallback {...fallbackProps} />;
        case 'inline':
          return <InlineErrorFallback {...fallbackProps} />;
        default:
          return <DefaultErrorFallback {...fallbackProps} />;
      }
    }

    return children;
  }
}

export default ErrorBoundary;

// Functional wrapper for easier use
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<ErrorBoundaryProps, 'children'>
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name || 'Component'})`;

  return WrappedComponent;
}
