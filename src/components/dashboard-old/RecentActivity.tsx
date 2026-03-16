import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const recentActivities = [
  {
    id: 1,
    staff: 'Rajesh Patel',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    action: 'Completed task',
    task: 'Visual Inspection - Transformer Unit T3',
    location: 'Ahmedabad, Gujarat',
    time: '5 mins ago',
    status: 'completed',
  },
  {
    id: 2,
    staff: 'Priya Shah',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    action: 'Started task',
    task: 'Electrical Testing - Substation 220kV',
    location: 'Surat, Gujarat',
    time: '12 mins ago',
    status: 'in-progress',
  },
  {
    id: 3,
    staff: 'Amit Desai',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    action: 'Reported issue',
    task: 'Incident Management - Arc Flash Event at Grid Station',
    location: 'Vadodara, Gujarat',
    time: '25 mins ago',
    status: 'issue',
  },
  {
    id: 4,
    staff: 'Kavita Mehta',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    action: 'Completed task',
    task: 'Work & Repair - Circuit Breaker Overhaul',
    location: 'Rajkot, Gujarat',
    time: '1 hour ago',
    status: 'completed',
  },
  {
    id: 5,
    staff: 'Hitesh Joshi',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    action: 'Checked in',
    task: 'Oil Analysis - Power Transformer PT-07',
    location: 'Gandhinagar, Gujarat',
    time: '2 hours ago',
    status: 'check-in',
  },
  {
    id: 6,
    staff: 'Neha Trivedi',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    action: 'Started task',
    task: 'Inventory/Spares - Quarterly Stock Audit',
    location: 'Bhavnagar, Gujarat',
    time: '3 hours ago',
    status: 'in-progress',
  },
];
const getStatusBadge = (status: string) => {
  switch (status) {
    case 'completed':
      return <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Done</Badge>;
    case 'in-progress':
      return <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">Active</Badge>;
    case 'issue':
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300">Issue</Badge>;
    default:
      return <Badge variant="outline">Check-in</Badge>;
  }
};

export const RecentActivity: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 pb-4 border-b last:border-b-0 last:pb-0"
            >
              <Avatar>
                <AvatarImage src={activity.avatar} />
                <AvatarFallback>
                  {activity.staff.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{activity.staff}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.action}: <span className="font-medium">{activity.task}</span>
                    </p>
                  </div>
                  {getStatusBadge(activity.status)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
