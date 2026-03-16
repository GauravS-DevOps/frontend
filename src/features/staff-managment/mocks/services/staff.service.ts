// features/staff/mocks/services/staff.service.ts

import dayjs from 'dayjs';
import {
  Staff,
  StaffStats,
  StaffOverview,
  AssignedArea,
  StaffTask,
  Achievement,
  ActivityLog,
  StaffPerformance,
  Zone,
} from '../../staff.types';
import { ApiResponse, PaginationInfo } from '@/api';



// Mock zones
export const MOCK_ZONES: Zone[] = [
  { id: 'zone-1', name: 'North Zone', code: 'NZ' },
  { id: 'zone-2', name: 'South Zone', code: 'SZ' },
  { id: 'zone-3', name: 'East Zone', code: 'EZ' },
  { id: 'zone-4', name: 'West Zone', code: 'WZ' },
];

// Mock staff data
const MOCK_STAFF: Staff[] = [
  {
    _id: '1',
    name: 'Amit Kumar',
    employeeCode: 'ENG-001',
    phone: '9876543210',
    email: 'amit.kumar@company.com',
    role: 'Field Engineer',
    zoneId: 'zone-1',
    zoneName: 'North Zone',
    circleName: 'Noida Circle',
    onlineStatus: 'online',
    rating: 4.8,
    points: 2450,
    tasksDoneLifetime: 156,
    tasksDoneThisMonth: 12,
    lastSeen: dayjs().subtract(5, 'minutes').toISOString(),
    joinedAt: '2023-01-15T00:00:00.000Z',
    level: 7,
    rank: 3,
  },
  {
    _id: '2',
    name: 'Priya Singh',
    employeeCode: 'ENG-002',
    phone: '9876543211',
    email: 'priya.singh@company.com',
    role: 'Field Engineer',
    zoneId: 'zone-1',
    zoneName: 'North Zone',
    circleName: 'Ghaziabad Circle',
    onlineStatus: 'on_task',
    rating: 4.6,
    points: 1890,
    tasksDoneLifetime: 98,
    tasksDoneThisMonth: 10,
    lastSeen: dayjs().subtract(1, 'hour').toISOString(),
    joinedAt: '2023-03-20T00:00:00.000Z',
    level: 5,
    rank: 8,
  },
  {
    _id: '3',
    name: 'Rajesh Sharma',
    employeeCode: 'ENG-003',
    phone: '9876543212',
    email: 'rajesh.sharma@company.com',
    role: 'Field Engineer',
    zoneId: 'zone-2',
    zoneName: 'South Zone',
    circleName: 'Agra Circle',
    onlineStatus: 'offline',
    rating: 4.3,
    points: 1560,
    tasksDoneLifetime: 87,
    tasksDoneThisMonth: 8,
    lastSeen: dayjs().subtract(2, 'days').toISOString(),
    joinedAt: '2023-05-10T00:00:00.000Z',
    level: 4,
    rank: 12,
  },
  {
    _id: '4',
    name: 'Sunita Verma',
    employeeCode: 'ENG-004',
    phone: '9876543213',
    email: 'sunita.verma@company.com',
    role: 'Field Engineer',
    zoneId: 'zone-3',
    zoneName: 'East Zone',
    circleName: 'Varanasi Circle',
    onlineStatus: 'online',
    rating: 4.9,
    points: 3200,
    tasksDoneLifetime: 203,
    tasksDoneThisMonth: 15,
    lastSeen: dayjs().subtract(10, 'minutes').toISOString(),
    joinedAt: '2022-11-05T00:00:00.000Z',
    level: 9,
    rank: 1,
  },
];

let mockStaffData = [...MOCK_STAFF];

// Helper to simulate API delay
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock Staff Service
export const mockStaffService = {
  /**
   * GET /api/v1/admin/staff
   */
  async getStaff(filters: any): Promise<
    ApiResponse<{
      data: Staff[];
      pagination: PaginationInfo;
    }>
  > {
    await delay();

    const {
      page = 1,
      items_per_page = 10,
      search = '',
      zone = 'all',
      status = 'all',
      sort = 'name',
      order = 'asc',
    } = filters;

    // Filter
    let filtered = mockStaffData.filter((staff) => {
      const matchesSearch =
        search === '' ||
        staff.name.toLowerCase().includes(search.toLowerCase()) ||
        staff.employeeCode.toLowerCase().includes(search.toLowerCase()) ||
        staff.phone.includes(search);

      const matchesZone = zone === 'all' || staff.zoneId === zone;
      const matchesStatus = status === 'all' || staff.onlineStatus === status;

      return matchesSearch && matchesZone && matchesStatus;
    });

    // Sort
    filtered.sort((a, b) => {
      const aValue = (a as any)[sort];
      const bValue = (b as any)[sort];
      const comparison = aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      return order === 'asc' ? comparison : -comparison;
    });

    // Paginate
    const total = filtered.length;
    const start = (page - 1) * items_per_page;
    const end = start + items_per_page;
    const paginatedData = filtered.slice(start, end);

    return {
      success: true,
      code: 200,
      data: {
        data: paginatedData,
        pagination: {
          page,
          items_per_page,
          total_records: total,
          total_pages: Math.ceil(total / items_per_page),
        },
      },
      message: 'Staff fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/stats
   */
  async getStaffStats(): Promise<ApiResponse<StaffStats>> {
    await delay(300);

    const stats: StaffStats = {
      total: mockStaffData.length,
      online: mockStaffData.filter((s) => s.onlineStatus === 'online').length,
      onTask: mockStaffData.filter((s) => s.onlineStatus === 'on_task').length,
      offline: mockStaffData.filter((s) => s.onlineStatus === 'offline').length,
    };

    return {
      success: true,
      code: 200,
      data: stats,
      message: 'Stats fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/:staffId
   */
  async getStaffById(staffId: string): Promise<ApiResponse<Staff>> {
    await delay(300);

    const staff = mockStaffData.find((s) => s._id === staffId);

    if (!staff) {
      return {
        success: false,
        code: 404,
        data: null as any,
        message: 'Staff not found',
      };
    }

    return {
      success: true,
      code: 200,
      data: staff,
      message: 'Staff fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/:staffId/overview
   */
  async getStaffOverview(staffId: string): Promise<ApiResponse<StaffOverview>> {
    await delay(400);

    const overview: StaffOverview = {
      tasksThisMonth: 12,
      avgCompletionTime: 3.2,
      overdueRate: 4.5,
      incidentReports: 2,
    };

    return {
      success: true,
      code: 200,
      data: overview,
      message: 'Overview fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/:staffId/assigned-areas
   */
  async getAssignedAreas(staffId: string): Promise<ApiResponse<AssignedArea[]>> {
    await delay(400);

    const areas: AssignedArea[] = [
      { type: 'Zone', name: 'North Zone', status: 'Active' },
      { type: 'Circle', name: 'Noida Circle', status: 'Active' },
      { type: 'Division', name: 'Sector 62', status: 'Active' },
    ];

    return {
      success: true,
      code: 200,
      data: areas,
      message: 'Assigned areas fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/:staffId/task-history
   */
  async getTaskHistory(
    staffId: string,
    filters: any
  ): Promise<
    ApiResponse<{
      data: StaffTask[];
      pagination: PaginationInfo;
    }>
  > {
    await delay(400);

    const tasks: StaffTask[] = [
      {
        id: '1',
        title: 'TSK-2024-001',
        asset: 'TR-500KVA-001',
        type: 'Routine Inspection',
        status: 'completed',
        date: dayjs().subtract(2, 'days').format('MMM DD, YYYY'),
        completionTime: 2.5,
      },
      {
        id: '2',
        title: 'TSK-2024-002',
        asset: 'TR-315KVA-045',
        type: 'Preventive Maintenance',
        status: 'completed',
        date: dayjs().subtract(5, 'days').format('MMM DD, YYYY'),
        completionTime: 4.0,
      },
      {
        id: '3',
        title: 'TSK-2024-003',
        asset: 'TR-200KVA-023',
        type: 'Emergency Repair',
        status: 'in_progress',
        date: dayjs().subtract(1, 'day').format('MMM DD, YYYY'),
      },
    ];

    return {
      success: true,
      code: 200,
      data: {
        data: tasks,
        pagination: {
          page: 1,
          items_per_page: 10,
          total_records: tasks.length,
          total_pages: 1,
        },
      },
      message: 'Task history fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/:staffId/achievements
   */
  async getAchievements(staffId: string): Promise<ApiResponse<Achievement[]>> {
    await delay(400);

    const achievements: Achievement[] = [
      {
        id: '1',
        name: 'Speed Demon',
        description: 'Complete 5 tasks in under 2 hours each',
        icon: '⚡',
        status: 'unlocked',
        unlockedAt: dayjs().subtract(1, 'month').toISOString(),
        points: 50,
      },
      {
        id: '2',
        name: 'Perfect Week',
        description: 'Complete all weekly tasks on time',
        icon: '🏆',
        status: 'unlocked',
        unlockedAt: dayjs().subtract(2, 'weeks').toISOString(),
        points: 100,
      },
      {
        id: '3',
        name: 'Century Maker',
        description: 'Complete 100 lifetime tasks',
        icon: '💯',
        status: 'unlocked',
        unlockedAt: dayjs().subtract(3, 'months').toISOString(),
        points: 200,
      },
      {
        id: '4',
        name: 'Triple Crown',
        description: 'Be top 3 in performance for 3 months',
        icon: '👑',
        status: 'locked',
      },
    ];

    return {
      success: true,
      code: 200,
      data: achievements,
      message: 'Achievements fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/:staffId/activity-log
   */
  async getActivityLog(
    staffId: string,
    filters: any
  ): Promise<
    ApiResponse<{
      data: ActivityLog[];
      pagination: PaginationInfo;
    }>
  > {
    await delay(400);

    const logs: ActivityLog[] = [
      {
        id: '1',
        action: 'Task Completed',
        module: 'Tasks',
        details: 'Completed routine inspection for TR-500KVA-001',
        timestamp: dayjs().subtract(2, 'hours').toISOString(),
      },
      {
        id: '2',
        action: 'Health Report Submitted',
        module: 'Health Reports',
        details: 'Submitted health report for transformer TR-315KVA-045',
        timestamp: dayjs().subtract(5, 'hours').toISOString(),
      },
      {
        id: '3',
        action: 'Task Started',
        module: 'Tasks',
        details: 'Started emergency repair task TSK-2024-003',
        timestamp: dayjs().subtract(1, 'day').toISOString(),
      },
    ];

    return {
      success: true,
      code: 200,
      data: {
        data: logs,
        pagination: {
          page: 1,
          items_per_page: 10,
          total_records: logs.length,
          total_pages: 1,
        },
      },
      message: 'Activity log fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/performance
   */
  async getStaffPerformance(filters: any): Promise<ApiResponse<StaffPerformance[]>> {
    await delay(600);

    const performance: StaffPerformance[] = mockStaffData.map((staff) => ({
      staffId: staff._id,
      name: staff.name,
      tasksDone: staff.tasksDoneThisMonth,
      avgTime: Math.random() * 3 + 2, // 2-5 hours
      overdueRate: Math.random() * 15, // 0-15%
      rating: staff.rating,
      points: staff.points,
      taskHours: Math.floor(Math.random() * 100 + 50),
      idleHours: Math.floor(Math.random() * 50 + 10),
    }));

    return {
      success: true,
      code: 200,
      data: performance,
      message: 'Performance data fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/staff/zones
   */
  async getZones(): Promise<ApiResponse<Zone[]>> {
    await delay(200);

    return {
      success: true,
      code: 200,
      data: MOCK_ZONES,
      message: 'Zones fetched successfully',
    };
  },

  /**
   * POST /api/v1/admin/staff/:staffId/assign-task
   */
  async assignTask(
    staffId: string,
    data: { taskId: string; priority?: string }
  ): Promise<ApiResponse<{ success: boolean }>> {
    await delay(600);

    return {
      success: true,
      code: 200,
      data: { success: true },
      message: 'Task assigned successfully',
    };
  },

  /**
   * POST /api/v1/admin/staff/:staffId/contact
   */
  async contactStaff(
    staffId: string,
    data: { message: string }
  ): Promise<ApiResponse<{ success: boolean }>> {
    await delay(400);

    return {
      success: true,
      code: 200,
      data: { success: true },
      message: 'Message sent successfully',
    };
  },
};

export default mockStaffService;