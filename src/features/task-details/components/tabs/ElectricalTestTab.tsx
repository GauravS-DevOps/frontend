import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import type { ElectricalTest } from '../../taskDetail.types';
import { buildElectricalTestParams } from '../../taskDetail.utils';

// ============================================================================
// COMPONENT
// ============================================================================

export function ElectricalTestTab({ data }: { data: ElectricalTest }) {
  const testResults = buildElectricalTestParams(data);

  return (
    <Card data-testid="electrical-test-tab">
      <CardHeader>
        <CardTitle>Electrical Test Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto" data-testid="electrical-test-table">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 text-foreground">Test Parameter</th>
                <th className="text-left p-3 text-foreground">Value</th>
                <th className="text-left p-3 text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {testResults.map((test, index) => (
                <tr
                  key={test.label}
                  className="border-b border-border"
                  data-testid={`electrical-row-${index}`}
                >
                  <td className="p-3 text-foreground">{test.label}</td>
                  <td className="p-3 text-foreground" data-testid={`electrical-value-${index}`}>
                    {test.value}
                  </td>
                  <td className="p-3">
                    <Badge
                      className={
                        test.status === 'normal'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }
                      data-testid={`electrical-status-${index}`}
                    >
                      {test.status === 'normal' ? '🟢 Normal' : '🟡 Acceptable'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data.notes && (
          <div className="mt-4 bg-muted p-4 rounded-lg" data-testid="electrical-test-notes-section">
            <p className="text-sm font-medium text-foreground mb-1">Notes</p>
            <p className="text-muted-foreground" data-testid="electrical-test-notes">
              {data.notes}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default ElectricalTestTab;