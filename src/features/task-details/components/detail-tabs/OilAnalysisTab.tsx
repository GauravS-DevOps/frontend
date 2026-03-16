import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { OilAnalysis } from '@/types/task.types';

// ============================================================================
// TYPES
// ============================================================================

interface OilAnalysisTabProps {
  data: OilAnalysis;
}

interface OilDataItem {
  label: string;
  badgeClass: string;
  icon: string;
  displayValue: string;
  testId: string;
}

// ============================================================================
// HELPERS
// ============================================================================

const LEVEL_CONFIG: Record<string, { className: string; icon: string }> = {
  high: { className: 'bg-green-100 text-green-800', icon: '🟢' },
  medium: { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
  low: { className: 'bg-orange-100 text-orange-800', icon: '🟠' },
  critical: { className: 'bg-red-100 text-red-800', icon: '🔴' },
};

const COLOR_CONFIG: Record<string, { className: string; icon: string }> = {
  clear: { className: 'bg-green-100 text-green-800', icon: '🟢' },
  dark: { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
  cloudy: { className: 'bg-orange-100 text-orange-800', icon: '🟠' },
  black: { className: 'bg-red-100 text-red-800', icon: '🔴' },
};

const boolBadge = (val: boolean) =>
  val
    ? { className: 'bg-green-100 text-green-800', text: '✅ Yes' }
    : { className: 'bg-gray-100 text-gray-800', text: '❌ No' };

const safeLookup = (
  config: Record<string, { className: string; icon: string }>,
  key: string,
  fallbackKey = 'medium'
) => config[key] ?? config[fallbackKey] ?? { className: 'bg-gray-100 text-gray-800', icon: '⚪' };

// ============================================================================
// COMPONENT
// ============================================================================

export function OilAnalysisTab({ data }: OilAnalysisTabProps) {
  const sampleBadge = boolBadge(data.sampleTaken);
  const toppedBadge = boolBadge(data.isToppedUp);
  const level = safeLookup(LEVEL_CONFIG, data.oilLevel);
  const color = safeLookup(COLOR_CONFIG, data.oilColor, 'dark');
  const clarity = data.oilClarity === 'transparent'
    ? { className: 'bg-green-100 text-green-800', icon: '🟢' }
    : { className: 'bg-yellow-100 text-yellow-800', icon: '🟡' };

  const items: OilDataItem[] = [
    { label: 'Sample Taken', badgeClass: sampleBadge.className, icon: '', displayValue: sampleBadge.text, testId: 'sample-taken-badge' },
    { label: 'Oil Level', badgeClass: level.className, icon: level.icon, displayValue: data.oilLevel, testId: 'oil-level-badge' },
    { label: 'Oil Color', badgeClass: color.className, icon: color.icon, displayValue: data.oilColor, testId: 'oil-color-badge' },
    { label: 'Oil Clarity', badgeClass: clarity.className, icon: clarity.icon, displayValue: data.oilClarity, testId: 'oil-clarity-badge' },
    { label: 'Topped Up?', badgeClass: toppedBadge.className, icon: '', displayValue: toppedBadge.text, testId: 'topped-up-badge' },
  ];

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
                {item.icon ? `${item.icon} ` : ''}{item.displayValue}
              </Badge>
            </div>
          ))}

          {/* Lab Reference (conditional) */}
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