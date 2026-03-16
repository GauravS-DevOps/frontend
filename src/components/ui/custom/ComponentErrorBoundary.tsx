// components/ComponentErrorBoundary/ComponentErrorBoundary.tsx
import React, { ReactNode } from 'react';
import {
    AlertCircle,
    RefreshCw,
    FileX,
    WifiOff,
    ServerOff,
    Lock,
    Ban,
    LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ApiError } from '@/types/api.types';
import { authService } from '@/services/authService';

// ============================================
// Types
// ============================================

export interface CustomErrorMessage {
    title?: string;
    message?: string;
    icon?: IconType;
}

export type IconType = 'fileX' | 'serverOff' | 'wifiOff' | 'alert' | 'lock' | 'ban';

export interface ErrorMessageConfig {
    [code: number]: CustomErrorMessage;
}

interface ComponentErrorBoundaryProps {
    children: ReactNode;

    // States
    isLoading?: boolean;
    error?: ApiError | null;

    // Callbacks
    onRetry?: () => void;

    // Loading configuration
    loadingComponent?: ReactNode;
    skeletonType?: 'card' | 'table' | 'stats' | 'list' | 'custom';
    skeletonConfig?: {
        rows?: number;
        columns?: number;
        height?: string;
    };

    // Error configuration
    errorTitle?: string;
    errorMessage?: string;
    errorComponent?: ReactNode;
    compact?: boolean;

    // Custom error messages by code
    customErrorMessages?: ErrorMessageConfig;

    // Empty state
    isEmpty?: boolean;
    emptyComponent?: ReactNode;

    // Styling
    className?: string;
}

// ============================================
// Default Error Messages
// ============================================

const DEFAULT_ERROR_MESSAGES: ErrorMessageConfig = {
    400: {
        title: 'Bad Request',
        message: 'The request was invalid. Please check your input and try again.',
        icon: 'alert',
    },
    401: {
        title: 'Unauthorized',
        message: 'You need to log in to access this resource.',
        icon: 'lock',
    },
    403: {
        title: 'Access Denied',
        message: 'You do not have permission to access this resource.',
        icon: 'ban',
    },
    404: {
        title: 'Not Found',
        message: 'The requested resource could not be found.',
        icon: 'fileX',
    },
    408: {
        title: 'Request Timeout',
        message: 'The request took too long. Please try again.',
        icon: 'wifiOff',
    },
    429: {
        title: 'Too Many Requests',
        message: 'You have made too many requests. Please wait and try again.',
        icon: 'alert',
    },
    500: {
        title: 'Server Error',
        message: 'An internal server error occurred. Please try again later.',
        icon: 'serverOff',
    },
    502: {
        title: 'Bad Gateway',
        message: 'The server received an invalid response. Please try again.',
        icon: 'serverOff',
    },
    503: {
        title: 'Service Unavailable',
        message: 'The service is temporarily unavailable. Please try again later.',
        icon: 'serverOff',
    },
    504: {
        title: 'Gateway Timeout',
        message: 'The server took too long to respond. Please try again.',
        icon: 'serverOff',
    },
    0: {
        title: 'Network Error',
        message: 'Unable to connect to the server. Please check your internet connection.',
        icon: 'wifiOff',
    },
};

// ============================================
// Icon Mapping
// ============================================

const ICON_MAP: Record<IconType, LucideIcon> = {
    fileX: FileX,
    serverOff: ServerOff,
    wifiOff: WifiOff,
    alert: AlertCircle,
    lock: Lock,
    ban: Ban,
};

const getErrorIcon = (iconType: IconType = 'alert', size: 'sm' | 'lg' = 'lg') => {
    const IconComponent = ICON_MAP[iconType] || AlertCircle;
    const sizeClass = size === 'sm' ? 'h-5 w-5' : 'h-12 w-12';

    const colorClass = iconType === 'wifiOff'
        ? 'text-warning'
        : iconType === 'fileX'
            ? 'text-muted-foreground'
            : 'text-destructive';

    return <IconComponent className={`${sizeClass} ${colorClass}`} />;
};

// ============================================
// Helper Functions
// ============================================

const getErrorConfig = (
    code: number | undefined,
    customMessages?: ErrorMessageConfig,
    overrideTitle?: string,
    overrideMessage?: string
): { title: string; message: string; icon: IconType } => {
    // Start with defaults
    let config = {
        title: 'Something went wrong',
        message: 'An unexpected error occurred. Please try again.',
        icon: 'alert' as IconType,
    };

    // Apply default messages based on code
    if (code !== undefined && DEFAULT_ERROR_MESSAGES[code]) {
        config = { ...config, ...DEFAULT_ERROR_MESSAGES[code] };
    }

    // Apply custom messages based on code (overrides defaults)
    if (code !== undefined && customMessages?.[code]) {
        config = { ...config, ...customMessages[code] };
    }

    // Apply direct overrides (highest priority)
    if (overrideTitle) {
        config.title = overrideTitle;
    }
    if (overrideMessage) {
        config.message = overrideMessage;
    }

    return config;
};

// ============================================
// Skeleton Components
// ============================================

const StatsSkeleton: React.FC = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
                <CardContent className="p-6">
                    <Skeleton className="h-4 w-20 mb-2" />
                    <Skeleton className="h-8 w-16" />
                </CardContent>
            </Card>
        ))}
    </div>
);

const TableSkeleton: React.FC<{ rows?: number; columns?: number }> = ({
    rows = 5,
    columns = 5
}) => (
    <div className="space-y-3">
        <div className="flex gap-4 pb-2 border-b">
            {Array.from({ length: columns }).map((_, i) => (
                <Skeleton key={i} className="h-4 flex-1" />
            ))}
        </div>
        {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex gap-4">
                {Array.from({ length: columns }).map((_, colIndex) => (
                    <Skeleton key={colIndex} className="h-4 flex-1" />
                ))}
            </div>
        ))}
    </div>
);

const CardSkeleton: React.FC<{ rows?: number }> = ({ rows = 3 }) => (
    <Card>
        <CardContent className="p-6 space-y-4">
            <Skeleton className="h-6 w-3/4" />
            {Array.from({ length: rows }).map((_, i) => (
                <Skeleton key={i} className="h-4 w-full" />
            ))}
        </CardContent>
    </Card>
);

const ListSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
    <div className="space-y-3">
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

// ============================================
// Error Components
// ============================================

interface ErrorDisplayProps {
    error: ApiError;
    title: string;
    message: string;
    icon: IconType;
    onRetry?: () => void;
    showCode?: boolean;
}

const CompactError: React.FC<ErrorDisplayProps> = ({
    error,
    title,
    message,
    icon,
    onRetry
}) => (
    <div className="flex items-center justify-between p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
        <div className="flex items-center gap-3">
            {getErrorIcon(icon, 'sm')}
            <div>
                <p className="font-medium text-destructive">{title}</p>
                <p className="text-sm text-destructive/80">{message}</p>
                {error.code && (
                    <p className="text-xs text-destructive/60 mt-1">
                        Error Code: {error.code}
                    </p>
                )}
            </div>
        </div>
        {onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry}>
                <RefreshCw className="h-4 w-4 mr-1" />
                Retry
            </Button>
        )}
    </div>
);

const FullError: React.FC<ErrorDisplayProps> = ({
    error,
    title,
    message,
    icon,
    onRetry,
    showCode = true
}) => (
    <Card className="border-destructive/50">
        <CardContent className="flex flex-col items-center justify-center py-12">
            {getErrorIcon(icon, 'lg')}

            <h3 className="mt-4 text-lg font-semibold text-foreground">
                {title}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground text-center max-w-md">
                {message}
            </p>

            {showCode && error.code && (
                <p className="mt-1 text-xs text-muted-foreground">
                    Error Code: {error.code}
                </p>
            )}

            {onRetry && (
                <Button variant="outline" onClick={onRetry} className="mt-6">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Again
                </Button>
            )}
        </CardContent>
    </Card>
);

// ============================================
// Main Component
// ============================================

export const ComponentErrorBoundary: React.FC<ComponentErrorBoundaryProps> = ({
    children,
    isLoading = false,
    error = null,
    onRetry,
    loadingComponent,
    skeletonType = 'card',
    skeletonConfig,
    errorTitle,
    errorMessage,
    errorComponent,
    compact = false,
    customErrorMessages,
    isEmpty = false,
    emptyComponent,
    className,
}) => {

    // ── Smart retry: refresh token on 401, then re-run original onRetry ──
    const handleRetry = async () => {
        if (error?.code === 401) {
            await authService.refreshToken();
        }
        onRetry?.();
    };

    // Loading state
    if (isLoading) {
        if (loadingComponent) {
            return <div className={className}>{loadingComponent}</div>;
        }

        return (
            <div className={className}>
                {skeletonType === 'stats' && <StatsSkeleton />}
                {skeletonType === 'table' && <TableSkeleton {...skeletonConfig} />}
                {skeletonType === 'card' && <CardSkeleton {...skeletonConfig} />}
                {skeletonType === 'list' && <ListSkeleton {...skeletonConfig} />}
                {skeletonType === 'custom' && <CardSkeleton {...skeletonConfig} />}
            </div>
        );
    }

    // Error state
    if (error) {
        if (errorComponent) {
            return <div className={className}>{errorComponent}</div>;
        }

        // Get error configuration based on code and custom messages
        const errorConfig = getErrorConfig(
            error.code,
            customErrorMessages,
            errorTitle,
            errorMessage
        );

        const errorDisplayProps: ErrorDisplayProps = {
            error,
            title: errorConfig.title,
            message: error.message || errorConfig.message, // Use API message if available
            icon: errorConfig.icon,
            onRetry: onRetry ? handleRetry : undefined, // Use smart retry handler
        };

        return (
            <div className={className}>
                {compact ? (
                    <CompactError {...errorDisplayProps} />
                ) : (
                    <FullError {...errorDisplayProps} />
                )}
            </div>
        );
    }

    // Empty state
    if (isEmpty && emptyComponent) {
        return <div className={className}>{emptyComponent}</div>;
    }

    // Normal state
    return <>{children}</>;
};

export default ComponentErrorBoundary;