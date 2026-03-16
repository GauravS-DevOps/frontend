import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import type {
  TaskDetailData,
  TaskDetailTabValue,
  TabConfig,
} from '../taskDetail.types';

// Tabs
import { TaskInfoTab } from './tabs/TaskInfoTab';
import { VisualInspectionTab } from './tabs/VisualInspectionTab';
import { ElectricalTestTab } from './tabs/ElectricalTestTab';
import { OilAnalysisTab } from './tabs/OilAnalysisTab';
import { WorkLogTab } from './tabs/WorkLogTab';
import { SparePartsTab } from './tabs/SparePartsTab';
import { IncidentReportTab } from './tabs/IncidentReportTab';
import { AssetInfoTab } from './tabs/AssetInfoTab';

// ============================================================================
// TYPES
// ============================================================================

interface TaskDetailTabRouterProps {
  data: TaskDetailData;
  tabs: TabConfig[];
  activeTab: TaskDetailTabValue;
  onTabChange: (tab: TaskDetailTabValue) => void;
}

// ============================================================================
// SECTION EMPTY
// ============================================================================

function SectionEmpty({ message }: { message: string }) {
  return (
    <div className="text-center py-8 text-muted-foreground" data-testid="section-empty">
      {message}
    </div>
  );
}

// ============================================================================
// COMPONENT
// ============================================================================

export function TaskDetailTabRouter({
  data,
  tabs,
  activeTab,
  onTabChange,
}: TaskDetailTabRouterProps) {
  return (
    <Tabs
      value={activeTab}
      onValueChange={(v) => onTabChange(v as TaskDetailTabValue)}
      className="space-y-4"
      data-testid="task-detail-tabs"
    >
      {/* Tab List */}
      <TabsList
        className="grid w-full max-w-4xl"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
        data-testid="task-detail-tabs-list"
      >
        {tabs.map(({ value, label, icon: Icon }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="flex items-center gap-1"
            data-testid={`tab-${value}`}
          >
            <Icon className="h-4 w-4" />
            <span className="hidden sm:inline">{label}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {/* Tab Content */}
      <TabsContent value="info" data-testid="tab-content-info">
        <TaskInfoTab task={data.task} />
      </TabsContent>

      <TabsContent value="visual" data-testid="tab-content-visual">
        {data.visualInspection ? (
          <VisualInspectionTab data={data.visualInspection} />
        ) : (
          <SectionEmpty message="No visual inspection data available." />
        )}
      </TabsContent>

      <TabsContent value="electrical" data-testid="tab-content-electrical">
        {data.electricalTest ? (
          <ElectricalTestTab data={data.electricalTest} />
        ) : (
          <SectionEmpty message="No electrical test data available." />
        )}
      </TabsContent>

      <TabsContent value="oil" data-testid="tab-content-oil">
        {data.oilAnalysis ? (
          <OilAnalysisTab data={data.oilAnalysis} />
        ) : (
          <SectionEmpty message="No oil analysis data available." />
        )}
      </TabsContent>

      <TabsContent value="worklog" data-testid="tab-content-worklog">
        <WorkLogTab data={data.workLogs} />
      </TabsContent>

      <TabsContent value="spares" data-testid="tab-content-spares">
        <SparePartsTab data={data.spareParts} />
      </TabsContent>

      <TabsContent value="incident" data-testid="tab-content-incident">
        <IncidentReportTab data={data.incidentReport ?? { hasIncident: false }} />
      </TabsContent>

      <TabsContent value="asset" data-testid="tab-content-asset">
        <AssetInfoTab data={data.asset} />
      </TabsContent>
    </Tabs>
  );
}

export default TaskDetailTabRouter;