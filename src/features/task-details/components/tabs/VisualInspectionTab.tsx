import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import type { VisualInspection } from '../../taskDetail.types';
import { buildInspectionItems } from '../../taskDetail.utils';
import { CONDITION_STATUS_STYLES } from '../../taskDetail.config';

// ============================================================================
// COMPONENT
// ============================================================================

export function VisualInspectionTab({ data }: { data: VisualInspection }) {
  const inspectionItems = buildInspectionItems(data);

  return (
    <Card data-testid="visual-inspection-tab">
      <CardHeader>
        <CardTitle>Visual Inspection Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6"
          data-testid="visual-inspection-grid"
        >
          {inspectionItems.map((item) => {
            const style = CONDITION_STATUS_STYLES[item.status];
            return (
              <div
                key={item.testId}
                className="flex items-center justify-between p-3 bg-muted rounded-lg"
                data-testid={`visual-item-${item.testId}`}
              >
                <span className="text-foreground">{item.label}</span>
                <Badge className={style.className} data-testid={item.testId}>
                  {style.icon} {item.value}
                </Badge>
              </div>
            );
          })}
        </div>

        {data.remarks && (
          <div className="bg-muted p-4 rounded-lg" data-testid="visual-inspection-remarks-section">
            <p className="text-sm font-medium text-foreground mb-1">Remarks</p>
            <p className="text-muted-foreground" data-testid="visual-inspection-remarks">
              {data.remarks}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default VisualInspectionTab;