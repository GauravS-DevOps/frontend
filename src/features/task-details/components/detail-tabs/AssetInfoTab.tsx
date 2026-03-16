import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { TaskAsset } from '@/types/task.types';

// ============================================================================
// TYPES
// ============================================================================

interface AssetInfoTabProps {
  data: TaskAsset | null;
}

// ============================================================================
// HELPERS
// ============================================================================

const STATUS_BADGE_STYLES: Record<string, string> = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
  under_maintenance: 'bg-yellow-100 text-yellow-800',
  decommissioned: 'bg-red-100 text-red-800',
};

const getHealthScoreColor = (score: number): string => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  if (score >= 40) return 'text-orange-600';
  return 'text-red-600';
};

const formatStatus = (status: string): string =>
  status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

// ============================================================================
// COMPONENT
// ============================================================================

export function AssetInfoTab({ data }: AssetInfoTabProps) {
  if (!data) {
    return (
      <Card data-testid="asset-info-tab">
        <CardHeader><CardTitle>Asset Information</CardTitle></CardHeader>
        <CardContent>
          <div className="text-center py-8" data-testid="asset-info-empty">
            <p className="text-muted-foreground">Asset information not available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const fields = [
    { label: 'Asset Code', value: data.assetCode, testId: 'asset-code' },
    { label: 'Name', value: data.name, testId: 'asset-name' },
    { label: 'Capacity', value: data.capacity, testId: 'asset-capacity' },
    { label: 'Manufacturer', value: data.manufacturerName, testId: 'asset-manufacturer' },
  ];

  return (
    <Card data-testid="asset-info-tab">
      <CardHeader><CardTitle>Asset Information</CardTitle></CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4" data-testid="asset-info-grid">
          {/* Text fields */}
          {fields.map((field) => (
            <div key={field.testId}>
              <p className="text-sm text-muted-foreground">{field.label}</p>
              <p className="font-medium text-foreground" data-testid={field.testId}>
                {field.value}
              </p>
            </div>
          ))}

          {/* Status Badge */}
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <Badge
              className={STATUS_BADGE_STYLES[data.status] ?? STATUS_BADGE_STYLES.active}
              data-testid="asset-status"
            >
              {formatStatus(data.status)}
            </Badge>
          </div>

          {/* Health Score */}
          <div>
            <p className="text-sm text-muted-foreground">Health Score</p>
            <p
              className={`font-medium ${getHealthScoreColor(data.healthScore)}`}
              data-testid="asset-health-score"
            >
              {data.healthScore}%
            </p>
          </div>

          {/* Location (full width) */}
          <div className="col-span-2 md:col-span-3">
            <p className="text-sm text-muted-foreground">Location</p>
            <p className="font-medium text-foreground" data-testid="asset-location">
              {data.locationAddress}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default AssetInfoTab;