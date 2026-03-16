// features/transformerDetails/pages/TransformerDetailsPage.tsx

import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';


import { TRANSFORMER_DETAILS_ERROR_MESSAGES, DETAIL_TABS } from '@/features/Transfomer-details/transformerDetails.config';

import { TransformerDetailsHeader } from '@/features/Transfomer-details/components/TransformerDetailsHeader';
import { QuickStatsCards } from '@/features/Transfomer-details/components/QuickStatsCards';
import { InsightsBanner } from '@/features/Transfomer-details/components/InsightsBanner';

// Tab components
import { OverviewTab } from '@/features/Transfomer-details/components/tabs/OverviewTab';
import { IndentsTab } from '@/features/Transfomer-details/components/tabs/IndentsTab';
import { SparePartsTab } from '@/features/Transfomer-details/components/tabs/SparePartsTab';
import { FailuresTab } from '@/features/Transfomer-details/components/tabs/FailuresTab';
import { EnergyTab } from '@/features/Transfomer-details/components/tabs/EnergyTab';
import { MaintenanceTab } from '@/features/Transfomer-details/components/tabs/MaintenanceTab';
import { AnalyticsTab } from '@/features/Transfomer-details/components/tabs/AnalyticsTab';
import { ScrapTab } from '@/features/Transfomer-details/components/tabs/ScrapTab';
import { InsightsTab } from '@/features/Transfomer-details/components/tabs/InsightsTab';
import { useTransformerDetails } from '@/features/Transfomer-details';

// ============================================
// Skeleton Component
// ============================================
const PageSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="h-16 bg-muted rounded" />
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-24 bg-muted rounded" />
      ))}
    </div>
    <div className="h-32 bg-muted rounded" />
  </div>
);

// ============================================
// Not Found Component
// ============================================
const TransformerNotFound = () => {
  const navigate = useNavigate();

  return (
    <div
      className="flex items-center justify-center min-h-[400px]"
      data-testid="transformer-not-found"
    >
      <div className="text-center">
        <h2 className="text-xl font-semibold text-foreground">Transformer not found</h2>
        <p className="text-muted-foreground mt-2">
          The transformer you're looking for doesn't exist.
        </p>
        <Button
          className="mt-4"
          onClick={() => navigate('/transformers')}
          data-testid="back-to-list-btn"
        >
          Back to Transformers
        </Button>
      </div>
    </div>
  );
};

// ============================================
// Main Component
// ============================================
export function TransformerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // ============================================
  // Hook
  // ============================================
  const {
    transformer,
    indents,
    sparePartUsages,
    failureReports,
    energyReadings,
    maintenanceRecords,
    scrapAnalysis,
    analytics,
    insights,
    computedStats,
    actionItemCount,
    loading,
    errors,
    notFound,
    activeTab,
    setActiveTab,
    refetch,
  } = useTransformerDetails({ transformerId: id || '' });

  // ============================================
  // Not Found State
  // ============================================
  if (notFound) {
    return <TransformerNotFound />;
  }

  // ============================================
  // Render
  // ============================================
  return (
    <ComponentErrorBoundary
      isLoading={loading.details}
      error={errors.details}
      onRetry={refetch}
      skeletonType="custom"
      customErrorMessages={TRANSFORMER_DETAILS_ERROR_MESSAGES}
    >
      <div className="space-y-6" data-testid="transformer-details-page">
        {/* Header */}
        {transformer && <TransformerDetailsHeader transformer={transformer} />}

        {/* Quick Stats */}
        {transformer && computedStats && (
          <QuickStatsCards
            transformer={transformer}
            avgEfficiency={computedStats.avgEfficiency}
            avgLoad={computedStats.avgLoad}
            totalFailures={computedStats.totalFailures}
            totalRepairCost={computedStats.totalRepairCost}
          />
        )}

        {/* Insights Banner */}
        <InsightsBanner
          actionItemCount={actionItemCount}
          onViewInsights={() => setActiveTab('insights')}
        />

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          data-testid="details-tabs"
        >
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="flex flex-wrap h-auto gap-1 p-1">
              {DETAIL_TABS.map((tab: any) => {
                const Icon = tab.icon;
                const badgeCount = tab.badge
                  ? (
                    {
                      indents: indents.length,
                      sparePartUsages: sparePartUsages.length,
                      failureReports: failureReports.length,
                      maintenanceRecords: maintenanceRecords.length,
                    } as any
                  )[tab.badge]
                  : null;

                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex items-center gap-2"
                    data-testid={`tab-${tab.value}`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                    {badgeCount !== null && ` (${badgeCount})`}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Tab Contents */}
            <TabsContent value="overview" className="mt-6">
              {transformer && <OverviewTab transformer={transformer} />}
            </TabsContent>

            <TabsContent value="indents" className="mt-6">
              <IndentsTab indents={indents} />
            </TabsContent>

            <TabsContent value="spare-parts" className="mt-6">
              <SparePartsTab
                sparePartUsages={sparePartUsages}
                analytics={analytics}
              />
            </TabsContent>

            <TabsContent value="failures" className="mt-6">
              <FailuresTab failureReports={failureReports} analytics={analytics} />
            </TabsContent>

            <TabsContent value="energy" className="mt-6">
              <EnergyTab energyReadings={energyReadings} analytics={analytics} />
            </TabsContent>

            <TabsContent value="maintenance" className="mt-6">
              <MaintenanceTab maintenanceRecords={maintenanceRecords} />
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              {analytics && <AnalyticsTab analytics={analytics} />}
            </TabsContent>

            <TabsContent value="scrap" className="mt-6">
              {scrapAnalysis && <ScrapTab scrapAnalysis={scrapAnalysis} />}
            </TabsContent>

            <TabsContent value="insights" className="mt-6">
              <InsightsTab insights={insights} />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </ComponentErrorBoundary>
  );
}

export default TransformerDetailsPage;