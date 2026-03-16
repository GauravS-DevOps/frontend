import { RouteConfig } from '@/types';
import { LoginPage, RegisterPage, ForgotPasswordPage } from '@/pages';

/**
 * Auth Routes Configuration
 * These routes are for authentication (login, register, etc.)
 * Only accessible when NOT authenticated
 */
export const authRoutes: RouteConfig[] = [
  {
    name: 'Login',
    path: '/auth/login',
    component: LoginPage,
    showInSideNav: false,
    access: ['guest'],
    breadcrumbPath: ['Login'],
    icon: 'login',
    order: 1,
    meta: {
      title: 'Sign In',
      description: 'Sign in to your account',
      requiresAuth: false,
      layout: 'auth',
      pageType: 'form',
      analytics: {
        category: 'Auth',
        action: 'Login_View',
      },
    },
  },
  {
    name: 'Register',
    path: '/auth/register',
    component: RegisterPage,
    showInSideNav: false,
    access: ['guest'],
    breadcrumbPath: ['Register'],
    icon: 'user-plus',
    order: 2,
    meta: {
      title: 'Create Account',
      description: 'Create a new account to get started',
      requiresAuth: false,
      layout: 'auth',
      pageType: 'form',
      analytics: {
        category: 'Auth',
        action: 'Register_View',
      },
    },
  },
  {
    name: 'Forgot Password',
    path: '/auth/forgot-password',
    component: ForgotPasswordPage,
    showInSideNav: false,
    access: ['guest'],
    breadcrumbPath: ['Forgot Password'],
    icon: 'key',
    order: 3,
    meta: {
      title: 'Forgot Password',
      description: 'Reset your password',
      requiresAuth: false,
      layout: 'auth',
      pageType: 'form',
      analytics: {
        category: 'Auth',
        action: 'ForgotPassword_View',
      },
    },
  },
];
