import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { VisualInspection } from '@/types/task.types';

// ============================================================================
// TYPES
// ============================================================================

interface VisualInspectionTabProps {
  data: VisualInspection;
}

interface InspectionItem {
  label: string;
  value: string;
  status: 'good' | 'warning' | 'bad';
  testId: string;
}

// ============================================================================
// HELPERS
// ============================================================================

const STATUS_STYLES = {
  good: { className: 'bg-green-100 text-green-800', icon: '🟢' },
  warning: { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
  bad: { className: 'bg-red-100 text-red-800', icon: '🔴' },
} as const;

function getConditionStatus(
  value: string,
  goodValues: string[]
): 'good' | 'warning' | 'bad' {
  if (goodValues.includes(value)) return 'good';
  if (['minor', 'moderate'].includes(value)) return 'warning';
  return 'bad';
}

// ============================================================================
// COMPONENT
// ============================================================================

export function VisualInspectionTab({ data }: VisualInspectionTabProps) {
  // Resolve "rusting" vs "rustingDamage" (API compat)
  const rustingValue = data.rustingDamage ?? data.rusting ?? 'none';

  const inspectionItems: InspectionItem[] = [
    {
      label: 'Oil Leakage',
      value: data.oilLeakage ? 'Yes' : 'No',
      status: data.oilLeakage ? 'bad' : 'good',
      testId: 'oil-leakage-badge',
    },
    {
      label: 'Rusting / Damage',
      value: rustingValue,
      status: getConditionStatus(rustingValue, ['none']),
      testId: 'rusting-damage-badge',
    },
    {
      label: 'Bushing Condition',
      value: data.bushingCondition,
      status: getConditionStatus(data.bushingCondition, ['intact']),
      testId: 'bushing-condition-badge',
    },
    {
      label: 'Earthing Condition',
      value: data.earthingCondition,
      status: getConditionStatus(data.earthingCondition, ['connected']),
      testId: 'earthing-condition-badge',
    },
    {
      label: 'Silica Gel Color',
      value: data.silicaGelColor,
      status: getConditionStatus(data.silicaGelColor, ['blue']),
      testId: 'silica-gel-color-badge',
    },
    {
      label: 'Body Heat',
      value: data.bodyHeat,
      status: getConditionStatus(data.bodyHeat, ['normal']),
      testId: 'body-heat-badge',
    },
  ];

  return (
    <Card data-testid="visual-inspection-tab">
      <CardHeader>
        <CardTitle>Visual Inspection Results</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Inspection Grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6"
          data-testid="visual-inspection-grid"
        >
          {inspectionItems.map((item) => {
            const style = STATUS_STYLES[item.status];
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

        {/* Remarks */}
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