import React from 'react';
import { Card, CardContent } from '../ui/card';
import { TrendingUp, TrendingDown, Users, ClipboardList, CheckCircle, Clock } from 'lucide-react';

export interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
  color: string;
  bgColor: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  ClipboardList,
  CheckCircle,
  Clock,
};

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  trend,
  icon,
  color,
  bgColor,
}) => {
  const Icon = iconMap[icon] || Users;
  const TrendIcon = trend === 'up' ? TrendingUp : TrendingDown;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
            <div className="flex items-center gap-1 mt-2">
              <TrendIcon
                className={`h-4 w-4 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}
              />
              <span
                className={`text-sm font-medium ${
                  trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {change}
              </span>
              <span className="text-sm text-muted-foreground">vs last week</span>
            </div>
          </div>
          <div className={`${bgColor} ${color} p-3 rounded-lg`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
