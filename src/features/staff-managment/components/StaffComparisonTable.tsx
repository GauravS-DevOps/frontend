// features/staff/components/StaffComparisonTable.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StaffPerformance } from '../staff.types';
import { getOverdueRateColor } from '../staff.utils';
import { cn } from '@/lib/utils';

interface StaffComparisonTableProps {
  performance: StaffPerformance[];
  loading?: boolean;
}

export const StaffComparisonTable = memo(function StaffComparisonTable({
  performance,
  loading = false,
}: StaffComparisonTableProps) {
  if (loading) {
    return (
      <Card data-testid="comparison-table-skeleton">
        <CardHeader>
          <CardTitle className="text-lg">Staff Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800 border-b">
                <tr>
                  {['Name', 'Tasks Done', 'Avg Time', 'Overdue Rate', 'Rating', 'Points'].map(
                    (header) => (
                      <th
                        key={header}
                        className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase"
                      >
                        {header}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {[...Array(4)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-4 py-3">
                      <div className="h-4 bg-muted rounded w-24" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-muted rounded w-8 mx-auto" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-muted rounded w-12 mx-auto" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-muted rounded w-10 mx-auto" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-muted rounded w-8 mx-auto" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-muted rounded w-12 mx-auto" />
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card data-testid="comparison-table">
        <CardHeader>
          <CardTitle className="text-lg">Staff Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                    Name
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                    Tasks Done
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                    Avg Time (hrs)
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                    Overdue Rate %
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                    Rating
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                    Points
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {performance.map((staff, index) => (
                  <motion.tr
                    key={staff.staffId}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    data-testid={`comparison-row-${staff.staffId}`}
                  >
                    <td
                      className="px-4 py-3 font-medium"
                      data-testid={`comparison-name-${staff.staffId}`}
                    >
                      {staff.name}
                    </td>
                    <td
                      className="px-4 py-3 text-center"
                      data-testid={`comparison-tasks-${staff.staffId}`}
                    >
                      {staff.tasksDone}
                    </td>
                    <td
                      className="px-4 py-3 text-center"
                      data-testid={`comparison-avg-time-${staff.staffId}`}
                    >
                      {staff.avgTime.toFixed(1)}
                    </td>
                    <td
                      className="px-4 py-3 text-center"
                      data-testid={`comparison-overdue-${staff.staffId}`}
                    >
                      <span
                        className={cn(
                          'font-medium',
                          getOverdueRateColor(staff.overdueRate)
                        )}
                      >
                        {staff.overdueRate.toFixed(1)}%
                      </span>
                    </td>
                    <td
                      className="px-4 py-3 text-center"
                      data-testid={`comparison-rating-${staff.staffId}`}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{staff.rating}</span>
                      </div>
                    </td>
                    <td
                      className="px-4 py-3 text-center font-semibold text-primary"
                      data-testid={`comparison-points-${staff.staffId}`}
                    >
                      {staff.points.toLocaleString()}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

export default StaffComparisonTable;