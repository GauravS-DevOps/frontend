import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { OilAnalysis } from '../../tasks.types';

interface OilAnalysisTabProps {
  data: OilAnalysis;
}

export function OilAnalysisTab({ data }: OilAnalysisTabProps) {
  const getOilLevelBadge = (level: string) => {
    const config = {
      high: { class: 'bg-green-100 text-green-800', icon: '🟢' },
      medium: { class: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
      low: { class: 'bg-orange-100 text-orange-800', icon: '🟠' },
      critical: { class: 'bg-red-100 text-red-800', icon: '🔴' }
    };
    return config[level as keyof typeof config] || config.medium;
  };

  const getOilColorBadge = (color: string) => {
    const config = {
      clear: { class: 'bg-green-100 text-green-800', icon: '🟢' },
      dark: { class: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
      cloudy: { class: 'bg-orange-100 text-orange-800', icon: '🟠' },
      black: { class: 'bg-red-100 text-red-800', icon: '🔴' }
    };
    return config[color as keyof typeof config] || config.dark;
  };

  return (
    <Card data-testid="oil-analysis-tab">
      <CardHeader>
        <CardTitle>Oil Analysis Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Sample Taken</span>
            <Badge 
              className={data.sampleTaken ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
              data-testid="sample-taken-badge"
            >
              {data.sampleTaken ? '✅ Yes' : '❌ No'}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Oil Level</span>
            <Badge 
              className={getOilLevelBadge(data.oilLevel).class}
              data-testid="oil-level-badge"
            >
              {getOilLevelBadge(data.oilLevel).icon} {data.oilLevel}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Oil Color</span>
            <Badge 
              className={getOilColorBadge(data.oilColor).class}
              data-testid="oil-color-badge"
            >
              {getOilColorBadge(data.oilColor).icon} {data.oilColor}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Oil Clarity</span>
            <Badge 
              className={data.oilClarity === 'transparent' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
              data-testid="oil-clarity-badge"
            >
              {data.oilClarity === 'transparent' ? '🟢' : '🟡'} {data.oilClarity}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-foreground">Topped Up?</span>
            <Badge 
              className={data.isToppedUp ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
              data-testid="topped-up-badge"
            >
              {data.isToppedUp ? '✅ Yes' : '❌ No'}
            </Badge>
          </div>
          
          {data.labReferenceNumber && (
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <span className="text-foreground">Lab Ref #</span>
              <span 
                className="font-medium text-foreground"
                data-testid="lab-reference-number"
              >
                {data.labReferenceNumber}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}