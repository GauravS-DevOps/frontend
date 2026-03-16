import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lightbulb, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Feature components
import { TaskBasicsSection } from '@/features/tasks/components/form-sections/TaskBasicsSection';
import { AssetSelectionSection } from '@/features/tasks/components/form-sections/AssetSelectionSection';
import { AssignmentSection } from '@/features/tasks/components/form-sections/AssignmentSection';
import { InstructionsSection } from '@/features/tasks/components/form-sections/InstructionsSection';

// Inspection form sections
import { VisualInspectionFormSection } from '@/features/tasks/components/form-sections/VisualInspectionFormSection';
import { ElectricalTestFormSection } from '@/features/tasks/components/form-sections/ElectricalTestFormSection';
import { OilAnalysisFormSection } from '@/features/tasks/components/form-sections/OilAnalysisFormSection';
import { WorkLogFormSection } from '@/features/tasks/components/form-sections/WorkLogFormSection';
import { SparePartsFormSection } from '@/features/tasks/components/form-sections/SparePartsFormSection';
import { IncidentReportFormSection } from '@/features/tasks/components/form-sections/IncidentReportFormSection';

// Hooks & Services
import { useTaskForm } from '@/features/tasks/hooks/useTaskForm';
import { taskService } from '@/api/services/task.service';

// Types & Config
import { AssetSearchResult, Engineer } from '@/features/tasks/tasks.skip.types';
import { taskTypeOptions } from '@/features/tasks/tasks.config';

export function CreateTaskPage() {
  const navigate = useNavigate();
  const [assets, setAssets] = useState<AssetSearchResult[]>([]);
  const [staff, setStaff] = useState<Engineer[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const {
    formData,
    selectedDate,
    visualInspection,
    electricalTest,
    oilAnalysis,
    workLogs,
    spareParts,
    incidentReport,
    expandedSections,
    isSubmitting,
    error,
    updateFormField,
    handleDateChange,
    toggleSection,
    setVisualInspection,
    setElectricalTest,
    setOilAnalysis,
    addWorkLog,
    removeWorkLog,
    updateWorkLog,
    addSparePart,
    removeSparePart,
    updateSparePart,
    setIncidentReport,
    handleSubmit,
  } = useTaskForm();

  // Load assets and staff
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setLoadError(null);

        const [assetsData, staffData] = await Promise.all([
          taskService.getAssets(),
          taskService.getAvailableEngineers(),
        ]);

        setAssets(assetsData);
        setStaff(staffData);
      } catch (err) {
        console.error('Failed to load data:', err);
        setLoadError('Failed to load required data. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Determine which sections to show based on task type
  const showVisualInspection = ['routine_inspection', 'maintenance'].includes(formData.taskType);
  const showElectricalTest = ['routine_inspection', 'maintenance', 'installation'].includes(formData.taskType);
  const showOilAnalysis = ['routine_inspection', 'maintenance', 'oil_topup'].includes(formData.taskType);
  const showWorkLog = ['maintenance', 'emergency', 'installation', 'decommission'].includes(formData.taskType);
  const showSpareParts = ['maintenance', 'emergency', 'installation'].includes(formData.taskType);
  const showIncidentReport = ['emergency', 'maintenance'].includes(formData.taskType);

  const selectedTaskType = taskTypeOptions.find(t => t.value === formData.taskType);

  if (loading) {
    return (
      <div
        className="flex items-center justify-center h-[60vh]"
        data-testid="create-task-loading"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading form data...</p>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div
        className="flex flex-col items-center justify-center h-[60vh]"
        data-testid="create-task-error"
      >
        <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">Error Loading Data</h1>
        <p className="text-muted-foreground mb-4">{loadError}</p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/tasks')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tasks
          </Button>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto" data-testid="create-task-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/tasks')}
          data-testid="back-btn"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Create New Task</h1>
          <p className="text-muted-foreground">Fill in the details to create a new field task</p>
        </div>
      </motion.div>

      {/* Error Alert */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Alert variant="destructive" data-testid="form-error-alert">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </motion.div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(false);
        }}
        className="space-y-6"
      >


        {/* Section 2: Asset Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AssetSelectionSection
            selectedAssetId={formData.assetId}
            assets={assets}
            onSelect={(assetId) => updateFormField('assetId', assetId)}
          />
        </motion.div>

        {/* Section 1: Task Basics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <TaskBasicsSection
            formData={formData}
            onChange={updateFormField}
          />
        </motion.div>

        {/* Task Type Specific Sections */}
        {false && <AnimatePresence mode="wait">
          {formData.taskType && (
            <motion.div
              key="task-type-sections"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Info Banner */}
              <div
                className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg"
                data-testid="task-type-info-banner"
              >
                <Lightbulb className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-sm text-foreground">
                  Based on the selected task type <strong>"{selectedTaskType?.label}"</strong>,
                  the following inspection sections are available.
                </p>
              </div>

              {/* Visual Inspection */}
              {showVisualInspection && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <VisualInspectionFormSection
                    data={visualInspection}
                    isExpanded={expandedSections.visual}
                    onToggle={() => toggleSection('visual')}
                    onChange={setVisualInspection}
                  />
                </motion.div>
              )}

              {/* Electrical Test */}
              {showElectricalTest && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <ElectricalTestFormSection
                    data={electricalTest}
                    isExpanded={expandedSections.electrical}
                    onToggle={() => toggleSection('electrical')}
                    onChange={setElectricalTest}
                  />
                </motion.div>
              )}

              {/* Oil Analysis */}
              {showOilAnalysis && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <OilAnalysisFormSection
                    data={oilAnalysis}
                    isExpanded={expandedSections.oil}
                    onToggle={() => toggleSection('oil')}
                    onChange={setOilAnalysis}
                  />
                </motion.div>
              )}

              {/* Work Log */}
              {showWorkLog && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <WorkLogFormSection
                    data={workLogs}
                    isExpanded={expandedSections.worklog}
                    onToggle={() => toggleSection('worklog')}
                    onAdd={addWorkLog}
                    onRemove={removeWorkLog}
                    onUpdate={updateWorkLog}
                  />
                </motion.div>
              )}

              {/* Spare Parts */}
              {showSpareParts && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <SparePartsFormSection
                    data={spareParts}
                    isExpanded={expandedSections.spareparts}
                    onToggle={() => toggleSection('spareparts')}
                    onAdd={addSparePart}
                    onRemove={removeSparePart}
                    onUpdate={updateSparePart}
                  />
                </motion.div>
              )}

              {/* Incident Report */}
              {showIncidentReport && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <IncidentReportFormSection
                    data={incidentReport}
                    isExpanded={expandedSections.incident}
                    onToggle={() => toggleSection('incident')}
                    onChange={setIncidentReport}
                  />
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>}


        {/* Section 3: Assignment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <AssignmentSection
            formData={formData}
            staff={staff}
            onChange={updateFormField}
            onDateChange={handleDateChange}
            selectedDate={selectedDate}
          />
        </motion.div>

        {/* Section 4: Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <InstructionsSection
            adminInstructions={formData.adminInstructions}
            onChange={(value) => updateFormField('adminInstructions', value)}
          />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-end gap-4 pt-4 pb-8"
        >
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/tasks')}
            disabled={isSubmitting}
            data-testid="cancel-btn"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => handleSubmit(true)}
            disabled={isSubmitting}
            data-testid="save-draft-btn"
          >
            {isSubmitting ? 'Saving...' : 'Save as Draft'}
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            data-testid="create-assign-btn"
          >
            {isSubmitting ? 'Creating...' : 'Create & Assign'}
          </Button>
        </motion.div>
      </form>
    </div>
  );
}

export default CreateTaskPage;