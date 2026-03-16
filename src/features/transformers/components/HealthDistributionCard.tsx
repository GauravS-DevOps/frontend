import { Card, CardContent } from '@/components/ui/card';
import { HealthDistributionRange, HealthDistributionResponse } from '@/types/transformers.types';

interface HealthDistributionCardProps {
  stats: HealthDistributionRange[];
}

export const HealthDistributionCard = ({ stats: ranges }: HealthDistributionCardProps) => {

  const maxCount = Math.max(...ranges.map((d: any) => d.count), 1);
  const totalCount = ranges.reduce((sum: any, range: any) => sum + range.count, 0);

  return (
    <Card data-testid="health-distribution-card">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Health Distribution</h3>
          <span className="text-sm text-muted-foreground">
            Total: {totalCount}
          </span>
        </div>
        <div className="space-y-3">
          {ranges.map(item => {
            const percentage = totalCount > 0
              ? Math.round((item.count / totalCount) * 100)
              : 0;

            return (
              <div
                key={item.label}
                className="flex items-center gap-3"
                data-testid={`health-range-${item.label}`}
              >
                <span className="text-sm text-muted-foreground w-16 shrink-0">
                  {item.label}
                </span>
                <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} transition-all duration-500 rounded-full`}
                    style={{ width: `${(item.count / maxCount) * 100}%` }}
                  />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm font-medium w-8 text-right">{item.count}</span>
                  <span className="text-xs text-muted-foreground w-10 text-right">
                    ({percentage}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};