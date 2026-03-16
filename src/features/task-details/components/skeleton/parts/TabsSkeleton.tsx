import { Card, CardHeader, CardContent } from '@/components/ui/card';
import type { SkeletonProps } from '../../../taskDetail.types';
import { resolveAnimationClass } from '../../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function TabsSkeleton({ enableAnimation, animationSpeed }: SkeletonProps) {
  const anim = resolveAnimationClass(enableAnimation, animationSpeed);

  return (
    <div className="space-y-4">
      {/* Tab Bar */}
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg grid grid-cols-8 w-full max-w-4xl gap-1 p-1">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`bg-gray-200 dark:bg-gray-700 rounded h-10 ${anim}`}
            style={{ animationDelay: enableAnimation ? `${i * 50}ms` : '0ms' }}
          />
        ))}
      </div>

      {/* Tab Content */}
      <Card className="border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <div className={`bg-gray-200 dark:bg-gray-700 rounded h-6 w-40 ${anim}`} />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-28 ${anim}`} />
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-5 w-36 ${anim}`} />
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-24 ${anim}`} />
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-full ${anim}`} />
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-3/4 ${anim}`} />
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-1/2 ${anim}`} />
          </div>
          <div className="space-y-4">
            <div className={`bg-gray-200 dark:bg-gray-700 rounded h-5 w-20 ${anim}`} />
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600 ${anim}`} />
                <div className="space-y-1">
                  <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-20 ${anim}`} />
                  <div className={`bg-gray-200 dark:bg-gray-700 rounded h-3 w-32 ${anim}`} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default TabsSkeleton;