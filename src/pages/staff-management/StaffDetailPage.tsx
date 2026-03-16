// pages/StaffDetailPage.tsx

import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

import {
  useStaffDetail,
  StaffDetailHeader,
  StaffDetailTabs,
  STAFF_ERROR_MESSAGES,
} from '@/features/staff-managment';

export function StaffDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    staff,
    overview,
    assignedAreas,
    taskHistory,
    achievements,
    activityLog,
    level,
    activeTab,
    setActiveTab,
    loading,
    errors,
    assignTask,
    contactStaff,
    refetchStaff,
  } = useStaffDetail(id || '');

  // Handlers
  const handleAssignTask = async () => {
    // TODO: Open assign task modal
    console.log('Assign task to:', id);
  };

  const handleContact = async () => {
    // TODO: Open contact modal
    console.log('Contact:', id);
  };

  // Loading state
  if (loading.staff) {
    return (
      <div
        className="flex items-center justify-center min-h-[400px]"
        data-testid="staff-detail-loading"
      >
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Error state
  if (errors.staff || !staff) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[400px] text-center"
        data-testid="staff-detail-error"
      >
        <h2 className="text-xl font-semibold text-destructive mb-2">
          {errors.staff?.message || 'Staff not found'}
        </h2>
        <p className="text-muted-foreground mb-4">
          {STAFF_ERROR_MESSAGES.FETCH_DETAIL_FAILED}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/staff')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Staff List
          </Button>
          <Button onClick={refetchStaff}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="staff-detail-page">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          variant="ghost"
          onClick={() => navigate('/staff-managment')}
          className="gap-2"
          data-testid="back-to-staff-btn"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Staff List
        </Button>
      </motion.div>

      {/* Header Card */}
      <StaffDetailHeader
        staff={staff}
        onAssignTask={handleAssignTask}
        onContact={handleContact}
        loading={loading.staff}
      />

      {/* Tabs */}
      <StaffDetailTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        staff={staff}
        overview={overview}
        assignedAreas={assignedAreas}
        taskHistory={taskHistory}
        achievements={achievements}
        activityLog={activityLog}
        loading={{
          overview: loading.overview,
          areas: loading.areas,
          history: loading.history,
          achievements: loading.achievements,
          activity: loading.activity,
        }}
      />
    </div>
  );
}

export default StaffDetailPage;