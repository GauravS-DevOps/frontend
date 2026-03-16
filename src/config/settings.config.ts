// Settings configuration - Theme, Font, and User preferences

export interface ThemeColor {
  id: string;
  name: string;
  color: string;
  className: string;
}

export interface FontFamily {
  id: string;
  name: string;
  className: string;
  preview: string;
}

export interface FontSize {
  id: string;
  name: string;
  className: string;
  size: string;
}

export interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  screens: string[];
  defaultEnabled: boolean;
  channels: ('email' | 'push' | 'inApp')[];
}

// Theme color options
export const themeColors: ThemeColor[] = [
  { id: 'default', name: 'Default', color: '#030213', className: '' },
  { id: 'blue', name: 'Blue', color: '#2563eb', className: 'theme-blue' },
  { id: 'green', name: 'Green', color: '#16a34a', className: 'theme-green' },
  { id: 'purple', name: 'Purple', color: '#9333ea', className: 'theme-purple' },
  { id: 'orange', name: 'Orange', color: '#ea580c', className: 'theme-orange' },
  { id: 'red', name: 'Red', color: '#dc2626', className: 'theme-red' },
  { id: 'teal', name: 'Teal', color: '#0d9488', className: 'theme-teal' },
];

// Sidebar color options
export interface SidebarColor {
  id: string;
  name: string;
  bgLight: string;
  bgDark: string;
  preview: string;
}

export const sidebarColors: SidebarColor[] = [
  { 
    id: 'default', 
    name: 'Default', 
    bgLight: 'oklch(0.985 0 0)', 
    bgDark: 'oklch(0.205 0 0)',
    preview: '#f8f8f8'
  },
  { 
    id: 'dark', 
    name: 'Dark', 
    bgLight: '#1e293b', 
    bgDark: '#0f172a',
    preview: '#1e293b'
  },
  { 
    id: 'blue', 
    name: 'Blue', 
    bgLight: '#1e40af', 
    bgDark: '#1e3a8a',
    preview: '#1e40af'
  },
  { 
    id: 'green', 
    name: 'Green', 
    bgLight: '#166534', 
    bgDark: '#14532d',
    preview: '#166534'
  },
  { 
    id: 'purple', 
    name: 'Purple', 
    bgLight: '#6b21a8', 
    bgDark: '#581c87',
    preview: '#6b21a8'
  },
  { 
    id: 'orange', 
    name: 'Orange', 
    bgLight: '#c2410c', 
    bgDark: '#9a3412',
    preview: '#c2410c'
  },
  { 
    id: 'slate', 
    name: 'Slate', 
    bgLight: '#334155', 
    bgDark: '#1e293b',
    preview: '#334155'
  },
  { 
    id: 'indigo', 
    name: 'Indigo', 
    bgLight: '#4338ca', 
    bgDark: '#3730a3',
    preview: '#4338ca'
  },
];

// Font family options
export const fontFamilies: FontFamily[] = [
  { id: 'inter', name: 'Inter', className: 'font-inter', preview: 'The quick brown fox' },
  { id: 'roboto', name: 'Roboto', className: 'font-roboto', preview: 'The quick brown fox' },
  { id: 'poppins', name: 'Poppins', className: 'font-poppins', preview: 'The quick brown fox' },
  { id: 'opensans', name: 'Open Sans', className: 'font-opensans', preview: 'The quick brown fox' },
  { id: 'lato', name: 'Lato', className: 'font-lato', preview: 'The quick brown fox' },
  { id: 'nunito', name: 'Nunito', className: 'font-nunito', preview: 'The quick brown fox' },
  { id: 'montserrat', name: 'Montserrat', className: 'font-montserrat', preview: 'The quick brown fox' },
];

// Font size options
export const fontSizes: FontSize[] = [
  { id: 'sm', name: 'Small', className: 'text-size-sm', size: '14px' },
  { id: 'md', name: 'Medium', className: 'text-size-md', size: '16px' },
  { id: 'lg', name: 'Large', className: 'text-size-lg', size: '18px' },
  { id: 'xl', name: 'Extra Large', className: 'text-size-xl', size: '20px' },
];

// Notification settings mapping with screens
export const notificationSettings: NotificationSetting[] = [
  {
    id: 'task_assigned',
    title: 'Task Assigned',
    description: 'When a new task is assigned to you',
    keywords: ['task', 'assigned', 'work', 'new'],
    screens: ['/tasks', '/dashboard'],
    defaultEnabled: true,
    channels: ['email', 'push', 'inApp'],
  },
  {
    id: 'task_completed',
    title: 'Task Completed',
    description: 'When a task you created is completed',
    keywords: ['task', 'completed', 'done', 'finished'],
    screens: ['/tasks', '/dashboard'],
    defaultEnabled: true,
    channels: ['email', 'inApp'],
  },
  {
    id: 'approval_pending',
    title: 'Approval Pending',
    description: 'When a request needs your approval',
    keywords: ['approval', 'pending', 'review', 'action'],
    screens: ['/approvals', '/dashboard'],
    defaultEnabled: true,
    channels: ['email', 'push', 'inApp'],
  },
  {
    id: 'approval_approved',
    title: 'Request Approved',
    description: 'When your request is approved',
    keywords: ['approved', 'accepted', 'success'],
    screens: ['/purchase-requests', '/approvals'],
    defaultEnabled: true,
    channels: ['email', 'inApp'],
  },
  {
    id: 'approval_rejected',
    title: 'Request Rejected',
    description: 'When your request is rejected',
    keywords: ['rejected', 'denied', 'declined'],
    screens: ['/purchase-requests', '/approvals'],
    defaultEnabled: true,
    channels: ['email', 'push', 'inApp'],
  },
  {
    id: 'maintenance_due',
    title: 'Maintenance Due',
    description: 'When maintenance is due for equipment',
    keywords: ['maintenance', 'due', 'schedule', 'reminder'],
    screens: ['/transformers', '/tasks'],
    defaultEnabled: true,
    channels: ['email', 'push'],
  },
  {
    id: 'report_ready',
    title: 'Report Ready',
    description: 'When a scheduled report is ready',
    keywords: ['report', 'ready', 'generated', 'export'],
    screens: ['/reports'],
    defaultEnabled: false,
    channels: ['email', 'inApp'],
  },
  {
    id: 'staff_update',
    title: 'Staff Updates',
    description: 'When staff information is updated',
    keywords: ['staff', 'employee', 'update', 'change'],
    screens: ['/staff'],
    defaultEnabled: false,
    channels: ['email'],
  },
  {
    id: 'system_alert',
    title: 'System Alerts',
    description: 'Important system notifications and alerts',
    keywords: ['system', 'alert', 'important', 'critical'],
    screens: ['/dashboard'],
    defaultEnabled: true,
    channels: ['email', 'push', 'inApp'],
  },
  {
    id: 'security_alert',
    title: 'Security Alerts',
    description: 'Login attempts and security notifications',
    keywords: ['security', 'login', 'password', 'access'],
    screens: ['/settings/security'],
    defaultEnabled: true,
    channels: ['email', 'push'],
  },
];

// Default settings
export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  themeColor: string;
  sidebarColor: string;
  fontFamily: string;
  fontSize: string;
  sidebarCollapsed: boolean;
  compactMode: boolean;
  animations: boolean;
  notifications: Record<string, { email: boolean; push: boolean; inApp: boolean }>;
}

export const defaultSettings: AppSettings = {
  theme: 'system',
  themeColor: 'default',
  sidebarColor: 'default',
  fontFamily: 'inter',
  fontSize: 'md',
  sidebarCollapsed: false,
  compactMode: false,
  animations: true,
  notifications: notificationSettings.reduce(
    (acc, setting) => ({
      ...acc,
      [setting.id]: {
        email: setting.channels.includes('email') && setting.defaultEnabled,
        push: setting.channels.includes('push') && setting.defaultEnabled,
        inApp: setting.channels.includes('inApp') && setting.defaultEnabled,
      },
    }),
    {}
  ),
};
