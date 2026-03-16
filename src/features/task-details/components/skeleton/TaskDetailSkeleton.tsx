import type { SkeletonProps, MessageModalProps } from '../../taskDetail.types';

import { HeaderSkeleton } from './parts/HeaderSkeleton';
import { TaskCardSkeleton } from './parts/TaskCardSkeleton';
import { TabsSkeleton } from './parts/TabsSkeleton';
import { InspectionCardSkeleton } from './parts/InspectionCardSkeleton';
import { WorkLogSkeleton } from './parts/WorkLogSkeleton';
import { SparePartsSkeleton } from './parts/SparePartsSkeleton';
import { MessageModal } from './MessageModal';

// ============================================================================
// TYPES
// ============================================================================

interface TaskDetailSkeletonProps extends SkeletonProps {
  showSkeletonBehind: boolean;
  messageModalProps: MessageModalProps;
}

// ============================================================================
// COMPONENT
// ============================================================================

export function TaskDetailSkeleton({
  enableAnimation,
  animationSpeed,
  showSkeletonBehind,
  messageModalProps,
}: TaskDetailSkeletonProps) {
  const skeletonProps: SkeletonProps = { enableAnimation, animationSpeed };
  const showOverlay = messageModalProps.showMessage;

  return (
    <div className="relative">
      {/* Skeleton Body */}
      <div
        className={`space-y-6 transition-all duration-300 ${
          showOverlay && showSkeletonBehind ? 'opacity-30 pointer-events-none blur-sm' : ''
        } ${showOverlay && !showSkeletonBehind ? 'hidden' : ''}`}
      >
        <HeaderSkeleton {...skeletonProps} />
        <TaskCardSkeleton {...skeletonProps} />
        <TabsSkeleton {...skeletonProps} />
        <InspectionCardSkeleton {...skeletonProps} />
        <WorkLogSkeleton {...skeletonProps} />
        <SparePartsSkeleton {...skeletonProps} />
      </div>

      {/* Message Modal Overlay */}
      <MessageModal {...messageModalProps} />
    </div>
  );
}

export default TaskDetailSkeleton;