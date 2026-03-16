// features/dashboard/components/StaffActivityChart.tsx

import { memo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { StaffActivityData } from '../dashboard.types';
import { cn } from '@/lib/utils';

interface StaffActivityChartProps {
  data: StaffActivityData[];
  loading?: boolean;
  className?: string;
}

const ChartSkeleton = memo(function ChartSkeleton() {
  return (
    <div
      className="flex items-center justify-center h-[300px]"
      data-testid="staff-activity-skeleton"
    >
      <Skeleton className="h-40 w-40 rounded-full" />
    </div>
  );
});

const CustomLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  name,
}: any) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      className="text-xs font-medium"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export const StaffActivityChart = memo(function StaffActivityChart({
  data,
  loading = false,
  className,
}: StaffActivityChartProps) {
  const totalStaff = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className={className} data-testid="staff-activity-chart">
      <CardHeader>
        <CardTitle data-testid="staff-activity-title">
          Staff Activity Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ChartSkeleton />
        ) : (
          <>
            <div data-testid="staff-activity-chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={CustomLabel}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        data-testid={`staff-activity-cell-${index}`}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      `${value} staff (${((value / totalStaff) * 100).toFixed(1)}%)`,
                      name,
                    ]}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div
              className="flex items-center justify-center gap-4 mt-2"
              data-testid="staff-activity-summary"
            >
              <span className="text-sm text-muted-foreground">
                Total Staff: <strong className="text-foreground">{totalStaff}</strong>
              </span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
});

export default StaffActivityChart;