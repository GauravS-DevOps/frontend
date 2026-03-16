import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { ElectricalTest } from '@/types/task.types';

// ============================================================================
// TYPES
// ============================================================================

interface ElectricalTestTabProps {
  data: ElectricalTest;
}

interface TestParameter {
  label: string;
  value: string;
  status: 'normal' | 'warning';
}

// ============================================================================
// COMPONENT
// ============================================================================

export function ElectricalTestTab({ data }: ElectricalTestTabProps) {
  const testResults: TestParameter[] = [
    {
      label: 'IR Value (Primary)',
      value: `${data.irValuePrimary} MΩ`,
      status: data.irValuePrimary >= 500 ? 'normal' : 'warning',
    },
    {
      label: 'IR Value (Secondary)',
      value: `${data.irValueSecondary} MΩ`,
      status: data.irValueSecondary >= 500 ? 'normal' : 'warning',
    },
    {
      label: 'Winding Resistance',
      value: `${data.windingResistance} Ω`,
      status: 'normal',
    },
    {
      label: 'Voltage Ratio',
      value: `${data.voltageRatio}`,
      status: 'normal',
    },
    {
      label: 'Magnetic Balance',
      value: `${data.magneticBalance} A`,
      status: 'normal',
    },
    {
      label: 'Oil BDV',
      value: `${data.oilBDV} kV`,
      status: data.oilBDV >= 50 ? 'normal' : 'warning',
    },
  ];

  return (
    <Card data-testid="electrical-test-tab">
      <CardHeader>
        <CardTitle>Electrical Test Results</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Results Table */}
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

        {/* Notes */}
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