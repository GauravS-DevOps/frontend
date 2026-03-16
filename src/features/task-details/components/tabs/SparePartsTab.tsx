import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

import type { SparePartEntry } from '../../taskDetail.types';
import { formatText } from '../../taskDetail.utils';
import { SPARE_PARTS_COLUMNS } from '../../taskDetail.config';

// ============================================================================
// COMPONENT
// ============================================================================

export function SparePartsTab({ data }: { data: SparePartEntry[] }) {
  if (data.length === 0) {
    return (
      <Card data-testid="spare-parts-tab">
        <CardHeader><CardTitle>Spare Parts Used</CardTitle></CardHeader>
        <CardContent>
          <div className="text-center py-8" data-testid="spare-parts-empty">
            <p className="text-muted-foreground">No spare parts were used for this task.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="spare-parts-tab">
      <CardHeader>
        <CardTitle>Spare Parts Used ({data.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto" data-testid="spare-parts-table">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {SPARE_PARTS_COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    className="text-left p-3 text-foreground"
                    style={col.width ? { width: col.width } : undefined}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((part, index) => (
                <tr
                  key={part._id || part.id}
                  className="border-b border-border"
                  data-testid={`spare-part-row-${index}`}
                >
                  <td className="p-3 text-foreground">{index + 1}</td>
                  <td className="p-3 text-foreground" data-testid={`spare-part-name-${index}`}>
                    {part.partName}
                  </td>
                  <td className="p-3 text-foreground" data-testid={`spare-part-code-${index}`}>
                    {part.partCode}
                  </td>
                  <td className="p-3 text-foreground" data-testid={`spare-part-qty-${index}`}>
                    {part.quantity} {part.unit}
                  </td>
                  <td className="p-3 text-foreground capitalize" data-testid={`spare-part-reason-${index}`}>
                    {formatText(part.reason as string)}
                  </td>
                  <td className="p-3 text-foreground capitalize" data-testid={`spare-part-disposal-${index}`}>
                    {formatText(part.disposalMethod as string)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default SparePartsTab;