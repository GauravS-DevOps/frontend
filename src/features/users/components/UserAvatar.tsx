// features/users/components/UserAvatar.tsx

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { getUserInitials } from '../users.utils';

interface UserAvatarProps {
  name: string;
  avatar?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  testId?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

export const UserAvatar = memo(function UserAvatar({
  name,
  avatar,
  size = 'md',
  className,
  testId,
}: UserAvatarProps) {
  const initials = getUserInitials(name);

  if (avatar) {
    return (
      <img
        src={avatar}
        alt={name}
        className={cn(
          'rounded-full object-cover',
          sizeClasses[size],
          className
        )}
        data-testid={testId}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold',
        sizeClasses[size],
        className
      )}
      data-testid={testId}
      title={name}
    >
      {initials}
    </div>
  );
});

export default UserAvatar;