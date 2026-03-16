import React, { Component, ErrorInfo, ReactNode, Suspense } from 'react';

// ===== ERROR BOUNDARY TYPES =====

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

interface ErrorFallbackProps {
  error: Error | null;
  errorInfo: ErrorInfo | null;
  resetError: () => void;
  componentName?: string;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode | ((props: ErrorFallbackProps) => ReactNode);
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  componentName?: string;
}

// ===== DEFAULT ERROR FALLBACK =====

const DefaultErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  resetError,
  componentName,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-destructive/10 border border-destructive/20 rounded-lg">
      <div className="text-destructive mb-2">
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-destructive mb-1">
        {componentName ? `Error in ${componentName}` : 'Something went wrong'}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 text-center max-w-md">
        {error?.message || 'An unexpected error occurred'}
      </p>
      <button
        onClick={resetError}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
};

// ===== COMPACT ERROR FALLBACK =====

const CompactErrorFallback: React.FC<ErrorFallbackProps> = ({
  resetError,
  componentName,
}) => {
  return (
    <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
      <svg
        className="w-5 h-5 text-destructive flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span className="text-sm text-destructive flex-1">
        {componentName ? `${componentName} failed to load` : 'Component error'}
      </span>
      <button
        onClick={resetError}
        className="text-xs px-2 py-1 bg-destructive text-destructive-foreground rounded hover:bg-destructive/90"
      >
        Retry
      </button>
    </div>
  );
};

// ===== INLINE ERROR FALLBACK =====

const InlineErrorFallback: React.FC<ErrorFallbackProps> = ({ resetError }) => {
  return (
    <span className="inline-flex items-center gap-1 text-destructive text-sm">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>Error</span>
      <button onClick={resetError} className="underline hover:no-underline">
        Retry
      </button>
    </span>
  );
};

// ===== ERROR BOUNDARY CLASS COMPONENT =====

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.setState({ errorInfo });
    
    // Call optional error handler
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by boundary:', error);
      console.error('Component stack:', errorInfo.componentStack);
    }
  }

  resetError = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      const fallbackProps: ErrorFallbackProps = {
        error: this.state.error,
        errorInfo: this.state.errorInfo,
        resetError: this.resetError,
        componentName: this.props.componentName,
      };

      if (this.props.fallback) {
        if (typeof this.props.fallback === 'function') {
          return this.props.fallback(fallbackProps);
        }
        return this.props.fallback;
      }

      return <DefaultErrorFallback {...fallbackProps} />;
    }

    return this.props.children;
  }
}

// ===== LOADING SKELETONS =====

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '', style }) => (
  <div className={`animate-pulse bg-muted rounded ${className}`} style={style} />
);

const CardSkeleton: React.FC = () => (
  <div className="p-6 border border-border rounded-xl bg-card">
    <Skeleton className="h-4 w-1/3 mb-4" />
    <Skeleton className="h-8 w-1/2 mb-2" />
    <Skeleton className="h-3 w-2/3" />
  </div>
);

const TableRowSkeleton: React.FC = () => (
  <div className="flex items-center gap-4 p-4 border-b border-border">
    <Skeleton className="h-10 w-10 rounded-full" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-3 w-1/2" />
    </div>
    <Skeleton className="h-8 w-20" />
  </div>
);

const ChartSkeleton: React.FC = () => (
  <div className="p-6 border border-border rounded-xl bg-card">
    <Skeleton className="h-4 w-1/4 mb-4" />
    <div className="flex items-end gap-2 h-48">
      {[40, 65, 45, 80, 55, 70, 50].map((height, i) => (
        <Skeleton key={i} className="flex-1" style={{ height: `${height}%` }} />
      ))}
    </div>
  </div>
);

const ListSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="flex items-center gap-3 p-3">
        <Skeleton className="h-8 w-8 rounded" />
        <div className="flex-1 space-y-1">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    ))}
  </div>
);

const PageSkeleton: React.FC = () => (
  <div className="space-y-6 p-6">
    <div className="space-y-2">
      <Skeleton className="h-8 w-1/4" />
      <Skeleton className="h-4 w-1/3" />
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
    <ChartSkeleton />
  </div>
);

// ===== LOADING FALLBACK COMPONENTS =====

interface LoadingFallbackProps {
  message?: string;
}

const SpinnerFallback: React.FC<LoadingFallbackProps> = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center p-6">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-2" />
    <p className="text-sm text-muted-foreground">{message}</p>
  </div>
);

const FullPageLoader: React.FC<LoadingFallbackProps> = ({ message = 'Loading...' }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4" />
    <p className="text-muted-foreground">{message}</p>
  </div>
);

// ===== COMPONENT ERROR BOUNDARY (with loading) =====

interface ComponentErrorBoundaryProps {
  children: ReactNode;
  componentName?: string;
  loadingFallback?: ReactNode;
  errorFallback?: ReactNode | ((props: ErrorFallbackProps) => ReactNode);
  variant?: 'default' | 'compact' | 'inline';
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

const ComponentErrorBoundary: React.FC<ComponentErrorBoundaryProps> = ({
  children,
  componentName,
  loadingFallback,
  errorFallback,
  variant = 'default',
  onError,
}) => {
  const getErrorFallback = () => {
    if (errorFallback) return errorFallback;
    
    switch (variant) {
      case 'compact':
        return (props: ErrorFallbackProps) => <CompactErrorFallback {...props} />;
      case 'inline':
        return (props: ErrorFallbackProps) => <InlineErrorFallback {...props} />;
      default:
        return (props: ErrorFallbackProps) => <DefaultErrorFallback {...props} />;
    }
  };

  const getLoadingFallback = () => {
    if (loadingFallback) return loadingFallback;
    
    switch (variant) {
      case 'compact':
        return <Skeleton className="h-12 w-full" />;
      case 'inline':
        return <Skeleton className="h-4 w-24 inline-block" />;
      default:
        return <CardSkeleton />;
    }
  };

  return (
    <ErrorBoundary
      fallback={getErrorFallback()}
      componentName={componentName}
      onError={onError}
    >
      <Suspense fallback={getLoadingFallback()}>{children}</Suspense>
    </ErrorBoundary>
  );
};

// ===== ASYNC COMPONENT WRAPPER =====

interface AsyncComponentProps<T> {
  loader: () => Promise<{ default: React.ComponentType<T> }>;
  props?: T;
  loadingFallback?: ReactNode;
  errorFallback?: ReactNode | ((props: ErrorFallbackProps) => ReactNode);
  componentName?: string;
}

function AsyncComponent<T extends object>({
  loader,
  props,
  loadingFallback,
  errorFallback,
  componentName,
}: AsyncComponentProps<T>): React.ReactElement {
  const LazyComponent = React.lazy(loader);

  return (
    <ComponentErrorBoundary
      componentName={componentName}
      loadingFallback={loadingFallback}
      errorFallback={errorFallback}
    >
      <LazyComponent {...(props as T)} />
    </ComponentErrorBoundary>
  );
}

// ===== EXPORTS =====

export {
  ErrorBoundary,
  ComponentErrorBoundary,
  AsyncComponent,
  DefaultErrorFallback,
  CompactErrorFallback,
  InlineErrorFallback,
  Skeleton,
  CardSkeleton,
  TableRowSkeleton,
  ChartSkeleton,
  ListSkeleton,
  PageSkeleton,
  SpinnerFallback,
  FullPageLoader,
};

export type { ErrorBoundaryProps, ErrorFallbackProps, ComponentErrorBoundaryProps };
