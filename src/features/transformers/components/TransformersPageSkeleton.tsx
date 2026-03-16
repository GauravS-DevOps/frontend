// features/transformers/components/TransformersPageSkeleton.tsx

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
  AlertCircle,
  Zap,
  Database
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

// ============================================
// Types
// ============================================
type MessageType = 
  | 'loading' 
  | 'not_found' 
  | 'error' 
  | 'network_error' 
  | 'success' 
  | 'info' 
  | 'warning' 
  | 'empty'
  | 'custom';

interface MessageConfig {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

interface TransformersPageSkeletonProps {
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
  onCreate?: () => void;
  
  // Show/hide skeleton behind modal
  showSkeletonBehind?: boolean;
  
  // Custom action button
  customActionLabel?: string;
  onCustomAction?: () => void;

  // Additional options
  showStatsCards?: boolean;
  showCharts?: boolean;
  showFilters?: boolean;
  showTable?: boolean;
  tableRowCount?: number;
}

// ============================================
// Message Configurations
// ============================================
const messageConfigs: Record<Exclude<MessageType, 'custom'>, MessageConfig> = {
  loading: {
    icon: <Loader2 className="h-16 w-16 animate-spin" />,
    title: 'Loading Transformers',
    description: 'Please wait while we fetch the transformer data...',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  not_found: {
    icon: <FileQuestion className="h-16 w-16" />,
    title: 'No Transformers Found',
    description: 'No transformers match your current search criteria.',
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
  },
  error: {
    icon: <ServerCrash className="h-16 w-16" />,
    title: 'Something Went Wrong',
    description: 'An unexpected error occurred while loading transformers. Please try again.',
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
  empty: {
    icon: <Zap className="h-16 w-16" />,
    title: 'No Transformers Yet',
    description: 'Get started by adding your first transformer to the system.',
    color: 'text-gray-600 dark:text-gray-400',
    bgColor: 'bg-gray-50 dark:bg-gray-900/20',
    borderColor: 'border-gray-200 dark:border-gray-700',
  },
};

// ============================================
// Animation Speed Mapping
// ============================================
const animationSpeeds = {
  slow: 'animate-pulse [animation-duration:2s]',
  normal: 'animate-pulse',
  fast: 'animate-pulse [animation-duration:0.75s]',
};

// ============================================
// Main Component
// ============================================
export function TransformersPageSkeleton({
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
  onCreate,
  showSkeletonBehind = true,
  customActionLabel,
  onCustomAction,
  showStatsCards = true,
  showCharts = true,
  showFilters = true,
  showTable = true,
  tableRowCount = 10,
}: TransformersPageSkeletonProps) {
  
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

  // ============================================
  // Skeleton Element Components
  // ============================================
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

  // ============================================
  // Skeleton Sections
  // ============================================
  
  // Page Header Skeleton
  const PageHeaderSkeleton = () => (
    <motion.div
      initial={enableAnimation ? { opacity: 0, y: -20 } : false}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div className="space-y-2">
        <SkeletonElement className="h-8 w-64" />
        <SkeletonElement className="h-4 w-80" />
      </div>
      <div className="flex items-center gap-2">
        {[...Array(3)].map((_, i) => (
          <SkeletonElement
            key={i}
            className="h-9 w-24"
            style={{ animationDelay: enableAnimation ? `${i * 100}ms` : '0ms' }}
          />
        ))}
      </div>
    </motion.div>
  );

  // Stats Cards Skeleton
  const StatsCardsSkeleton = () => (
    <motion.div
      initial={enableAnimation ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {[...Array(4)].map((_, i) => (
        <Card 
          key={i} 
          className="border border-gray-200 dark:border-gray-700"
        >
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <SkeletonElement 
                  className="h-4 w-24"
                  style={{ animationDelay: enableAnimation ? `${i * 50}ms` : '0ms' }}
                />
                <SkeletonElement 
                  className="h-8 w-16"
                  style={{ animationDelay: enableAnimation ? `${i * 50 + 25}ms` : '0ms' }}
                />
                <SkeletonElement 
                  className="h-3 w-20"
                  style={{ animationDelay: enableAnimation ? `${i * 50 + 50}ms` : '0ms' }}
                />
              </div>
              <SkeletonElement 
                className="h-12 w-12 rounded-lg"
                style={{ animationDelay: enableAnimation ? `${i * 50}ms` : '0ms' }}
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </motion.div>
  );

  // Charts Row Skeleton
  const ChartsRowSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Health Distribution Chart Skeleton */}
      <motion.div
        initial={enableAnimation ? { opacity: 0, x: -20 } : false}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border border-gray-200 dark:border-gray-700">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <SkeletonElement className="h-5 w-40" />
              <SkeletonElement className="h-8 w-24 rounded-md" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-4">
              {/* Pie Chart Skeleton */}
              <div className="relative">
                <SkeletonElement className="h-48 w-48 rounded-full" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <SkeletonElement className="h-24 w-24 rounded-full bg-white dark:bg-gray-900" />
                </div>
              </div>
            </div>
            {/* Legend Skeleton */}
            <div className="flex justify-center gap-6 mt-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <SkeletonElement className="h-3 w-3 rounded-full" />
                  <SkeletonElement className="h-3 w-16" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Capacity Distribution Chart Skeleton */}
      <motion.div
        initial={enableAnimation ? { opacity: 0, x: 20 } : false}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="border border-gray-200 dark:border-gray-700">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <SkeletonElement className="h-5 w-44" />
              <SkeletonElement className="h-8 w-24 rounded-md" />
            </div>
          </CardHeader>
          <CardContent>
            {/* Bar Chart Skeleton */}
            <div className="flex items-end justify-between gap-2 h-48 pt-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <SkeletonElement 
                    className="w-full rounded-t"
                    style={{ 
                      height: `${Math.random() * 60 + 40}%`,
                      animationDelay: enableAnimation ? `${i * 100}ms` : '0ms'
                    }}
                  />
                  <SkeletonElement className="h-3 w-12" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );

  // Filters Skeleton
  const FiltersSkeleton = () => (
    <motion.div
      initial={enableAnimation ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <Card className="border border-gray-200 dark:border-gray-700">
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1">
              <SkeletonElement className="h-10 w-full rounded-md" />
            </div>
            
            {/* Filter Dropdowns */}
            <div className="flex flex-wrap gap-3">
              {[...Array(4)].map((_, i) => (
                <SkeletonElement 
                  key={i}
                  className="h-10 w-32 rounded-md"
                  style={{ animationDelay: enableAnimation ? `${i * 50}ms` : '0ms' }}
                />
              ))}
              {/* Clear Filters Button */}
              <SkeletonElement className="h-10 w-28 rounded-md" />
            </div>
          </div>
          
          {/* Filter Summary */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <SkeletonElement className="h-4 w-48" />
            <SkeletonElement className="h-4 w-32" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  // Table Skeleton
  const TableSkeleton = () => (
    <motion.div
      initial={enableAnimation ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <Card className="border border-gray-200 dark:border-gray-700">
        <CardContent className="p-0">
          {/* Table Header */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-7 gap-4 px-6 py-4 bg-gray-50 dark:bg-gray-800/50">
              {['Name/Code', 'Capacity', 'Health', 'Status', 'Location', 'Last Updated', 'Actions'].map((_, i) => (
                <SkeletonElement 
                  key={i}
                  className="h-4 w-20"
                  style={{ animationDelay: enableAnimation ? `${i * 30}ms` : '0ms' }}
                />
              ))}
            </div>
          </div>
          
          {/* Table Rows */}
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {[...Array(tableRowCount)].map((_, rowIndex) => (
              <div 
                key={rowIndex}
                className="grid grid-cols-7 gap-4 px-6 py-4 items-center"
              >
                {/* Name/Code Column */}
                <div className="space-y-1">
                  <SkeletonElement 
                    className="h-4 w-28"
                    style={{ animationDelay: enableAnimation ? `${rowIndex * 20}ms` : '0ms' }}
                  />
                  <SkeletonElement 
                    className="h-3 w-20"
                    style={{ animationDelay: enableAnimation ? `${rowIndex * 20 + 10}ms` : '0ms' }}
                  />
                </div>
                
                {/* Capacity Column */}
                <SkeletonElement 
                  className="h-6 w-16 rounded-full"
                  style={{ animationDelay: enableAnimation ? `${rowIndex * 20}ms` : '0ms' }}
                />
                
                {/* Health Column - Progress Bar */}
                <div className="space-y-1">
                  <SkeletonElement 
                    className="h-2 w-full rounded-full"
                    style={{ animationDelay: enableAnimation ? `${rowIndex * 20}ms` : '0ms' }}
                  />
                  <SkeletonElement 
                    className="h-3 w-10"
                    style={{ animationDelay: enableAnimation ? `${rowIndex * 20 + 10}ms` : '0ms' }}
                  />
                </div>
                
                {/* Status Column */}
                <SkeletonElement 
                  className="h-6 w-20 rounded-full"
                  style={{ animationDelay: enableAnimation ? `${rowIndex * 20}ms` : '0ms' }}
                />
                
                {/* Location Column */}
                <div className="space-y-1">
                  <SkeletonElement 
                    className="h-4 w-24"
                    style={{ animationDelay: enableAnimation ? `${rowIndex * 20}ms` : '0ms' }}
                  />
                  <SkeletonElement 
                    className="h-3 w-16"
                    style={{ animationDelay: enableAnimation ? `${rowIndex * 20 + 10}ms` : '0ms' }}
                  />
                </div>
                
                {/* Last Updated Column */}
                <SkeletonElement 
                  className="h-4 w-24"
                  style={{ animationDelay: enableAnimation ? `${rowIndex * 20}ms` : '0ms' }}
                />
                
                {/* Actions Column */}
                <div className="flex items-center gap-2">
                  {[...Array(3)].map((_, i) => (
                    <SkeletonElement 
                      key={i}
                      className="h-8 w-8 rounded-md"
                      style={{ animationDelay: enableAnimation ? `${rowIndex * 20 + i * 10}ms` : '0ms' }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <SkeletonElement className="h-4 w-48" />
              <div className="flex items-center gap-2">
                <SkeletonElement className="h-8 w-8 rounded-md" />
                {[...Array(3)].map((_, i) => (
                  <SkeletonElement 
                    key={i}
                    className="h-8 w-8 rounded-md"
                    style={{ animationDelay: enableAnimation ? `${i * 50}ms` : '0ms' }}
                  />
                ))}
                <SkeletonElement className="h-8 w-8 rounded-md" />
              </div>
              <SkeletonElement className="h-8 w-24 rounded-md" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  // ============================================
  // Render
  // ============================================
  return (
    <div className="relative" data-testid="transformers-page-skeleton">
      {/* Skeleton Content */}
      <div 
        className={`
          space-y-6 
          ${showMessage && showSkeletonBehind ? 'opacity-30 pointer-events-none blur-sm' : ''} 
          transition-all duration-300
        `}
      >
        {/* Page Header */}
        <PageHeaderSkeleton />

        {/* Stats Cards */}
        {showStatsCards && <StatsCardsSkeleton />}

        {/* Charts Row */}
        {showCharts && <ChartsRowSkeleton />}

        {/* Filters */}
        {showFilters && <FiltersSkeleton />}

        {/* Table */}
        {showTable && <TableSkeleton />}
      </div>

      {/* Message Modal Overlay */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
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
              className="bg-white dark:bg-gray-900 rounded-lg shadow-2xl max-w-md w-full overflow-hidden"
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

                  {/* Create Button for empty state */}
                  {onCreate && messageType === 'empty' && (
                    <Button 
                      onClick={onCreate}
                      className="w-full sm:w-auto"
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Add Transformer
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
                      <span>This may take a moment</span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Progress bar for loading */}
              {messageType === 'loading' && (
                <div className="h-1 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <motion.div
                    className="h-full bg-blue-500"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================
// Standalone Skeleton Components for granular use
// ============================================

export function TransformerStatsCardsSkeleton({ 
  enableAnimation = true,
  animationSpeed = 'normal' 
}: { 
  enableAnimation?: boolean;
  animationSpeed?: 'slow' | 'normal' | 'fast';
}) {
  const animationClass = enableAnimation ? animationSpeeds[animationSpeed] : '';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => (
        <Card key={i} className="border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div 
                  className={`h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded ${animationClass}`}
                  style={{ animationDelay: `${i * 50}ms` }}
                />
                <div 
                  className={`h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded ${animationClass}`}
                  style={{ animationDelay: `${i * 50 + 25}ms` }}
                />
              </div>
              <div 
                className={`h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-lg ${animationClass}`}
                style={{ animationDelay: `${i * 50}ms` }}
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function TransformerTableSkeleton({ 
  rows = 10,
  enableAnimation = true,
  animationSpeed = 'normal' 
}: { 
  rows?: number;
  enableAnimation?: boolean;
  animationSpeed?: 'slow' | 'normal' | 'fast';
}) {
  const animationClass = enableAnimation ? animationSpeeds[animationSpeed] : '';

  return (
    <Card className="border border-gray-200 dark:border-gray-700">
      <CardContent className="p-0">
        {/* Table Header */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-7 gap-4 px-6 py-4 bg-gray-50 dark:bg-gray-800/50">
            {[...Array(7)].map((_, i) => (
              <div 
                key={i}
                className={`h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded ${animationClass}`}
                style={{ animationDelay: `${i * 30}ms` }}
              />
            ))}
          </div>
        </div>
        
        {/* Table Rows */}
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {[...Array(rows)].map((_, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-7 gap-4 px-6 py-4 items-center">
              {[...Array(7)].map((_, colIndex) => (
                <div 
                  key={colIndex}
                  className={`h-4 bg-gray-200 dark:bg-gray-700 rounded ${animationClass}`}
                  style={{ 
                    width: colIndex === 0 ? '80%' : colIndex === 6 ? '60%' : '70%',
                    animationDelay: `${rowIndex * 20 + colIndex * 10}ms` 
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className={`h-4 w-48 bg-gray-200 dark:bg-gray-700 rounded ${animationClass}`} />
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className={`h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-md ${animationClass}`}
                  style={{ animationDelay: `${i * 50}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function TransformerChartsSkeleton({ 
  enableAnimation = true,
  animationSpeed = 'normal' 
}: { 
  enableAnimation?: boolean;
  animationSpeed?: 'slow' | 'normal' | 'fast';
}) {
  const animationClass = enableAnimation ? animationSpeeds[animationSpeed] : '';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(2)].map((_, i) => (
        <Card key={i} className="border border-gray-200 dark:border-gray-700">
          <CardHeader className="pb-2">
            <div className={`h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded ${animationClass}`} />
          </CardHeader>
          <CardContent>
            <div className={`h-48 w-full bg-gray-200 dark:bg-gray-700 rounded ${animationClass}`} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Export types
export type { TransformersPageSkeletonProps, MessageType };

export default TransformersPageSkeleton;