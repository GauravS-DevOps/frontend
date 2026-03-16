import { RouteConfig } from '@/types';
import { HomePage, AboutPage, ContactPage } from '@/pages';

/**
 * Public Routes Configuration
 * These routes are accessible without authentication
 */
export const publicRoutes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    component: HomePage,
    showInSideNav: false,
    access: ['*'],
    breadcrumbPath: ['Home'],
    isDefaultFor: ['*'],
    icon: 'home',
    order: 1,
    meta: {
      title: 'Welcome to Our Platform',
      description: 'Your trusted partner for enterprise solutions',
      requiresAuth: false,
      layout: 'public',
      analytics: {
        category: 'Public',
        action: 'Home_View',
      },
    },
  },
  {
    name: 'About',
    path: '/about',
    component: AboutPage,
    showInSideNav: true,
    access: ['*'],
    breadcrumbPath: ['Home', 'About'],
    icon: 'info',
    order: 2,
    meta: {
      title: 'About Us',
      description: 'Learn more about our company and mission',
      requiresAuth: false,
      layout: 'public',
      analytics: {
        category: 'Public',
        action: 'About_View',
      },
    },
  },
  {
    name: 'Contact',
    path: '/contact',
    component: ContactPage,
    showInSideNav: true,
    access: ['*'],
    breadcrumbPath: ['Home', 'Contact'],
    icon: 'mail',
    order: 3,
    meta: {
      title: 'Contact Us',
      description: 'Get in touch with our team',
      requiresAuth: false,
      layout: 'public',
      pageType: 'form',
      analytics: {
        category: 'Public',
        action: 'Contact_View',
      },
    },
  },
];
