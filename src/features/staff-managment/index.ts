// features/staff/index.ts

// Types
export * from './staff.types';

// Config
export * from './staff.config';

// Utils
export * from './staff.utils';

// Hooks
export { useStaff } from './hooks/useStaff';
export { useStaffDetail } from './hooks/useStaffDetail';
export { useStaffPerformance } from './hooks/useStaffPerformance';

// Components
export { StaffStatsCards } from './components/StaffStatsCards';
export { StaffFilters } from './components/StaffFilters';
export { StaffTable } from './components/StaffTable';
export { StaffCard } from './components/StaffCard';
export { StaffDetailHeader } from './components/StaffDetailHeader';
export { StaffDetailTabs } from './components/StaffDetailTabs';
export { StaffOverviewTab } from './components/StaffOverviewTab';
export { StaffAreasTab } from './components/StaffAreasTab';
export { StaffHistoryTab } from './components/StaffHistoryTab';
export { StaffAchievementsTab } from './components/StaffAchievementsTab';
export { StaffActivityTab } from './components/StaffActivityTab';
export { StaffPerformanceCharts } from './components/StaffPerformanceCharts';
export { StaffComparisonTable } from './components/StaffComparisonTable';

// Mock Service (will be replaced with real service)
export { mockStaffService } from './mocks/services/staff.service';