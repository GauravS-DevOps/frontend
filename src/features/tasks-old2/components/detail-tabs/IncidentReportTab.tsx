import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';
import { IncidentReport } from '../../tasks.types';

interface IncidentReportTabProps {
  data: IncidentReport;
}

export function IncidentReportTab({ data }: IncidentReportTabProps) {
  const getSeverityBadge = (severity?: string) => {
    const config = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800'
    };
    return config[severity as keyof typeof config] || config.low;
  };

  const getIncidentTypeLabel = (type?: string) => {
    const labels: Record<string, string> = {
      fire: '🔥 Fire',
      theft: '🔓 Theft',
      vandalism: '💥 Vandalism',
      animal: '🐒 Animal',
      explosion: '💣 Explosion'
    };
    return labels[type || ''] || type;
  };

  if (!data.hasIncident) {
    return (
      <Card data-testid="incident-report-tab">
        <CardHeader>
          <CardTitle>Incident Report</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8" data-testid="no-incident-message">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <p className="text-lg font-medium text-foreground">No Incident Reported</p>
            <p className="text-muted-foreground">This task was completed without any incidents.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="incident-report-tab">
      <CardHeader>
        <CardTitle>Incident Report</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div 
            className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg"
            data-testid="incident-alert"
          >
            <p className="text-red-800 dark:text-red-300 font-medium">
              ⚠️ Incident Reported
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Incident Type</p>
              <p 
                className="font-medium text-foreground"
                data-testid="incident-type"
              >
                {getIncidentTypeLabel(data.incidentType)}
              </p>
            </div>
            
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Severity</p>
              <Badge 
                className={getSeverityBadge(data.severity)}
                data-testid="incident-severity"
              >
                {data.severity?.toUpperCase()}
              </Badge>
            </div>
          </div>

          {data.description && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Description</p>
              <p 
                className="text-foreground"
                data-testid="incident-description"
              >
                {data.description}
              </p>
            </div>
          )}

          {data.immediateAction && (
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-1">
                Immediate Action Taken
              </p>
              <p 
                className="text-blue-700 dark:text-blue-400"
                data-testid="incident-immediate-action"
              >
                {data.immediateAction}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}