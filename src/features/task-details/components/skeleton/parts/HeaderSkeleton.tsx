import type { SkeletonProps } from '../../../taskDetail.types';
import { resolveAnimationClass } from '../../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function HeaderSkeleton({ enableAnimation, animationSpeed }: SkeletonProps) {
  const anim = resolveAnimationClass(enableAnimation, animationSpeed);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-2">
        <div className={`bg-gray-200 dark:bg-gray-700 rounded h-8 w-80 ${anim}`} />
        <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-48 ${anim}`} />
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`bg-gray-200 dark:bg-gray-700 rounded h-10 w-28 ${anim}`}
            style={{ animationDelay: enableAnimation ? `${i * 100}ms` : '0ms' }}
          />
        ))}
      </div>
    </div>
  );
}

export default HeaderSkeleton;