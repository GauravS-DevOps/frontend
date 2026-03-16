import { Card, CardHeader, CardContent } from '@/components/ui/card';
import type { SkeletonProps } from '../../../taskDetail.types';
import { resolveAnimationClass } from '../../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function InspectionCardSkeleton({ enableAnimation, animationSpeed }: SkeletonProps) {
  const anim = resolveAnimationClass(enableAnimation, animationSpeed);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Visual Inspection */}
      <Card className="border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <div className={`bg-gray-200 dark:bg-gray-700 rounded h-6 w-48 ${anim}`} />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-between p-3">
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-24 ${anim}`} />
                <div className={`bg-gray-200 dark:bg-gray-700 rounded-full h-6 w-16 ${anim}`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Electrical Test */}
      <Card className="border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <div className={`bg-gray-200 dark:bg-gray-700 rounded h-6 w-44 ${anim}`} />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200 dark:border-gray-700">
              <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-28 ${anim}`} />
              <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-16 ${anim}`} />
              <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-16 ${anim}`} />
            </div>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-32 ${anim}`} />
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-20 ${anim}`} />
                <div className={`bg-gray-200 dark:bg-gray-700 rounded-full h-6 w-20 ${anim}`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default InspectionCardSkeleton;