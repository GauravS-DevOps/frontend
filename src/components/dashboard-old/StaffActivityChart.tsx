import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const staffActivityData = [
  { name: 'Active', value: 124, color: '#22c55e' },
  // { name: 'On Break', value: 18, color: '#eab308' },
  { name: 'Offline', value: 14, color: '#ef4444' },
];

export const StaffActivityChart: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff Activity Status</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={staffActivityData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {staffActivityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default StaffActivityChart;
