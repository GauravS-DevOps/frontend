// features/staff/components/StaffDetailHeader.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Star, Phone, ClipboardList, Trophy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Staff } from '../staff.types';
import { getOnlineStatusConfig, getInitials, calculateLevel } from '../staff.utils';
import { cn } from '@/lib/utils';

interface StaffDetailHeaderProps {
  staff: Staff;
  onAssignTask: () => void;
  onContact: () => void;
  loading?: boolean;
}

export const StaffDetailHeader = memo(function StaffDetailHeader({
  staff,
  onAssignTask,
  onContact,
  loading = false,
}: StaffDetailHeaderProps) {
  const statusConfig = getOnlineStatusConfig(staff.onlineStatus);
  const level = calculateLevel(staff.points);

  if (loading) {
    return (
      <Card data-testid="staff-detail-header-skeleton">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6 animate-pulse">
            <div className="w-24 h-24 rounded-full bg-muted" />
            <div className="flex-1 space-y-3">
              <div className="h-6 bg-muted rounded w-48" />
              <div className="h-4 bg-muted rounded w-32" />
              <div className="h-4 bg-muted rounded w-64" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card data-testid="staff-detail-header">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <Avatar className="h-24 w-24" data-testid="staff-detail-avatar">
              <AvatarImage src={staff.avatar} />
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                {getInitials(staff.name)}
              </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="flex-1">
              {/* Name & Status */}
              <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                <h1
                  className="text-2xl font-bold"
                  data-testid="staff-detail-name"
                >
                  {staff.name}
                </h1>
                <span
                  className="text-muted-foreground"
                  data-testid="staff-detail-code"
                >
                  ({staff.employeeCode})
                </span>
                <Badge
                  variant="outline"
                  className={cn('text-sm', statusConfig.className)}
                  data-testid="staff-detail-status"
                >
                  {statusConfig.label}
                </Badge>
              </div>

              {/* Meta Info */}
              <div
                className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3"
                data-testid="staff-detail-meta"
              >
                <span>Role: {staff.role}</span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {staff.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Trophy className="h-4 w-4 text-primary" />
                  Level {level}
                </span>
              </div>

              {/* Location & Contact */}
              <div
                className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4"
                data-testid="staff-detail-location"
              >
                <span>Zone: {staff.zoneName}</span>
                <span>Circle: {staff.circleName}</span>
                <span className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  {staff.phone}
                </span>
              </div>

              {/* Stats */}
              <div
                className="flex flex-wrap items-center gap-4 text-sm"
                data-testid="staff-detail-stats"
              >
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Total Points:</span>
                  <span className="font-bold text-primary">
                    {staff.points.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Tasks Lifetime:</span>
                  <span className="font-bold">{staff.tasksDoneLifetime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">This Month:</span>
                  <span className="font-bold">{staff.tasksDoneThisMonth}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                className="gap-2"
                onClick={onAssignTask}
                data-testid="staff-detail-assign-btn"
              >
                <ClipboardList className="h-4 w-4" />
                Assign Task
              </Button>
              <Button
                variant="outline"
                className="gap-2"
                onClick={onContact}
                data-testid="staff-detail-contact-btn"
              >
                <Phone className="h-4 w-4" />
                Contact
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

export default StaffDetailHeader;