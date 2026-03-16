// features/users/mocks/services/user.service.ts

import { ApiResponse, PaginationInfo } from '@/api';
import { User, UserStats, UserCreateFormData, UserUpdateFormData } from '../../users.types';

import dayjs from 'dayjs';

// Mock data
const MOCK_USERS: User[] = [
  {
    _id: '1',
    name: 'Amit Kumar',
    email: 'amit.kumar@discom.com',
    phone: '9876543210',
    role: 'field_engineer',
    roleLabel: 'Field Engineer',
    code: 'USR-0045',
    status: 'active',
    lastLogin: dayjs().subtract(2, 'hours').toISOString(),
    zoneName: 'North Zone',
    circleName: 'Noida Circle',
    createdAt: '2024-01-15T00:00:00.000Z',
  },
  {
    _id: '2',
    name: 'Priya Singh',
    email: 'priya.singh@discom.com',
    phone: '9876543211',
    role: 'qa_inspector',
    roleLabel: 'QA Inspector',
    code: 'USR-0046',
    status: 'active',
    lastLogin: dayjs().subtract(1, 'day').toISOString(),
    zoneName: 'North Zone',
    circleName: 'Ghaziabad Circle',
    createdAt: '2024-02-20T00:00:00.000Z',
  },
  {
    _id: '3',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@discom.com',
    phone: '9876543212',
    role: 'store_manager',
    roleLabel: 'Store Manager',
    code: 'USR-0047',
    status: 'active',
    lastLogin: dayjs().subtract(5, 'hours').toISOString(),
    zoneName: 'South Zone',
    circleName: 'Agra Circle',
    createdAt: '2024-03-10T00:00:00.000Z',
  },
  {
    _id: '4',
    name: 'Sunita Verma',
    email: 'sunita.verma@discom.com',
    phone: '9876543213',
    role: 'circle_officer',
    roleLabel: 'Circle Officer',
    code: 'USR-0048',
    status: 'inactive',
    lastLogin: dayjs().subtract(1, 'week').toISOString(),
    zoneName: 'East Zone',
    circleName: 'Varanasi Circle',
    createdAt: '2024-01-05T00:00:00.000Z',
  },
  {
    _id: '5',
    name: 'Vikram Patel',
    email: 'vikram.patel@discom.com',
    phone: '9876543214',
    role: 'procurement_admin',
    roleLabel: 'Procurement Admin',
    code: 'USR-0049',
    status: 'active',
    lastLogin: dayjs().subtract(30, 'minutes').toISOString(),
    zoneName: 'All Zones',
    circleName: '-',
    createdAt: '2023-12-01T00:00:00.000Z',
  },
  {
    _id: '6',
    name: 'Neha Gupta',
    email: 'neha.gupta@discom.com',
    phone: '9876543215',
    role: 'finance_admin',
    roleLabel: 'Finance Admin',
    code: 'USR-0050',
    status: 'active',
    lastLogin: dayjs().subtract(3, 'hours').toISOString(),
    zoneName: 'All Zones',
    circleName: '-',
    createdAt: '2024-04-15T00:00:00.000Z',
  },
  {
    _id: '7',
    name: 'Arjun Reddy',
    email: 'arjun.reddy@discom.com',
    phone: '9876543216',
    role: 'eda_lab_tech',
    roleLabel: 'EDA Lab Technician',
    code: 'USR-0051',
    status: 'active',
    lastLogin: dayjs().subtract(1, 'hour').toISOString(),
    zoneName: '-',
    circleName: '-',
    createdAt: '2024-05-01T00:00:00.000Z',
  },
  {
    _id: '8',
    name: 'Meera Joshi',
    email: 'meera.joshi@discom.com',
    phone: '9876543217',
    role: 'vendor_admin',
    roleLabel: 'Vendor Admin',
    code: 'USR-0052',
    status: 'suspended',
    lastLogin: dayjs().subtract(2, 'weeks').toISOString(),
    zoneName: '-',
    circleName: '-',
    createdAt: '2024-02-10T00:00:00.000Z',
  },
];

let mockUsersData = [...MOCK_USERS];

// Helper to simulate API delay
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock User Service
export const mockUserService = {
  /**
   * GET /api/v1/admin/users
   */
  async getUsers(filters: any): Promise<
    ApiResponse<{
      data: User[];
      pagination: PaginationInfo;
    }>
  > {
    await delay();

    const {
      page = 1,
      items_per_page = 10,
      search = '',
      role = 'all',
      status = 'all',
      sort = 'createdAt',
      order = 'desc',
    } = filters;

    // Filter
    let filtered = mockUsersData.filter((user) => {
      const matchesSearch =
        search === '' ||
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.includes(search) ||
        user.code.toLowerCase().includes(search.toLowerCase());

      const matchesRole = role === 'all' || user.role === role;
      const matchesStatus = status === 'all' || user.status === status;

      return matchesSearch && matchesRole && matchesStatus;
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
      message: 'Users fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/users/stats
   */
  async getUserStats(): Promise<ApiResponse<UserStats>> {
    await delay(300);

    const stats: UserStats = {
      total: mockUsersData.length,
      active: mockUsersData.filter((u) => u.status === 'active').length,
      inactive: mockUsersData.filter((u) => u.status === 'inactive').length,
      suspended: mockUsersData.filter((u) => u.status === 'suspended').length,
    };

    return {
      success: true,
      code: 200,
      data: stats,
      message: 'Stats fetched successfully',
    };
  },

  /**
   * GET /api/v1/admin/users/:userId
   */
  async getUserById(userId: string): Promise<ApiResponse<User>> {
    await delay(300);

    const user = mockUsersData.find((u) => u._id === userId);

    if (!user) {
      return {
        success: false,
        code: 404,
        data: null as any,
        message: 'User not found',
      };
    }

    return {
      success: true,
      code: 200,
      data: user,
      message: 'User fetched successfully',
    };
  },

  /**
   * POST /api/v1/admin/users
   */
  async createUser(data: UserCreateFormData): Promise<ApiResponse<User>> {
    await delay();

    const newUser: User = {
      _id: String(Date.now()),
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      roleLabel: data.role.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      code: `USR-${String(mockUsersData.length + 1).padStart(4, '0')}`,
      status: data.status,
      lastLogin: null,  
      zoneName: data.zoneName || '-',
      circleName: data.circleName || '-',
      createdAt: dayjs().toISOString(),
    };

    mockUsersData = [newUser, ...mockUsersData];

    return {
      success: true,
      code: 200,
      data: newUser,
      message: 'User created successfully',
    };
  },

  /**
   * PATCH /api/v1/admin/users/:userId
   */
  async updateUser(userId: string, data: UserUpdateFormData): Promise<ApiResponse<User>> {
    await delay();

    const userIndex = mockUsersData.findIndex((u) => u._id === userId);

    if (userIndex === -1) {
      return {
        success: false,
        code: 404,
        data: null as any,
        message: 'User not found',

      };
    }

    const updatedUser: User = {
      ...mockUsersData[userIndex],
      ...data,
      roleLabel: data.role
        ? data.role.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
        : mockUsersData[userIndex].roleLabel,
      updatedAt: dayjs().toISOString(),
    };

    mockUsersData[userIndex] = updatedUser;

    return {
      success: true,
      code: 200,
      data: updatedUser,
      message: 'User updated successfully',
    };
  },

  /**
   * PATCH /api/v1/admin/users/:userId/status
   */
  async updateUserStatus(
    userId: string,
    status: User['status']
  ): Promise<ApiResponse<User>> {
    await delay(300);

    const userIndex = mockUsersData.findIndex((u) => u._id === userId);

    if (userIndex === -1) {
      return {
        success: false,
        data: null as any,
        message: 'User not found',
        code: 404
      };
    }

    mockUsersData[userIndex].status = status;

    return {
      success: true,
      code: 200,
      data: mockUsersData[userIndex],
      message: 'User status updated successfully',
    };
  },

  /**
   * POST /api/v1/admin/users/:userId/reset-password
   */
  async resetPassword(userId: string): Promise<ApiResponse<{ message: string; success: boolean }>> {
    await delay(800);

    const user = mockUsersData.find((u) => u._id === userId);

    if (!user) {
      return {
        success: false,
        data: null as any,
        message: 'User not found',
        code: 404
      };
    }

    return {
      success: true,
      code: 200,
      data: { message: `Password reset email sent to ${user.email}`, success: true },
      message: 'Password reset email sent successfully',
    };
  },

  /**
   * DELETE /api/v1/admin/users/:userId
   */
  async deleteUser(userId: string): Promise<ApiResponse<null>> {
    await delay();

    const userIndex = mockUsersData.findIndex((u) => u._id === userId);

    if (userIndex === -1) {
      return {
        success: false,
        data: null,
        message: 'User not found',
        code: 404
      };
    }

    mockUsersData = mockUsersData.filter((u) => u._id !== userId);

    return {
      success: true,
      code: 200,
      data: null,
      message: 'User deleted successfully',
    };
  },
};

export default mockUserService;