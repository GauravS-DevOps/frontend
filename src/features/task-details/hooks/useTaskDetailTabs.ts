import { useState, useCallback } from 'react';
import { DETAIL_TABS, DEFAULT_TAB } from '../taskDetail.config';
import type { TaskDetailTabValue, UseTaskDetailTabsReturn } from '../taskDetail.types';

// ============================================================================
// HOOK
// ============================================================================

export function useTaskDetailTabs(): UseTaskDetailTabsReturn {
  const [activeTab, setActiveTab] = useState<TaskDetailTabValue>(DEFAULT_TAB);

  const handleSetActiveTab = useCallback((tab: TaskDetailTabValue) => {
    setActiveTab(tab);
  }, []);

  return {
    activeTab,
    setActiveTab: handleSetActiveTab,
    tabs: DETAIL_TABS,
  };
}

export default useTaskDetailTabs;