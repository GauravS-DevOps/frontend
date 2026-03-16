import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import type { TaskAsset } from '../../taskDetail.types';
import { formatStatus, getHealthScoreColor } from '../../taskDetail.utils';
import { ASSET_STATUS_STYLES } from '../../taskDetail.config';

// ============================================================================
// COMPONENT
// ============================================================================

export function AssetInfoTab({ data }: { data: TaskAsset | null }) {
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
          {fields.map((field) => (
            <div key={field.testId}>
              <p className="text-sm text-muted-foreground">{field.label}</p>
              <p className="font-medium text-foreground" data-testid={field.testId}>{field.value}</p>
            </div>
          ))}

          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <Badge
              className={ASSET_STATUS_STYLES[data.status] ?? ASSET_STATUS_STYLES.active}
              data-testid="asset-status"
            >
              {formatStatus(data.status)}
            </Badge>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Health Score</p>
            <p className={`font-medium ${getHealthScoreColor(data.healthScore)}`} data-testid="asset-health-score">
              {data.healthScore}%
            </p>
          </div>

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