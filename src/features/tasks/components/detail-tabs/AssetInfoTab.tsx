import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TaskAsset } from '../../tasks.skip.types';

interface AssetInfoTabProps {
  data: TaskAsset | null;
}

export function AssetInfoTab({ data }: AssetInfoTabProps) {
  if (!data) {
    return (
      <Card data-testid="asset-info-tab">
        <CardHeader>
          <CardTitle>Asset Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">Asset information not available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getStatusBadge = (status: string) => {
    const config: Record<string, string> = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      under_maintenance: 'bg-yellow-100 text-yellow-800',
      decommissioned: 'bg-red-100 text-red-800'
    };
    return config[status] || config.active;
  };

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <Card data-testid="asset-info-tab">
      <CardHeader>
        <CardTitle>Asset Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Asset Code</p>
            <p 
              className="font-medium text-foreground"
              data-testid="asset-code"
            >
              {data.assetCode}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground">Name</p>
            <p 
              className="font-medium text-foreground"
              data-testid="asset-name"
            >
              {data.name}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground">Capacity</p>
            <p 
              className="font-medium text-foreground"
              data-testid="asset-capacity"
            >
              {data.capacity}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground">Manufacturer</p>
            <p 
              className="font-medium text-foreground"
              data-testid="asset-manufacturer"
            >
              {data.manufacturerName}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <Badge 
              className={getStatusBadge(data.status)}
              data-testid="asset-status"
            >
              {data.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Badge>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground">Health Score</p>
            <p 
              className={`font-medium ${getHealthScoreColor(data.healthScore)}`}
              data-testid="asset-health-score"
            >
              {data.healthScore}%
            </p>
          </div>
          
          <div className="col-span-2 md:col-span-3">
            <p className="text-sm text-muted-foreground">Location</p>
            <p 
              className="font-medium text-foreground"
              data-testid="asset-location"
            >
              {data.locationAddress}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}