import React, { Suspense, ReactNode } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import ErrorBoundary, {
  ErrorFallbackProps,
  DefaultErrorFallback,
  CompactErrorFallback,
  PageErrorFallback,
} from '@/components/ErrorBoundary/ErrorBoundary';

// Loading skeleton variants
export type SkeletonVariant = 
  | 'card' 
  | 'table' 
  | 'list' 
  | 'form' 
  | 'chart' 
  | 'page'
  | 'inline'
  | 'avatar'
  | 'sidebar'
  | 'custom';

interface SkeletonConfig {
  rows?: number;
  columns?: number;
  height?: string;
  width?: string;
  className?: string;
}

// Default skeleton components
export const CardSkeleton: React.FC<SkeletonConfig> = ({ 
  rows = 3,
  className 
}) => (
  <div className={`p-4 space-y-4 ${className}`}>
    <Skeleton className="h-6 w-3/4" />
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton key={i} className="h-4 w-full" />
    ))}
  </div>
);

export const TableSkeleton: React.FC<SkeletonConfig> = ({ 
  rows = 5, 
  columns = 4,
  className 
}) => (
  <div className={`space-y-3 ${className}`}>
    {/* Header */}
    <div className="flex gap-4 pb-2 border-b">
      {Array.from({ length: columns }).map((_, i) => (
        <Skeleton key={i} className="h-4 flex-1" />
      ))}
    </div>
    {/* Rows */}
    {Array.from({ length: rows }).map((_, rowIndex) => (
      <div key={rowIndex} className="flex gap-4">
        {Array.from({ length: columns }).map((_, colIndex) => (
          <Skeleton key={colIndex} className="h-4 flex-1" />
        ))}
      </div>
    ))}
  </div>
);

export const ListSkeleton: React.FC<SkeletonConfig> = ({ 
  rows = 5,
  className 
}) => (
  <div className={`space-y-3 ${className}`}>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center gap-3 p-2">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    ))}
  </div>
);

export const FormSkeleton: React.FC<SkeletonConfig> = ({ 
  rows = 4,
  className 
}) => (
  <div className={`space-y-6 ${className}`}>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
      </div>
    ))}
    <Skeleton className="h-10 w-32" />
  </div>
);

export const ChartSkeleton: React.FC<SkeletonConfig> = ({ 
  height = '300px',
  className 
}) => (
  <div className={`space-y-4 ${className}`}>
    <div className="flex justify-between">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-8 w-24" />
    </div>
    <Skeleton className={`w-full`} style={{ height }} />
  </div>
);

export const PageSkeleton: React.FC<SkeletonConfig> = ({ className }) => (
  <div className={`p-6 space-y-6 ${className}`}>
    {/* Header */}
    <div className="space-y-2">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-96" />
    </div>
    
    {/* Stats cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="p-4 border rounded-lg space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-16" />
        </div>
      ))}
    </div>
    
    {/* Content area */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ChartSkeleton />
      <TableSkeleton rows={4} columns={3} />
    </div>
  </div>
);

export const InlineSkeleton: React.FC<SkeletonConfig> = ({ 
  width = '100px',
  height = '1em',
  className 
}) => (
  <Skeleton 
    className={`inline-block align-middle ${className}`} 
    style={{ width, height }} 
  />
);

export const AvatarSkeleton: React.FC<SkeletonConfig> = ({ className }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <Skeleton className="h-10 w-10 rounded-full" />
    <div className="space-y-1">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-3 w-16" />
    </div>
  </div>
);

export const SidebarSkeleton: React.FC<SkeletonConfig> = ({ 
  rows = 8,
  className 
}) => (
  <div className={`p-4 space-y-4 ${className}`}>
    {/* Logo */}
    <Skeleton className="h-8 w-32 mb-6" />
    
    {/* Nav items */}
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center gap-3">
        <Skeleton className="h-5 w-5" />
        <Skeleton className="h-4 flex-1" />
      </div>
    ))}
  </div>
);

// Get skeleton component by variant
const getSkeletonComponent = (
  variant: SkeletonVariant, 
  config?: SkeletonConfig
): ReactNode => {
  switch (variant) {
    case 'card':
      return <CardSkeleton {...config} />;
    case 'table':
      return <TableSkeleton {...config} />;
    case 'list':
      return <ListSkeleton {...config} />;
    case 'form':
      return <FormSkeleton {...config} />;
    case 'chart':
      return <ChartSkeleton {...config} />;
    case 'page':
      return <PageSkeleton {...config} />;
    case 'inline':
      return <InlineSkeleton {...config} />;
    case 'avatar':
      return <AvatarSkeleton {...config} />;
    case 'sidebar':
      return <SidebarSkeleton {...config} />;
    default:
      return <CardSkeleton {...config} />;
  }
};

// Get error fallback by level
const getErrorFallback = (
  level: 'page' | 'component' | 'inline'
): React.ComponentType<ErrorFallbackProps> => {
  switch (level) {
    case 'page':
      return PageErrorFallback;
    case 'inline':
      return CompactErrorFallback;
    default:
      return DefaultErrorFallback;
  }
};

// AsyncBoundary Props
interface AsyncBoundaryProps {
  children: ReactNode;
  
  // Loading props
  loadingFallback?: ReactNode;
  skeletonVariant?: SkeletonVariant;
  skeletonConfig?: SkeletonConfig;
  
  // Error props
  errorFallback?: React.ComponentType<ErrorFallbackProps>;
  errorFallbackRender?: (props: ErrorFallbackProps) => ReactNode;
  onError?: (error: Error) => void;
  onReset?: () => void;
  resetKeys?: any[];
  maxRetries?: number;
  
  // General props
  level?: 'page' | 'component' | 'inline';
  className?: string;
}

/**
 * AsyncBoundary - Combines Suspense and ErrorBoundary for handling 
 * both loading states and errors in a single component.
 * 
 * Features:
 * - Configurable loading skeletons
 * - Configurable error fallbacks
 * - Support for page, component, and inline levels
 * - Retry functionality
 * - Custom loading and error UIs
 */
const AsyncBoundary: React.FC<AsyncBoundaryProps> = ({
  children,
  loadingFallback,
  skeletonVariant = 'card',
  skeletonConfig,
  errorFallback,
  errorFallbackRender,
  onError,
  onReset,
  resetKeys,
  maxRetries = 3,
  level = 'component',
  className,
}) => {
  // Determine loading fallback
  const suspenseFallback = loadingFallback || (
    <div className={className}>
      {getSkeletonComponent(skeletonVariant, skeletonConfig)}
    </div>
  );

  // Determine error fallback
  const ErrorFallbackComponent = errorFallback || getErrorFallback(level);

  return (
    <ErrorBoundary
      fallback={ErrorFallbackComponent}
      fallbackRender={errorFallbackRender}
      onError={onError}
      onReset={onReset}
      resetKeys={resetKeys}
      maxRetries={maxRetries}
      level={level}
    >
      <Suspense fallback={suspenseFallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
};

export default AsyncBoundary;

// Functional wrapper for easier use with lazy components
export function withAsyncBoundary<P extends object>(
  Component: React.ComponentType<P>,
  asyncBoundaryProps?: Omit<AsyncBoundaryProps, 'children'>
) {
  const WrappedComponent = (props: P) => (
    <AsyncBoundary {...asyncBoundaryProps}>
      <Component {...props} />
    </AsyncBoundary>
  );

  WrappedComponent.displayName = `withAsyncBoundary(${Component.displayName || Component.name || 'Component'})`;

  return WrappedComponent;
}

// Hook for creating async components
export function useAsyncComponent<T>(
  asyncFn: () => Promise<T>,
  deps: any[] = []
): { data: T | null; loading: boolean; error: Error | null; retry: () => void } {
  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setLoading(false);
    }
  }, deps);

  React.useEffect(() => {
    execute();
  }, [execute]);

  return { data, loading, error, retry: execute };
}
