import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CapacityDistribution, CapacityDistributionResponse } from '@/types/transformers.types';

interface CapacityDistributionCardProps {
  stats: CapacityDistribution[];
}

const COLORS = [
  'bg-blue-500', 
  'bg-green-500', 
  'bg-yellow-500', 
  'bg-purple-500', 
  'bg-pink-500', 
  'bg-indigo-500',
  'bg-teal-500',
  'bg-orange-500',
  'bg-cyan-500',
  'bg-rose-500',
];

export const CapacityDistributionCard = ({ stats }: CapacityDistributionCardProps) => {

  
  const totalCount = stats.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...stats.map(d => d.count), 1);

  return (
    <Card data-testid="capacity-distribution-card">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Capacity Distribution</h3>
          <span className="text-sm text-muted-foreground">
            Total: {totalCount}
          </span>
        </div>
        <div className="space-y-2">
          {stats.map((item, index) => {
            const percentage = totalCount > 0 
              ? Math.round((item.count / totalCount) * 100) 
              : 0;
            const barWidth = (item.count / maxCount) * 100;

            return (
              <div 
                key={item.capacity} 
                className="space-y-1"
                data-testid={`capacity-${item.capacity}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full shrink-0 ${COLORS[index % COLORS.length]}`} />
                    <span className="text-sm">
                      {item.capacity === 'Unknown' ? 'Unknown' : `${item.capacity} KVA`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {percentage}%
                    </span>
                    <Badge variant="secondary">{item.count}</Badge>
                  </div>
                </div>
                {/* Optional: Progress bar visualization */}
                <div className="h-1.5 bg-muted rounded-full overflow-hidden ml-5">
                  <div 
                    className={`h-full ${COLORS[index % COLORS.length]} transition-all duration-500 rounded-full`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};