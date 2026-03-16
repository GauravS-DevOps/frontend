// features/dashboard/mocks/services/dashboard.service.ts

import dayjs from 'dayjs';
import {
  DashboardStat,
  TaskCompletionDataPoint,
  StaffActivityData,
  RecentActivityItem,
  TopPerformer,
  DashboardSummary,
  DashboardPeriod,
} from '../../dashboard.types';

import { getShortDayName } from '../../dashboard.utils';
import { ApiResponse } from '@/api';

// Helper to simulate API delay
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Generate task completion data for the last N days
const generateTaskCompletionData = (days: number = 7): TaskCompletionDataPoint[] => {
  const data: TaskCompletionDataPoint[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day');
    const assigned = Math.floor(Math.random() * 20) + 40; // 40-60
    const completed = Math.floor(assigned * (0.75 + Math.random() * 0.2)); // 75-95% completion

    data.push({
      name: date.format('ddd'),
      date: date.format('YYYY-MM-DD'),
      completed,
      assigned,
      completionRate: Math.round((completed / assigned) * 100),
    });
  }

  return data;
};

// Mock stats data
const MOCK_STATS: DashboardStat[] = [
  {
    id: 'total-staff',
    title: 'Total Staff',
    value: '156',
    change: '+12%',
    changeValue: 12,
    trend: 'up',
    icon: 'Users',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    description: 'Active field engineers',
  },
  {
    id: 'total-tasks',
    title: 'Total Tasks',
    value: '342',
    change: '+8%',
    changeValue: 8,
    trend: 'up',
    icon: 'ClipboardList',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    description: 'Tasks this week',
  },
  {
    id: 'completion-rate',
    title: 'Completion Rate',
    value: '94%',
    change: '+5%',
    changeValue: 5,
    trend: 'up',
    icon: 'CheckCircle',
    color: 'text-green-600',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    description: 'Tasks completed on time',
  },
  {
    id: 'pending-tasks',
    title: 'Pending Tasks',
    value: '28',
    change: '-15%',
    changeValue: -15,
    trend: 'down',
    icon: 'Clock',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
    description: 'Awaiting completion',
  },
];

// Mock staff activity data
const MOCK_STAFF_ACTIVITY: StaffActivityData[] = [
  { name: 'Active', value: 124, color: '#22c55e', percentage: 79.5 },
  { name: 'On Break', value: 18, color: '#eab308', percentage: 11.5 },
  { name: 'Offline', value: 14, color: '#ef4444', percentage: 9 },
];

// Mock recent activities
const MOCK_RECENT_ACTIVITIES: RecentActivityItem[] = [
  {
    id: '1',
    staffId: 'staff-1',
    staffName: 'Rajesh Patel',
    staffAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    action: 'Completed task',
    task: 'Visual Inspection - Transformer Unit T3',
    taskId: 'task-101',
    location: 'Ahmedabad, Gujarat',
    time: '5 mins ago',
    timestamp: dayjs().subtract(5, 'minute').toISOString(),
    status: 'completed',
  },
  {
    id: '2',
    staffId: 'staff-2',
    staffName: 'Priya Shah',
    staffAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    action: 'Started task',
    task: 'Electrical Testing - Substation 220kV',
    taskId: 'task-102',
    location: 'Surat, Gujarat',
    time: '12 mins ago',
    timestamp: dayjs().subtract(12, 'minute').toISOString(),
    status: 'in-progress',
  },
  {
    id: '3',
    staffId: 'staff-3',
    staffName: 'Amit Desai',
    staffAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    action: 'Reported issue',
    task: 'Incident Management - Arc Flash Event at Grid Station',
    taskId: 'task-103',
    location: 'Vadodara, Gujarat',
    time: '25 mins ago',
    timestamp: dayjs().subtract(25, 'minute').toISOString(),
    status: 'issue',
  },
  {
    id: '4',
    staffId: 'staff-4',
    staffName: 'Kavita Mehta',
    staffAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    action: 'Completed task',
    task: 'Work & Repair - Circuit Breaker Overhaul',
    taskId: 'task-104',
    location: 'Rajkot, Gujarat',
    time: '1 hour ago',
    timestamp: dayjs().subtract(1, 'hour').toISOString(),
    status: 'completed',
  },
  {
    id: '5',
    staffId: 'staff-5',
    staffName: 'Hitesh Joshi',
    staffAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    action: 'Checked in',
    task: 'Oil Analysis - Power Transformer PT-07',
    taskId: 'task-105',
    location: 'Gandhinagar, Gujarat',
    time: '2 hours ago',
    timestamp: dayjs().subtract(2, 'hour').toISOString(),
    status: 'check-in',
  },
  {
    id: '6',
    staffId: 'staff-6',
    staffName: 'Neha Trivedi',
    staffAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    action: 'Started task',
    task: 'Inventory/Spares - Quarterly Stock Audit',
    taskId: 'task-106',
    location: 'Bhavnagar, Gujarat',
    time: '3 hours ago',
    timestamp: dayjs().subtract(3, 'hour').toISOString(),
    status: 'in-progress',
  },
];

// Mock top performers
const MOCK_TOP_PERFORMERS: TopPerformer[] = [
  {
    id: 'perf-1',
    name: 'Priya Shah',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    tasksCompleted: 47,
    rating: 4.9,
    rank: 1,
    zone: 'North Zone',
  },
  {
    id: 'perf-2',
    name: 'Rajesh Patel',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    tasksCompleted: 45,
    rating: 4.8,
    rank: 2,
    zone: 'West Zone',
  },
  {
    id: 'perf-3',
    name: 'Amit Desai',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    tasksCompleted: 43,
    rating: 4.7,
    rank: 3,
    zone: 'South Zone',
  },
  {
    id: 'perf-4',
    name: 'Kavita Mehta',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    tasksCompleted: 41,
    rating: 4.8,
    rank: 4,
    zone: 'East Zone',
  },
  {
    id: 'perf-5',
    name: 'Hitesh Joshi',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    tasksCompleted: 39,
    rating: 4.6,
    rank: 5,
    zone: 'North Zone',
  },
];

// Mock Dashboard Service
export const mockDashboardService = {
  /**
   * GET /api/v1/admin/dashboard/stats
   */
  async getStats(period: DashboardPeriod = 'week'): Promise<ApiResponse<DashboardStat[]>> {
    await delay(400);

    return {
      success: true,
      code: 200,
      data: MOCK_STATS,
      message: 'Stats fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/dashboard/task-completion
   */
  async getTaskCompletion(params: {
    period?: DashboardPeriod;
    days?: number;
  } = {}): Promise<ApiResponse<TaskCompletionDataPoint[]>> {
    await delay(500);

    const days = params.days || (params.period === 'month' ? 30 : params.period === 'quarter' ? 90 : 7);
    const data = generateTaskCompletionData(Math.min(days, 30)); // Cap at 30 for display

    return {
      success: true,
      code: 200,
      data,
      message: 'Task completion data fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/dashboard/staff-activity
   */
  async getStaffActivity(): Promise<ApiResponse<StaffActivityData[]>> {
    await delay(400);

    return {
      success: true,
      code: 200,
      data: MOCK_STAFF_ACTIVITY,
      message: 'Staff activity data fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/dashboard/recent-activities
   */
  async getRecentActivities(limit: number = 6): Promise<ApiResponse<RecentActivityItem[]>> {
    await delay(450);

    return {
      success: true,
      code: 200,
      data: MOCK_RECENT_ACTIVITIES.slice(0, limit),
      message: 'Recent activities fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/dashboard/top-performers
   */
  async getTopPerformers(params: {
    period?: DashboardPeriod;
    limit?: number;
  } = {}): Promise<ApiResponse<TopPerformer[]>> {
    await delay(400);

    const limit = params.limit || 5;

    return {
      success: true,
      code: 200,
      data: MOCK_TOP_PERFORMERS.slice(0, limit),
      message: 'Top performers fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/dashboard/summary
   * Get all dashboard data in one call
   */
  async getDashboardSummary(period: DashboardPeriod = 'week'): Promise<ApiResponse<DashboardSummary>> {
    await delay(600);

    const days = period === 'month' ? 30 : period === 'quarter' ? 90 : 7;

    return {
      success: true,
      code: 200,
      data: {
        stats: MOCK_STATS,
        taskCompletion: generateTaskCompletionData(Math.min(days, 14)),
        staffActivity: MOCK_STAFF_ACTIVITY,
        recentActivities: MOCK_RECENT_ACTIVITIES,
        topPerformers: MOCK_TOP_PERFORMERS,
        lastUpdated: dayjs().toISOString(),
      },
      message: 'Dashboard summary fetched successfully',
    };
  },
};

export default mockDashboardService;