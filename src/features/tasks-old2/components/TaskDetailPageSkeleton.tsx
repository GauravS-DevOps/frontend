import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  FileQuestion, 
  Loader2, 
  ServerCrash, 
  WifiOff,
  ArrowLeft,
  RefreshCw,
  Home,
  Info,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

// Types for the skeleton component
type MessageType = 'loading' | 'not_found' | 'error' | 'network_error' | 'success' | 'info' | 'warning' | 'custom';

interface MessageConfig {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

interface TaskDetailPageSkeletonProps {
  // Message modal props
  showMessage?: boolean;
  messageType?: MessageType;
  customTitle?: string;
  customDescription?: string;
  customIcon?: React.ReactNode;
  
  // Animation props
  enableAnimation?: boolean;
  animationSpeed?: 'slow' | 'normal' | 'fast';
  
  // Action handlers
  onBack?: () => void;
  onRetry?: () => void;
  onHome?: () => void;
  
  // Show/hide skeleton behind modal
  showSkeletonBehind?: boolean;
  
  // Custom action button
  customActionLabel?: string;
  onCustomAction?: () => void;
}

// Message configurations
const messageConfigs: Record<Exclude<MessageType, 'custom'>, MessageConfig> = {
  loading: {
    icon: <Loader2 className="h-16 w-16 animate-spin" />,
    title: 'Loading Task Details',
    description: 'Please wait while we fetch the task information...',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  not_found: {
    icon: <FileQuestion className="h-16 w-16" />,
    title: 'Task Not Found',
    description: 'The task you\'re looking for doesn\'t exist or has been removed.',
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
  },
  error: {
    icon: <ServerCrash className="h-16 w-16" />,
    title: 'Something Went Wrong',
    description: 'An unexpected error occurred. Please try again later.',
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-50 dark:bg-red-900/20',
    borderColor: 'border-red-200 dark:border-red-800',
  },
  network_error: {
    icon: <WifiOff className="h-16 w-16" />,
    title: 'Connection Lost',
    description: 'Unable to connect to the server. Please check your internet connection.',
    color: 'text-gray-600 dark:text-gray-400',
    bgColor: 'bg-gray-50 dark:bg-gray-900/20',
    borderColor: 'border-gray-200 dark:border-gray-700',
  },
  success: {
    icon: <CheckCircle className="h-16 w-16" />,
    title: 'Success',
    description: 'Operation completed successfully.',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    borderColor: 'border-green-200 dark:border-green-800',
  },
  info: {
    icon: <Info className="h-16 w-16" />,
    title: 'Information',
    description: 'Here is some important information for you.',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  warning: {
    icon: <AlertCircle className="h-16 w-16" />,
    title: 'Warning',
    description: 'Please review this information carefully before proceeding.',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    borderColor: 'border-orange-200 dark:border-orange-800',
  },
};

// Animation speed mapping
const animationSpeeds = {
  slow: 'animate-pulse [animation-duration:2s]',
  normal: 'animate-pulse',
  fast: 'animate-pulse [animation-duration:0.75s]',
};

export function TaskDetailPageSkeleton({
  showMessage = false,
  messageType = 'loading',
  customTitle,
  customDescription,
  customIcon,
  enableAnimation = true,
  animationSpeed = 'normal',
  onBack,
  onRetry,
  onHome,
  showSkeletonBehind = true,
  customActionLabel,
  onCustomAction,
}: TaskDetailPageSkeletonProps) {
  
  // Get animation class based on props
  const getAnimationClass = () => {
    if (!enableAnimation) return '';
    return animationSpeeds[animationSpeed];
  };

  const animationClass = getAnimationClass();

  // Get message config
  const getMessageConfig = (): MessageConfig => {
    if (messageType === 'custom') {
      return {
        icon: customIcon || <AlertTriangle className="h-16 w-16" />,
        title: customTitle || 'Message',
        description: customDescription || '',
        color: 'text-gray-600 dark:text-gray-400',
        bgColor: 'bg-gray-50 dark:bg-gray-900/20',
        borderColor: 'border-gray-200 dark:border-gray-700',
      };
    }
    
    const config = messageConfigs[messageType];
    return {
      ...config,
      title: customTitle || config.title,
      description: customDescription || config.description,
      icon: customIcon || config.icon,
    };
  };

  const messageConfig = getMessageConfig();

  // Skeleton element component
  const SkeletonElement = ({ 
    className, 
    style 
  }: { 
    className: string; 
    style?: React.CSSProperties;
  }) => (
    <div
      className={`bg-gray-200 dark:bg-gray-700 rounded ${animationClass} ${className}`}
      style={style}
    />
  );

  // Skeleton box component
  const SkeletonBox = ({ 
    className, 
    children 
  }: { 
    className?: string; 
    children?: React.ReactNode;
  }) => (
    <div className={`bg-gray-100 dark:bg-gray-800 rounded-lg ${className}`}>
      {children}
    </div>
  );

  return (
    <div className="relative">
      {/* Skeleton Content */}
      <div className={`space-y-6 ${showMessage && showSkeletonBehind ? 'opacity-30 pointer-events-none blur-sm' : ''} transition-all duration-300`}>
        {/* Page Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <SkeletonElement className="h-8 w-80" />
            <SkeletonElement className="h-4 w-48" />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {[...Array(5)].map((_, i) => (
              <SkeletonElement
                key={i}
                className="h-10 w-28"
                style={{ animationDelay: enableAnimation ? `${i * 100}ms` : '0ms' }}
              />
            ))}
          </div>
        </div>

        {/* Task Header Card Skeleton */}
        <motion.div
          initial={enableAnimation ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <SkeletonElement className="h-4 w-20" />
                    <SkeletonElement className="h-5 w-36" />
                    <SkeletonElement className="h-4 w-24" />
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-4 flex-wrap">
                <SkeletonElement className="h-4 w-24" />
                <div className="flex items-center gap-2">
                  <SkeletonElement className="h-4 w-20" />
                  <SkeletonElement className="h-4 w-4" />
                  <SkeletonElement className="h-4 w-20" />
                </div>
                <SkeletonElement className="h-6 w-32 rounded-full" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs Skeleton */}
        <div className="space-y-4">
          <SkeletonBox className="grid grid-cols-8 w-full max-w-4xl gap-1 p-1">
            {[...Array(8)].map((_, i) => (
              <SkeletonElement
                key={i}
                className="h-10"
                style={{ animationDelay: enableAnimation ? `${i * 50}ms` : '0ms' }}
              />
            ))}
          </SkeletonBox>

          {/* Tab Content Skeleton */}
          <Card className="border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <SkeletonElement className="h-6 w-40" />
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <SkeletonElement className="h-4 w-28" />
                    <SkeletonElement className="h-5 w-36" />
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <SkeletonElement className="h-4 w-24" />
                <div className="space-y-2">
                  <SkeletonElement className="h-4 w-full" />
                  <SkeletonElement className="h-4 w-3/4" />
                  <SkeletonElement className="h-4 w-1/2" />
                </div>
              </div>

              <SkeletonBox className="p-4 space-y-2">
                <SkeletonElement className="h-4 w-32" />
                <SkeletonElement className="h-4 w-full" />
                <SkeletonElement className="h-4 w-2/3" />
              </SkeletonBox>

              <div className="space-y-4">
                <SkeletonElement className="h-5 w-20" />
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600 ${animationClass}`} />
                    <div className="space-y-1">
                      <SkeletonElement className="h-4 w-20" />
                      <SkeletonElement className="h-3 w-32" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Visual Inspection Card Skeleton */}
          <Card className="border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <SkeletonElement className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[...Array(6)].map((_, i) => (
                  <SkeletonBox key={i} className="flex items-center justify-between p-3">
                    <SkeletonElement className="h-4 w-24" />
                    <SkeletonElement className="h-6 w-16 rounded-full" />
                  </SkeletonBox>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[...Array(3)].map((_, i) => (
                  <SkeletonElement
                    key={i}
                    className="aspect-square"
                    style={{ animationDelay: enableAnimation ? `${i * 100}ms` : '0ms' }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Electrical Test Card Skeleton */}
          <Card className="border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <SkeletonElement className="h-6 w-44" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                  <SkeletonElement className="h-4 w-28" />
                  <SkeletonElement className="h-4 w-16" />
                  <SkeletonElement className="h-4 w-16" />
                </div>
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100 dark:border-gray-800"
                    style={{ animationDelay: enableAnimation ? `${i * 50}ms` : '0ms' }}
                  >
                    <SkeletonElement className="h-4 w-32" />
                    <SkeletonElement className="h-4 w-20" />
                    <SkeletonElement className="h-6 w-20 rounded-full" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Work Log Skeleton */}
        <Card className="border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <SkeletonElement className="h-6 w-24" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={enableAnimation ? { opacity: 0, y: 20 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: enableAnimation ? i * 0.1 : 0 }}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <SkeletonElement className="h-6 w-24 rounded-full" />
                    <SkeletonElement className="h-4 w-32" />
                  </div>
                  <div className="space-y-2 mb-3">
                    <SkeletonElement className="h-4 w-full" />
                    <SkeletonElement className="h-4 w-2/3" />
                  </div>
                  <div className="flex items-center gap-4">
                    <SkeletonElement className="h-4 w-24" />
                    <SkeletonElement className="h-6 w-20 rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {[...Array(2)].map((_, j) => (
                      <div key={j} className="space-y-1">
                        <SkeletonElement className="h-3 w-12" />
                        <SkeletonElement className="aspect-video" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Spare Parts Table Skeleton */}
        <Card className="border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <SkeletonElement className="h-6 w-36" />
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="grid grid-cols-6 gap-4 p-3 border-b border-gray-200 dark:border-gray-700">
                <SkeletonElement className="h-4 w-4" />
                <SkeletonElement className="h-4 w-24" />
                <SkeletonElement className="h-4 w-16" />
                <SkeletonElement className="h-4 w-12" />
                <SkeletonElement className="h-4 w-20" />
                <SkeletonElement className="h-4 w-16" />
              </div>
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-6 gap-4 p-3 border-b border-gray-100 dark:border-gray-800"
                >
                  <SkeletonElement className="h-4 w-4" />
                  <SkeletonElement className="h-4 w-28" />
                  <SkeletonElement className="h-4 w-20" />
                  <SkeletonElement className="h-4 w-12" />
                  <SkeletonElement className="h-4 w-24" />
                  <SkeletonElement className="h-4 w-20" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Message Modal Overlay */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 dark:bg-black/20 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ 
                type: 'spring', 
                damping: 25, 
                stiffness: 300,
                duration: 0.3 
              }}
              className={`
                bg-white dark:bg-gray-900 
               
                rounded-md shadow-2xl 
                max-w-md w-full 
                overflow-hidden
              `}
            >
              {/* Icon Section */}
              <div className={`${messageConfig.bgColor} px-6 py-8 flex justify-center`}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: 'spring', 
                    damping: 15, 
                    stiffness: 200, 
                    delay: 0.1 
                  }}
                  className={messageConfig.color}
                >
                  {messageConfig.icon}
                </motion.div>
              </div>

              {/* Content Section */}
              <div className="px-6 py-6 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-xl font-bold text-gray-900 dark:text-white mb-2"
                >
                  {messageConfig.title}
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-600 dark:text-gray-400 mb-6"
                >
                  {messageConfig.description}
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-3"
                >
                  {/* Back Button */}
                  {onBack && messageType !== 'loading' && (
                    <Button 
                      variant="outline" 
                      onClick={onBack}
                      className="w-full sm:w-auto"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Go Back
                    </Button>
                  )}

                  {/* Retry Button */}
                  {onRetry && (messageType === 'error' || messageType === 'network_error') && (
                    <Button 
                      onClick={onRetry}
                      className="w-full sm:w-auto"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Try Again
                    </Button>
                  )}

                  {/* Home Button */}
                  {onHome && messageType !== 'loading' && (
                    <Button 
                      variant="outline" 
                      onClick={onHome}
                      className="w-full sm:w-auto"
                    >
                      <Home className="h-4 w-4 mr-2" />
                      Go Home
                    </Button>
                  )}

                  {/* Custom Action Button */}
                  {onCustomAction && customActionLabel && (
                    <Button 
                      onClick={onCustomAction}
                      className="w-full sm:w-auto"
                    >
                      {customActionLabel}
                    </Button>
                  )}

                  {/* Loading indicator text */}
                  {messageType === 'loading' && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex space-x-1">
                        {/* {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 bg-blue-500 rounded-full"
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: i * 0.1,
                            }}
                          />
                        ))} */}
                      </div>
                      <span>This may take a moment</span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Progress bar for loading */}
              {/* {messageType === 'loading' && (
                <div className="h-1 bg-gray-200 dark:bg-gray-700">
                  <motion.div
                    className="h-full bg-blue-500"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                </div>
              )} */}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Export types for external use
export type { TaskDetailPageSkeletonProps, MessageType };

export default TaskDetailPageSkeleton;