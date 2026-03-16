import { Card, CardHeader, CardContent } from '@/components/ui/card';
import type { SkeletonProps } from '../../../taskDetail.types';
import { resolveAnimationClass } from '../../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function SparePartsSkeleton({ enableAnimation, animationSpeed }: SkeletonProps) {
  const anim = resolveAnimationClass(enableAnimation, animationSpeed);

  return (
    <Card className="border border-gray-200 dark:border-gray-700">
      <CardHeader>
        <div className={`bg-gray-200 dark:bg-gray-700 rounded h-6 w-36 ${anim}`} />
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="grid grid-cols-6 gap-4 p-3 border-b border-gray-200 dark:border-gray-700">
            {[4, 24, 16, 12, 20, 16].map((w, i) => (
              <div key={i} className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-${w} ${anim}`} />
            ))}
          </div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="grid grid-cols-6 gap-4 p-3 border-b border-gray-100 dark:border-gray-800">
              {[4, 28, 20, 12, 24, 20].map((w, j) => (
                <div key={j} className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-${w} ${anim}`} />
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default SparePartsSkeleton;