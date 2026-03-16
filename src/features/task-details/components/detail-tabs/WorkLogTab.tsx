import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import dayjs from '@/lib/dayjs';

import { WorkLogEntry } from '@/types/task.types';

// ============================================================================
// TYPES
// ============================================================================

interface WorkLogTabProps {
  data: WorkLogEntry[];
}

// ============================================================================
// HELPERS
// ============================================================================

const formatActionType = (type: string): string =>
  type.charAt(0).toUpperCase() + type.slice(1);

const getStatusBadge = (status: string) =>
  status === 'completed'
    ? { className: 'bg-green-100 text-green-800', label: 'Completed' }
    : { className: 'bg-yellow-100 text-yellow-800', label: 'Pending Follow-up' };

// ============================================================================
// COMPONENT
// ============================================================================

export function WorkLogTab({ data }: WorkLogTabProps) {
  if (data.length === 0) {
    return (
      <Card data-testid="work-log-tab">
        <CardHeader><CardTitle>Work Log</CardTitle></CardHeader>
        <CardContent>
          <div className="text-center py-8" data-testid="work-log-empty">
            <p className="text-muted-foreground">No work log entries recorded.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="work-log-tab">
      <CardHeader>
        <CardTitle>Work Log ({data.length} entries)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4" data-testid="work-log-list">
          {data.map((log, index) => {
            const statusBadge = getStatusBadge(log.status as string);
            const hasPhotos = log.photoBeforeUrl || log.photoAfterUrl;

            return (
              <motion.div
                key={log._id || log.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-border rounded-lg p-4"
                data-testid={`work-log-entry-${index}`}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <Badge className="capitalize" data-testid={`work-log-action-type-${index}`}>
                    {formatActionType(log.actionType as string)}
                  </Badge>
                  <span className="text-sm text-muted-foreground" data-testid={`work-log-date-${index}`}>
                    {log.createdAt
                      ? dayjs(log.createdAt).format('DD MMM YYYY HH:mm')
                      : 'N/A'}
                  </span>
                </div>

                {/* Description */}
                <p className="text-foreground mb-2" data-testid={`work-log-description-${index}`}>
                  {log.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                  <span data-testid={`work-log-hours-${index}`}>
                    Man Hours: {log.manHours}
                  </span>
                  <span className="flex items-center gap-1">
                    Status:
                    <Badge className={`ml-1 ${statusBadge.className}`} data-testid={`work-log-status-${index}`}>
                      {statusBadge.label}
                    </Badge>
                  </span>
                </div>

                {/* Photos */}
                {hasPhotos && (
                  <div className="grid grid-cols-2 gap-4 mt-4" data-testid={`work-log-photos-${index}`}>
                    {log.photoBeforeUrl && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Before</p>
                        <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                          <img
                            src={log.photoBeforeUrl}
                            alt="Before"
                            className="w-full h-full object-cover"
                            data-testid={`work-log-photo-before-${index}`}
                          />
                        </div>
                      </div>
                    )}
                    {log.photoAfterUrl && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">After</p>
                        <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                          <img
                            src={log.photoAfterUrl}
                            alt="After"
                            className="w-full h-full object-cover"
                            data-testid={`work-log-photo-after-${index}`}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export default WorkLogTab;