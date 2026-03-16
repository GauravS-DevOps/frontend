import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { SparePartEntry } from '../../tasks.types';

interface SparePartsTabProps {
  data: SparePartEntry[];
}

export function SparePartsTab({ data }: SparePartsTabProps) {
  const formatReason = (reason: string) => {
    return reason.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatDisposal = (method: string) => {
    return method.charAt(0).toUpperCase() + method.slice(1);
  };

  if (data.length === 0) {
    return (
      <Card data-testid="spare-parts-tab">
        <CardHeader>
          <CardTitle>Spare Parts Used</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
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
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 text-foreground">#</th>
                <th className="text-left p-3 text-foreground">Part Name</th>
                <th className="text-left p-3 text-foreground">Code</th>
                <th className="text-left p-3 text-foreground">Qty</th>
                <th className="text-left p-3 text-foreground">Reason</th>
                <th className="text-left p-3 text-foreground">Disposal</th>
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
                  <td 
                    className="p-3 text-foreground"
                    data-testid={`spare-part-name-${index}`}
                  >
                    {part.partName}
                  </td>
                  <td 
                    className="p-3 text-foreground"
                    data-testid={`spare-part-code-${index}`}
                  >
                    {part.partCode}
                  </td>
                  <td 
                    className="p-3 text-foreground"
                    data-testid={`spare-part-qty-${index}`}
                  >
                    {part.quantity} {part.unit}
                  </td>
                  <td 
                    className="p-3 capitalize text-foreground"
                    data-testid={`spare-part-reason-${index}`}
                  >
                    {formatReason(part.reason)}
                  </td>
                  <td 
                    className="p-3 capitalize text-foreground"
                    data-testid={`spare-part-disposal-${index}`}
                  >
                    {formatDisposal(part.disposalMethod)}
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