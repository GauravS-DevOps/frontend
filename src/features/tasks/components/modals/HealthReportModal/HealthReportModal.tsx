import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Task, HealthReport } from '../../../tasks.skip.types';
import { VisualInspectionSection } from './VisualInspectionSection';
import { ElectricalTestSection } from './ElectricalTestSection';
import { OilAnalysisSection } from './OilAnalysisSection';
import { WorkLogSection } from './WorkLogSection';
import { SparePartsSection } from './SparePartsSection';
import { IncidentReportSection } from './IncidentReportSection';

interface HealthReportModalProps {
  isOpen: boolean;
  task: Task | null;
  initialReport?: HealthReport;
  onClose: () => void;
  onSave: (report: HealthReport) => void;
  onSaveDraft: (report: HealthReport) => void;
}

export function HealthReportModal({ 
  isOpen, 
  task, 
  initialReport,
  onClose, 
  onSave,
  onSaveDraft
}: HealthReportModalProps) {
  const [healthReport, setHealthReport] = useState<HealthReport>(initialReport || {});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    visualInspection: true,
    electricalTest: false,
    oilAnalysis: false,
    workLogs: false,
    spareParts: false,
    incidentReport: false
  });

  if (!task) return null;

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSave = () => {
    onSave(healthReport);
    onClose();
  };

  const handleSaveDraft = () => {
    onSaveDraft(healthReport);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 overflow-y-auto"
          onClick={onClose}
          data-testid="health-report-modal"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="bg-card rounded-xl shadow-xl max-w-4xl w-full my-8"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Health Report - {task.taskCode}
                </h2>
                <p className="text-sm text-muted-foreground">{task.title}</p>
              </div>
              <button 
                onClick={onClose} 
                className="p-1 hover:bg-muted rounded-md"
                data-testid="close-health-report-modal-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <VisualInspectionSection
                data={healthReport.visualInspection}
                isExpanded={expandedSections.visualInspection}
                onToggle={() => toggleSection('visualInspection')}
                onChange={(data) => setHealthReport(prev => ({ ...prev, visualInspection: data }))}
              />

              <ElectricalTestSection
                data={healthReport.electricalTest}
                isExpanded={expandedSections.electricalTest}
                onToggle={() => toggleSection('electricalTest')}
                onChange={(data) => setHealthReport(prev => ({ ...prev, electricalTest: data }))}
              />

              <OilAnalysisSection
                data={healthReport.oilAnalysis}
                isExpanded={expandedSections.oilAnalysis}
                onToggle={() => toggleSection('oilAnalysis')}
                onChange={(data) => setHealthReport(prev => ({ ...prev, oilAnalysis: data }))}
              />

              <WorkLogSection
                data={healthReport.workLogs || []}
                isExpanded={expandedSections.workLogs}
                onToggle={() => toggleSection('workLogs')}
                onChange={(data) => setHealthReport(prev => ({ ...prev, workLogs: data }))}
              />

              <SparePartsSection
                data={healthReport.spareParts || []}
                isExpanded={expandedSections.spareParts}
                onToggle={() => toggleSection('spareParts')}
                onChange={(data) => setHealthReport(prev => ({ ...prev, spareParts: data }))}
              />

              <IncidentReportSection
                data={healthReport.incidentReport}
                isExpanded={expandedSections.incidentReport}
                onToggle={() => toggleSection('incidentReport')}
                onChange={(data) => setHealthReport(prev => ({ ...prev, incidentReport: data }))}
              />
            </div>

            {/* Footer */}
            <div className="flex gap-3 p-6 border-t border-border">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={onClose}
                data-testid="cancel-health-report-btn"
              >
                Cancel
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleSaveDraft}
                data-testid="save-draft-btn"
              >
                Save Draft
              </Button>
              <Button 
                className="flex-1" 
                onClick={handleSave}
                data-testid="submit-health-report-btn"
              >
                Submit Report
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}