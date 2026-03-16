import { motion } from 'framer-motion';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import type { SkeletonProps } from '../../../taskDetail.types';
import { resolveAnimationClass } from '../../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function WorkLogSkeleton({ enableAnimation, animationSpeed }: SkeletonProps) {
  const anim = resolveAnimationClass(enableAnimation, animationSpeed);

  return (
    <Card className="border border-gray-200 dark:border-gray-700">
      <CardHeader>
        <div className={`bg-gray-200 dark:bg-gray-700 rounded h-6 w-24 ${anim}`} />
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
                <div className={`bg-gray-200 dark:bg-gray-700 rounded-full h-6 w-24 ${anim}`} />
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-32 ${anim}`} />
              </div>
              <div className="space-y-2 mb-3">
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-full ${anim}`} />
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-2/3 ${anim}`} />
              </div>
              <div className="flex items-center gap-4">
                <div className={`bg-gray-200 dark:bg-gray-700 rounded h-4 w-24 ${anim}`} />
                <div className={`bg-gray-200 dark:bg-gray-700 rounded-full h-6 w-20 ${anim}`} />
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default WorkLogSkeleton;