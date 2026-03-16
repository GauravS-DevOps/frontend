// features/staff/components/StaffDetailTabs.tsx

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StaffDetailTab } from '../hooks/useStaffDetail';
import {
  StaffOverview,
  AssignedArea,
  StaffTask,
  Achievement,
  ActivityLog,
  Staff,
} from '../staff.types';
import { StaffOverviewTab } from './StaffOverviewTab';
import { StaffAreasTab } from './StaffAreasTab';
import { StaffHistoryTab } from './StaffHistoryTab';
import { StaffAchievementsTab } from './StaffAchievementsTab';
import { StaffActivityTab } from './StaffActivityTab';

interface StaffDetailTabsProps {
  activeTab: StaffDetailTab;
  onTabChange: (tab: StaffDetailTab) => void;
  staff: Staff;
  overview: StaffOverview | null;
  assignedAreas: AssignedArea[];
  taskHistory: StaffTask[];
  achievements: Achievement[];
  activityLog: ActivityLog[];
  loading: {
    overview: boolean;
    areas: boolean;
    history: boolean;
    achievements: boolean;
    activity: boolean;
  };
}

export const StaffDetailTabs = memo(function StaffDetailTabs({
  activeTab,
  onTabChange,
  staff,
  overview,
  assignedAreas,
  taskHistory,
  achievements,
  activityLog,
  loading,
}: StaffDetailTabsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      data-testid="staff-detail-tabs"
    >
      <Tabs
        value={activeTab}
        onValueChange={(value) => onTabChange(value as StaffDetailTab)}
      >
        <TabsList className="grid w-full grid-cols-5" data-testid="staff-tabs-list">
          <TabsTrigger value="overview" data-testid="tab-overview">
            Overview
          </TabsTrigger>
          <TabsTrigger value="areas" data-testid="tab-areas">
            Assigned Areas
          </TabsTrigger>
          <TabsTrigger value="history" data-testid="tab-history">
            Task History
          </TabsTrigger>
          <TabsTrigger value="achievements" data-testid="tab-achievements">
            Achievements
          </TabsTrigger>
          <TabsTrigger value="activity" data-testid="tab-activity">
            Activity Log
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4">
          <StaffOverviewTab overview={overview} loading={loading.overview} />
        </TabsContent>

        <TabsContent value="areas" className="mt-4">
          <StaffAreasTab areas={assignedAreas} loading={loading.areas} />
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <StaffHistoryTab tasks={taskHistory} loading={loading.history} />
        </TabsContent>

        <TabsContent value="achievements" className="mt-4">
          <StaffAchievementsTab
            achievements={achievements}
            staff={staff}
            loading={loading.achievements}
          />
        </TabsContent>

        <TabsContent value="activity" className="mt-4">
          <StaffActivityTab logs={activityLog} loading={loading.activity} />
        </TabsContent>
      </Tabs>
    </motion.div>
  );
});

export default StaffDetailTabs;