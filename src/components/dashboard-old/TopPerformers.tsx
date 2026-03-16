import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const topPerformers = [
  {
    name: 'Priya Shah',
    tasks: 47,
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    name: 'Rajesh Patel',
    tasks: 45,
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    name: 'Amit Desai',
    tasks: 43,
    rating: 4.7,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
  },
  {
    name: 'Kavita Mehta',
    tasks: 41,
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
];

export const TopPerformers: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performers This Week</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topPerformers.map((performer, index) => (
            <div key={performer.name} className="flex items-center gap-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm shrink-0">
                {index + 1}
              </div>
              <Avatar>
                <AvatarImage src={performer.avatar} />
                <AvatarFallback>
                  {performer.name.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{performer.name}</p>
                <p className="text-xs text-muted-foreground">{performer.tasks} tasks completed</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="text-yellow-500">★</span>
                <span className="text-sm font-medium text-foreground">{performer.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TopPerformers;
