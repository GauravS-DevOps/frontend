// src/__tests__/utils/factories.ts

/**
 * Test Data Factories
 * Helper functions to create mock data for tests
 */

// ==================== USER FACTORIES ====================

export interface MockUser {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'user';
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

let userIdCounter = 1;

export function createMockUser(overrides: Partial<MockUser> = {}): MockUser {
  const id = overrides.id ?? userIdCounter++;
  return {
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
    role: 'user',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

export function createMockUsers(count: number, overrides: Partial<MockUser> = {}): MockUser[] {
  return Array.from({ length: count }, () => createMockUser(overrides));
}

export function createAdminUser(overrides: Partial<MockUser> = {}): MockUser {
  return createMockUser({ name: 'Admin User', email: 'admin@demo.com', role: 'admin', ...overrides });
}

export function createManagerUser(overrides: Partial<MockUser> = {}): MockUser {
  return createMockUser({ name: 'Manager User', email: 'manager@demo.com', role: 'manager', ...overrides });
}

// ==================== AUTH FACTORIES ====================

export interface MockTokens {
  access: { token: string; expires: string };
  refresh: { token: string; expires: string };
}

export function createMockTokens(overrides: Partial<MockTokens> = {}): MockTokens {
  const now = new Date();
  const accessExpires = new Date(now.getTime() + 15 * 60 * 1000); // 15 minutes
  const refreshExpires = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days

  return {
    access: {
      token: 'mock-access-token-' + Math.random().toString(36).substring(7),
      expires: accessExpires.toISOString(),
    },
    refresh: {
      token: 'mock-refresh-token-' + Math.random().toString(36).substring(7),
      expires: refreshExpires.toISOString(),
    },
    ...overrides,
  };
}

export interface MockLoginResponse {
  user: MockUser;
  tokens: MockTokens;
}

export function createMockLoginResponse(
  userOverrides: Partial<MockUser> = {},
  tokenOverrides: Partial<MockTokens> = {}
): MockLoginResponse {
  return {
    user: createMockUser(userOverrides),
    tokens: createMockTokens(tokenOverrides),
  };
}

// ==================== API RESPONSE FACTORIES ====================

export interface MockApiResponse<T> {
  code: number;
  status: 'success' | 'failed';
  message: string;
  data: T;
}

export function createMockApiResponse<T>(
  data: T,
  overrides: Partial<Omit<MockApiResponse<T>, 'data'>> = {}
): MockApiResponse<T> {
  return {
    code: 200,
    status: 'success',
    message: 'Operation successful',
    data,
    ...overrides,
  };
}

export function createMockErrorResponse(
  message: string = 'An error occurred',
  code: number = 400
): MockApiResponse<null> {
  return {
    code,
    status: 'failed',
    message,
    data: null,
  };
}

// ==================== PAGINATION FACTORIES ====================

export interface MockPaginationState {
  page: number;
  items_per_page: number;
  total: number;
  total_pages: number;
  from: number;
  to: number;
}

export function createMockPagination(
  overrides: Partial<MockPaginationState> = {}
): MockPaginationState {
  const page = overrides.page ?? 1;
  const items_per_page = overrides.items_per_page ?? 10;
  const total = overrides.total ?? 100;
  const total_pages = Math.ceil(total / items_per_page);
  const from = (page - 1) * items_per_page + 1;
  const to = Math.min(page * items_per_page, total);

  return {
    page,
    items_per_page,
    total,
    total_pages,
    from,
    to,
    ...overrides,
  };
}

// ==================== NOTIFICATION FACTORIES ====================

export interface MockNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
}

let notificationIdCounter = 1;

export function createMockNotification(
  overrides: Partial<MockNotification> = {}
): MockNotification {
  const id = overrides.id ?? `notification-${notificationIdCounter++}`;
  return {
    id,
    type: 'info',
    title: `Notification ${id}`,
    message: 'This is a test notification message',
    read: false,
    timestamp: new Date().toISOString(),
    ...overrides,
  };
}

export function createMockNotifications(
  count: number,
  overrides: Partial<MockNotification> = {}
): MockNotification[] {
  return Array.from({ length: count }, () => createMockNotification(overrides));
}

// ==================== ROUTE FACTORIES ====================

export interface MockRouteConfig {
  name: string;
  path: string;
  showInSideNav: boolean;
  access: string[];
  breadcrumbPath: string[];
  sideNavGroupName?: string;
  icon?: string;
  order?: number;
}

export function createMockRoute(overrides: Partial<MockRouteConfig> = {}): MockRouteConfig {
  return {
    name: 'Test Page',
    path: '/test',
    showInSideNav: true,
    access: ['admin', 'manager', 'user'],
    breadcrumbPath: ['Test'],
    sideNavGroupName: 'Main',
    icon: 'file',
    order: 1,
    ...overrides,
  };
}

// ==================== RESET FACTORIES ====================

export function resetAllFactories() {
  userIdCounter = 1;
  notificationIdCounter = 1;
}
