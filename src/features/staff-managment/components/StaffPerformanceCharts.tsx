// features/staff/components/StaffPerformanceCharts.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCompletionRateColor } from '../staff.utils';
import { cn } from '@/lib/utils';

interface UtilizationData {
  name: string;
  taskHours: number;
  idleHours: number;
}

interface CompletionRateData {
  name: string;
  completionRate: number;
  overdueRate: number;
}

interface StaffPerformanceChartsProps {
  utilizationData: UtilizationData[];
  completionRateData: CompletionRateData[];
  loading?: boolean;
}

export const StaffPerformanceCharts = memo(function StaffPerformanceCharts({
  utilizationData,
  completionRateData,
  loading = false,
}: StaffPerformanceChartsProps) {
  if (loading) {
    return (
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        data-testid="performance-charts-skeleton"
      >
        {[...Array(2)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <div className="h-5 bg-muted rounded w-40 animate-pulse" />
            </CardHeader>
            <CardContent>
              <div className="h-[350px] bg-muted/30 rounded animate-pulse" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      data-testid="performance-charts"
    >
      {/* Staff Utilization Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="h-full" data-testid="utilization-chart">
          <CardHeader>
            <CardTitle className="text-lg">Staff Utilization (Hours)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={utilizationData}
                  layout="vertical"
                  margin={{ left: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ fontSize: 12 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="taskHours"
                    stackId="a"
                    fill="#3B82F6"
                    name="Task Hours"
                  />
                  <Bar
                    dataKey="idleHours"
                    stackId="a"
                    fill="#E5E7EB"
                    name="Idle Hours"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Completion Rate Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="h-full" data-testid="completion-rate-chart">
          <CardHeader>
            <CardTitle className="text-lg">Completion Rate by Staff</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {completionRateData.map((staff, index) => (
                <motion.div
                  key={staff.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="space-y-1"
                  data-testid={`completion-rate-${index}`}
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{staff.name}</span>
                    <span
                      className={cn(
                        'font-bold',
                        staff.completionRate >= 90 && 'text-green-600',
                        staff.completionRate >= 70 &&
                          staff.completionRate < 90 &&
                          'text-yellow-600',
                        staff.completionRate < 70 && 'text-red-600'
                      )}
                    >
                      {staff.completionRate.toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className={cn(
                        'h-3 rounded-full transition-all duration-500',
                        getCompletionRateColor(staff.completionRate)
                      )}
                      style={{ width: `${staff.completionRate}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
});

export default StaffPerformanceCharts;