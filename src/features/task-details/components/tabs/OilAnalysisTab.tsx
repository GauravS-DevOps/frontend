import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import type { OilAnalysis } from '../../taskDetail.types';
import { buildOilAnalysisItems } from '../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function OilAnalysisTab({ data }: { data: OilAnalysis }) {
  const items = buildOilAnalysisItems(data);

  return (
    <Card data-testid="oil-analysis-tab">
      <CardHeader>
        <CardTitle>Oil Analysis Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4" data-testid="oil-analysis-grid">
          {items.map((item) => (
            <div
              key={item.testId}
              className="flex items-center justify-between p-3 bg-muted rounded-lg"
              data-testid={`oil-item-${item.testId}`}
            >
              <span className="text-foreground">{item.label}</span>
              <Badge className={item.badgeClass} data-testid={item.testId}>
                {item.icon ? `${item.icon} ` : ''}
                {item.displayValue}
              </Badge>
            </div>
          ))}

          {data.labReferenceNumber && (
            <div
              className="flex items-center justify-between p-3 bg-muted rounded-lg"
              data-testid="oil-item-lab-ref"
            >
              <span className="text-foreground">Lab Ref #</span>
              <span className="font-medium text-foreground" data-testid="lab-reference-number">
                {data.labReferenceNumber}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default OilAnalysisTab;