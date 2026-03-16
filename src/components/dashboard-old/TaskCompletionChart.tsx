import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const taskCompletionData = [
  { name: 'Mon', completed: 45, assigned: 52 },
  { name: 'Tue', completed: 52, assigned: 58 },
  { name: 'Wed', completed: 48, assigned: 55 },
  { name: 'Thu', completed: 61, assigned: 65 },
  { name: 'Fri', completed: 55, assigned: 60 },
  { name: 'Sat', completed: 42, assigned: 48 },
  { name: 'Sun', completed: 38, assigned: 42 },
];

export const TaskCompletionChart: React.FC = () => {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Task Completion Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={taskCompletionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="completed" stroke="#22c55e" strokeWidth={2} />
            <Line type="monotone" dataKey="assigned" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-sm text-muted-foreground">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-sm text-muted-foreground">Assigned</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TaskCompletionChart;
