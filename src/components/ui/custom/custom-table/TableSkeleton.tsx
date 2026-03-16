import React from 'react';
import { cn } from '../../../../lib/utils';

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  showPagination?: boolean;
  animate?: boolean;
  className?: string;
}

export function TableSkeleton({
  rows = 5,
  columns = 4,
  showPagination = true,
  animate = true,
  className,
}: TableSkeletonProps) {
  const skeletonClass = cn(
    'rounded',
    animate ? 'animate-pulse' : '',
    'bg-gray-200 dark:bg-gray-700'
  );

  return (
    <div className={cn('w-full space-y-0 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800', className)}>
      {/* Table Header */}
      <div className="flex items-center gap-4 px-6 py-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
        <div className={cn('h-4 w-4', skeletonClass)} />
        <div className={cn('h-4 w-12', skeletonClass)} />
        {Array.from({ length: columns }).map((_, i) => (
          <div
            key={i}
            className={cn('h-4 flex-1', skeletonClass)}
            style={{ maxWidth: `${100 + Math.random() * 80}px` }}
          />
        ))}
        <div className={cn('h-4 w-20 ml-auto', skeletonClass)} />
      </div>

      {/* Table Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className={cn(
            'flex items-center gap-4 px-6 py-4',
            rowIndex !== rows - 1 && 'border-b border-gray-200 dark:border-gray-800'
          )}
        >
          <div className={cn('h-4 w-4', skeletonClass)} />
          <div className={cn('h-4 w-8', skeletonClass)} />
          {Array.from({ length: columns }).map((_, colIndex) => (
            <div
              key={colIndex}
              className={cn('h-4 flex-1', skeletonClass)}
              style={{ maxWidth: `${80 + Math.random() * 100}px` }}
            />
          ))}
          <div className={cn('h-4 w-16 ml-auto', skeletonClass)} />
        </div>
      ))}

      {/* Pagination */}
      {showPagination && (
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-800/30">
          <div className={cn('h-4 w-36', skeletonClass)} />
          <div className="flex items-center gap-2">
            {[32, 32, 80, 32, 32].map((width, idx) => (
              <div
                key={idx}
                className={cn('h-8 rounded', skeletonClass)}
                style={{ width: `${width}px` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Card skeleton for grid layouts
 */
export function CardSkeleton({
  animate = true,
  className,
}: {
  animate?: boolean;
  className?: string;
}) {
  const skeletonClass = cn(
    'rounded',
    animate ? 'animate-pulse' : '',
    'bg-gray-200 dark:bg-gray-700'
  );

  return (
    <div className={cn('p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800', className)}>
      <div className="flex items-center gap-3 mb-4">
        <div className={cn('h-10 w-10 rounded-full', skeletonClass)} />
        <div className="flex-1 space-y-2">
          <div className={cn('h-4 w-3/4', skeletonClass)} />
          <div className={cn('h-3 w-1/2', skeletonClass)} />
        </div>
      </div>
      <div className="space-y-2">
        <div className={cn('h-3 w-full', skeletonClass)} />
        <div className={cn('h-3 w-5/6', skeletonClass)} />
        <div className={cn('h-3 w-4/6', skeletonClass)} />
      </div>
      <div className="flex gap-2 mt-4">
        <div className={cn('h-8 w-20 rounded', skeletonClass)} />
        <div className={cn('h-8 w-20 rounded', skeletonClass)} />
      </div>
    </div>
  );
}

/**
 * List skeleton
 */
export function ListSkeleton({
  items = 5,
  animate = true,
  className,
}: {
  items?: number;
  animate?: boolean;
  className?: string;
}) {
  const skeletonClass = cn(
    'rounded',
    animate ? 'animate-pulse' : '',
    'bg-gray-200 dark:bg-gray-700'
  );

  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: items }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800"
        >
          <div className={cn('h-8 w-8 rounded-full', skeletonClass)} />
          <div className="flex-1 space-y-2">
            <div className={cn('h-4 w-1/3', skeletonClass)} />
            <div className={cn('h-3 w-2/3', skeletonClass)} />
          </div>
          <div className={cn('h-6 w-16 rounded', skeletonClass)} />
        </div>
      ))}
    </div>
  );
}

export default TableSkeleton;
