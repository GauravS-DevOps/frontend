// features/staff/components/StaffCard.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Star, Phone, ClipboardList, MapPin, Trophy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Staff } from '../staff.types';
import { getOnlineStatusConfig, getInitials, calculateLevel } from '../staff.utils';
import { cn } from '@/lib/utils';

interface StaffCardProps {
  staff: Staff;
  index: number;
  onView: (staff: Staff) => void;
  onAssignTask: (staff: Staff) => void;
  onContact?: (staff: Staff) => void;
  className?: string;
}

export const StaffCard = memo(function StaffCard({
  staff,
  index,
  onView,
  onAssignTask,
  onContact,
  className,
}: StaffCardProps) {
  const statusConfig = getOnlineStatusConfig(staff.onlineStatus);
  const level = calculateLevel(staff.points);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card
        className={cn(
          'hover:shadow-md transition-shadow cursor-pointer',
          className
        )}
        onClick={() => onView(staff)}
        data-testid={`staff-card-${staff._id}`}
      >
        <CardContent className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={staff.avatar} />
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {getInitials(staff.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3
                  className="font-semibold text-foreground"
                  data-testid={`staff-card-name-${staff._id}`}
                >
                  {staff.name}
                </h3>
                <p
                  className="text-xs text-muted-foreground font-mono"
                  data-testid={`staff-card-code-${staff._id}`}
                >
                  {staff.employeeCode}
                </p>
              </div>
            </div>
            <Badge
              variant="outline"
              className={cn('text-xs', statusConfig.className)}
              data-testid={`staff-card-status-${staff._id}`}
            >
              {statusConfig.icon} {statusConfig.label}
            </Badge>
          </div>

          {/* Info */}
          <div className="space-y-2 mb-4">
            <div
              className="flex items-center gap-2 text-sm text-muted-foreground"
              data-testid={`staff-card-zone-${staff._id}`}
            >
              <MapPin className="h-4 w-4" />
              <span>
                {staff.zoneName} / {staff.circleName}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div
                className="flex items-center gap-1"
                data-testid={`staff-card-rating-${staff._id}`}
              >
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{staff.rating}</span>
              </div>
              <div
                className="flex items-center gap-1 text-sm"
                data-testid={`staff-card-level-${staff._id}`}
              >
                <Trophy className="h-4 w-4 text-primary" />
                <span>Level {level}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mb-4 text-center">
            <div
              className="p-2 bg-muted/50 rounded-lg"
              data-testid={`staff-card-tasks-month-${staff._id}`}
            >
              <p className="text-lg font-bold text-foreground">
                {staff.tasksDoneThisMonth}
              </p>
              <p className="text-xs text-muted-foreground">This Month</p>
            </div>
            <div
              className="p-2 bg-muted/50 rounded-lg"
              data-testid={`staff-card-tasks-total-${staff._id}`}
            >
              <p className="text-lg font-bold text-foreground">
                {staff.tasksDoneLifetime}
              </p>
              <p className="text-xs text-muted-foreground">Lifetime</p>
            </div>
            <div
              className="p-2 bg-muted/50 rounded-lg"
              data-testid={`staff-card-points-${staff._id}`}
            >
              <p className="text-lg font-bold text-primary">
                {staff.points.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Points</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1 gap-1"
              onClick={(e) => {
                e.stopPropagation();
                onAssignTask(staff);
              }}
              data-testid={`staff-card-assign-btn-${staff._id}`}
            >
              <ClipboardList className="h-4 w-4" />
              Assign Task
            </Button>
            {onContact && (
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  onContact(staff);
                }}
                data-testid={`staff-card-contact-btn-${staff._id}`}
              >
                <Phone className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

export default StaffCard;