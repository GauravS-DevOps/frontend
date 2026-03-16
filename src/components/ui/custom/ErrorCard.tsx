// components/ErrorCard/ErrorCard.tsx
import React from 'react';
import { AlertCircle, RefreshCw, FileX, WifiOff, ServerOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface ErrorCardProps {
  title?: string;
  message: string;
  status?: number;
  onRetry?: () => void;
  className?: string;
}

const getErrorIcon = (status?: number) => {
  switch (status) {
    case 404:
      return <FileX className="h-12 w-12 text-muted-foreground" />;
    case 500:
    case 502:
    case 503:
      return <ServerOff className="h-12 w-12 text-destructive" />;
    case 0:
      return <WifiOff className="h-12 w-12 text-warning" />;
    default:
      return <AlertCircle className="h-12 w-12 text-destructive" />;
  }
};

const getErrorTitle = (status?: number, customTitle?: string) => {
  if (customTitle) return customTitle;
  
  switch (status) {
    case 400:
      return 'Bad Request';
    case 401:
      return 'Unauthorized';
    case 403:
      return 'Access Denied';
    case 404:
      return 'Not Found';
    case 500:
      return 'Server Error';
    case 502:
      return 'Bad Gateway';
    case 503:
      return 'Service Unavailable';
    case 0:
      return 'Network Error';
    default:
      return 'Something went wrong';
  }
};

export const ErrorCard: React.FC<ErrorCardProps> = ({
  title,
  message,
  status,
  onRetry,
  className,
}) => {
  return (
    <Card className={`border-destructive/50 ${className}`}>
      <CardContent className="flex flex-col items-center justify-center py-12">
        {getErrorIcon(status)}
        
        <h3 className="mt-4 text-lg font-semibold text-foreground">
          {getErrorTitle(status, title)}
        </h3>
        
        <p className="mt-2 text-sm text-muted-foreground text-center max-w-md">
          {message}
        </p>
        
        {status && (
          <p className="mt-1 text-xs text-muted-foreground">
            Error Code: {status}
          </p>
        )}
        
        {onRetry && (
          <Button
            variant="outline"
            onClick={onRetry}
            className="mt-6"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default ErrorCard;