// src/__tests__/mocks/handlers.ts
import { http, HttpResponse, delay } from 'msw';

const BASE_URL = 'http://localhost:3000/api';

// Mock user data
const mockUsers = [
  { id: 1, name: 'Admin User', email: 'admin@demo.com', role: 'admin' },
  { id: 2, name: 'Manager User', email: 'manager@demo.com', role: 'manager' },
  { id: 3, name: 'Regular User', email: 'user@demo.com', role: 'user' },
];

// Mock tokens
const mockTokens = {
  accessToken: 'mock-access-token-12345',
  refreshToken: 'mock-refresh-token-67890',
};

// Valid credentials
const validCredentials = [
  { email: 'admin@demo.com', password: 'admin123', role: 'admin' },
  { email: 'manager@demo.com', password: 'manager123', role: 'manager' },
  { email: 'user@demo.com', password: 'user123', role: 'user' },
];

export const handlers = [
  // ==================== AUTH ENDPOINTS ====================
  
  // Login
  http.post(`${BASE_URL}/auth/login`, async ({ request }) => {
    await delay(100);
    
    const body = await request.json() as { email: string; password: string };
    const { email, password } = body;
    
    const validUser = validCredentials.find(
      (cred) => cred.email === email && cred.password === password
    );
    
    if (!validUser) {
      return HttpResponse.json(
        {
          code: 401,
          status: 'failed',
          message: 'Invalid email or password',
          data: null,
        },
        { status: 401 }
      );
    }
    
    const user = mockUsers.find((u) => u.email === email);
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'Login successful',
      data: {
        user,
        tokens: {
          access: { token: mockTokens.accessToken, expires: '2024-12-31' },
          refresh: { token: mockTokens.refreshToken, expires: '2025-01-31' },
        },
      },
    });
  }),
  
  // Register
  http.post(`${BASE_URL}/auth/register`, async ({ request }) => {
    await delay(100);
    
    const body = await request.json() as { name: string; email: string; password: string };
    const { name, email } = body;
    
    // Check if email already exists
    const existingUser = mockUsers.find((u) => u.email === email);
    if (existingUser) {
      return HttpResponse.json(
        {
          code: 400,
          status: 'failed',
          message: 'Email already registered',
          data: null,
        },
        { status: 400 }
      );
    }
    
    const newUser = {
      id: mockUsers.length + 1,
      name,
      email,
      role: 'user' as const,
    };
    
    return HttpResponse.json({
      code: 201,
      status: 'success',
      message: 'Registration successful',
      data: {
        user: newUser,
        tokens: {
          access: { token: mockTokens.accessToken, expires: '2024-12-31' },
          refresh: { token: mockTokens.refreshToken, expires: '2025-01-31' },
        },
      },
    });
  }),
  
  // Refresh token
  http.post(`${BASE_URL}/auth/refresh`, async ({ request }) => {
    await delay(50);
    
    const body = await request.json() as { refreshToken: string };
    const { refreshToken } = body;
    
    if (!refreshToken || refreshToken === 'invalid-token') {
      return HttpResponse.json(
        {
          code: 401,
          status: 'failed',
          message: 'Invalid refresh token',
          data: null,
        },
        { status: 401 }
      );
    }
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'Token refreshed',
      data: {
        tokens: {
          access: { token: 'new-access-token-12345', expires: '2024-12-31' },
          refresh: { token: 'new-refresh-token-67890', expires: '2025-01-31' },
        },
      },
    });
  }),
  
  // Logout
  http.post(`${BASE_URL}/auth/logout`, async () => {
    await delay(50);
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'Logged out successfully',
      data: null,
    });
  }),
  
  // Get current user (me)
  http.get(`${BASE_URL}/auth/me`, async ({ request }) => {
    await delay(50);
    
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json(
        {
          code: 401,
          status: 'failed',
          message: 'Unauthorized',
          data: null,
        },
        { status: 401 }
      );
    }
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'User retrieved',
      data: mockUsers[0],
    });
  }),
  
  // Change password
  http.post(`${BASE_URL}/auth/change-password`, async ({ request }) => {
    await delay(100);
    
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader) {
      return HttpResponse.json(
        {
          code: 401,
          status: 'failed',
          message: 'Unauthorized',
          data: null,
        },
        { status: 401 }
      );
    }
    
    const body = await request.json() as { currentPassword: string; newPassword: string };
    const { currentPassword } = body;
    
    if (currentPassword !== 'admin123') {
      return HttpResponse.json(
        {
          code: 400,
          status: 'failed',
          message: 'Current password is incorrect',
          data: null,
        },
        { status: 400 }
      );
    }
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'Password changed successfully',
      data: null,
    });
  }),
  
  // ==================== USER ENDPOINTS ====================
  
  // Get all users
  http.get(`${BASE_URL}/users`, async ({ request }) => {
    await delay(100);
    
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const perPage = parseInt(url.searchParams.get('items_per_page') || '10');
    const search = url.searchParams.get('search') || '';
    
    let filteredUsers = [...mockUsers];
    
    if (search) {
      filteredUsers = filteredUsers.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    const start = (page - 1) * perPage;
    const paginatedUsers = filteredUsers.slice(start, start + perPage);
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'Users retrieved',
      data: paginatedUsers,
      pagination: {
        page,
        items_per_page: perPage,
        total: filteredUsers.length,
        total_pages: Math.ceil(filteredUsers.length / perPage),
      },
    });
  }),
  
  // Get user by ID
  http.get(`${BASE_URL}/users/:id`, async ({ params }) => {
    await delay(50);
    
    const { id } = params;
    const user = mockUsers.find((u) => u.id === Number(id));
    
    if (!user) {
      return HttpResponse.json(
        {
          code: 404,
          status: 'failed',
          message: 'User not found',
          data: null,
        },
        { status: 404 }
      );
    }
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'User retrieved',
      data: user,
    });
  }),
  
  // Create user
  http.post(`${BASE_URL}/users`, async ({ request }) => {
    await delay(100);
    
    const body = await request.json() as { name: string; email: string; role: string };
    const { name, email, role } = body;
    
    const newUser = {
      id: mockUsers.length + 1,
      name,
      email,
      role,
    };
    
    return HttpResponse.json({
      code: 201,
      status: 'success',
      message: 'User created',
      data: newUser,
    });
  }),
  
  // Update user
  http.put(`${BASE_URL}/users/:id`, async ({ params, request }) => {
    await delay(100);
    
    const { id } = params;
    const body = await request.json() as { name?: string; email?: string; role?: string };
    const user = mockUsers.find((u) => u.id === Number(id));
    
    if (!user) {
      return HttpResponse.json(
        {
          code: 404,
          status: 'failed',
          message: 'User not found',
          data: null,
        },
        { status: 404 }
      );
    }
    
    const updatedUser = { ...user, ...body };
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'User updated',
      data: updatedUser,
    });
  }),
  
  // Delete user
  http.delete(`${BASE_URL}/users/:id`, async ({ params }) => {
    await delay(100);
    
    const { id } = params;
    const userIndex = mockUsers.findIndex((u) => u.id === Number(id));
    
    if (userIndex === -1) {
      return HttpResponse.json(
        {
          code: 404,
          status: 'failed',
          message: 'User not found',
          data: null,
        },
        { status: 404 }
      );
    }
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'User deleted',
      data: null,
    });
  }),
  
  // ==================== PROTECTED ENDPOINTS ====================
  
  // Protected endpoint that requires auth
  http.get(`${BASE_URL}/protected/data`, async ({ request }) => {
    await delay(50);
    
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json(
        {
          code: 401,
          status: 'failed',
          message: 'Unauthorized',
          data: null,
        },
        { status: 401 }
      );
    }
    
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'Protected data retrieved',
      data: { secret: 'This is protected data' },
    });
  }),
  
  // ==================== PUBLIC ENDPOINTS ====================
  
  // Public endpoint (no auth required)
  http.get(`${BASE_URL}/public/health`, async () => {
    return HttpResponse.json({
      code: 200,
      status: 'success',
      message: 'API is healthy',
      data: { status: 'ok', timestamp: new Date().toISOString() },
    });
  }),
];
