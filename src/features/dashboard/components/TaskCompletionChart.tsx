// features/dashboard/components/TaskCompletionChart.tsx

import { memo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TaskCompletionDataPoint } from '../dashboard.types';
import { CHART_COLORS } from '../dashboard.config';
import { cn } from '@/lib/utils';

interface TaskCompletionChartProps {
  data: TaskCompletionDataPoint[];
  loading?: boolean;
  className?: string;
}

const ChartSkeleton = memo(function ChartSkeleton() {
  return (
    <div className="space-y-4" data-testid="task-completion-skeleton">
      <Skeleton className="h-[300px] w-full" />
      <div className="flex items-center justify-center gap-6">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
});

export const TaskCompletionChart = memo(function TaskCompletionChart({
  data,
  loading = false,
  className,
}: TaskCompletionChartProps) {
  return (
    <Card
      className={cn('lg:col-span-2', className)}
      data-testid="task-completion-chart"
    >
      <CardHeader>
        <CardTitle data-testid="task-completion-title">
          Task Completion Trends
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <ChartSkeleton />
        ) : (
          <>
            <div data-testid="task-completion-chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    stroke="#9ca3af"
                  />
                  <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="completed"
                    stroke={CHART_COLORS.completed}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Completed"
                  />
                  <Line
                    type="monotone"
                    dataKey="assigned"
                    stroke={CHART_COLORS.assigned}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Assigned"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div
              className="flex items-center justify-center gap-6 mt-4"
              data-testid="task-completion-legend"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: CHART_COLORS.completed }}
                />
                <span className="text-sm text-muted-foreground">Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: CHART_COLORS.assigned }}
                />
                <span className="text-sm text-muted-foreground">Assigned</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
});

export default TaskCompletionChart;