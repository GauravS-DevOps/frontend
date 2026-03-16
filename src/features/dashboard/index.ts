// features/dashboard/index.ts

// Types
export * from './dashboard.types';

// Config
export * from './dashboard.config';

// Utils
export * from './dashboard.utils';

// Hooks
export { useDashboard } from './hooks/useDashboard';

// Components
export { StatsCard } from './components/StatsCard';
export { DashboardStatsGrid } from './components/DashboardStatsGrid';
export { TaskCompletionChart } from './components/TaskCompletionChart';
export { StaffActivityChart } from './components/StaffActivityChart';
export { RecentActivity } from './components/RecentActivity';
export { TopPerformers } from './components/TopPerformers';
export { DashboardSkeleton } from './components/DashboardSkeleton';

// Mock Service (will be replaced with real service)
export { mockDashboardService } from './mocks/services/dashboard.service';