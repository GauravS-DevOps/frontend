import { Card, CardContent } from '@/components/ui/card';
import type { SkeletonProps } from '../../../taskDetail.types';
import { resolveAnimationClass } from '../../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function TaskCardSkeleton({ enableAnimation, animationSpeed }: SkeletonProps) {
  const anim = resolveAnimationClass(enableAnimation, animationSpeed);

  return (
    <Card className="border border-gray-200 dark:border-gray-700">
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-20 ${anim}`} />
              <div className={`bg-gray-200 dark:bg-gray-700 rounded h-5 w-36 ${anim}`} />
              <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-24 ${anim}`} />
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-4 flex-wrap">
          <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-24 ${anim}`} />
          <div className="flex items-center gap-2">
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-20 ${anim}`} />
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-4 ${anim}`} />
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-20 ${anim}`} />
          </div>
          <div className={`bg-gray-200 dark:bg-gray-700 rounded-full h-6 w-32 ${anim}`} />
        </div>
      </CardContent>
    </Card>
  );
}

export default TaskCardSkeleton;