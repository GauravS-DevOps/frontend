import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { IncidentReport, IncidentType, IncidentSeverity } from '../../../tasks.skip.types';

interface IncidentReportSectionProps {
  data?: IncidentReport;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: IncidentReport) => void;
}

const defaultData: IncidentReport = {
  hasIncident: false
};

const incidentTypes: { value: IncidentType; label: string }[] = [
  { value: 'fire', label: '🔥 Fire' },
  { value: 'theft', label: '🔓 Theft' },
  { value: 'vandalism', label: '💥 Vandalism' },
  { value: 'animal', label: '🐒 Animal' },
  { value: 'explosion', label: '💣 Explosion' }
];

const severityOptions: { value: IncidentSeverity; label: string }[] = [
  { value: 'low', label: '🟢 Low' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'high', label: '🔴 High' }
];

export function IncidentReportSection({ 
  data = defaultData, 
  isExpanded, 
  onToggle, 
  onChange 
}: IncidentReportSectionProps) {
  return (
    <div 
      className="border border-red-200 dark:border-red-800 rounded-lg overflow-hidden" 
      data-testid="incident-report-section"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30"
        data-testid="toggle-incident-report"
      >
        <span className="font-semibold text-red-800 dark:text-red-300">⚠️ Incident Report</span>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      
      {isExpanded && (
        <div className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Any Incident Occurred?
            </label>
            <div className="flex gap-2">
              {['Yes', 'No'].map(val => (
                <button
                  key={val}
                  onClick={() => onChange({ ...data, hasIncident: val === 'Yes' })}
                  className={`flex-1 py-2 rounded-lg border transition-colors ${
                    data.hasIncident === (val === 'Yes')
                      ? val === 'Yes' 
                        ? 'bg-red-100 border-red-500 text-red-700' 
                        : 'bg-green-100 border-green-500 text-green-700'
                      : 'border-border hover:bg-muted'
                  }`}
                  data-testid={`incident-occurred-${val.toLowerCase()}`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
          
          {data.hasIncident && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4"
            >
              <div 
                className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800"
                data-testid="incident-warning"
              >
                <p className="text-red-700 dark:text-red-300 text-sm font-medium">
                  ⚠️ Incident reporting is mandatory. Please provide complete details.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Incident Type
                  </label>
                  <select
                    value={data.incidentType || ''}
                    onChange={e => onChange({ ...data, incidentType: e.target.value as IncidentType })}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                    data-testid="incident-type-select"
                  >
                    <option value="">Select...</option>
                    {incidentTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Severity
                  </label>
                  <select
                    value={data.severity || ''}
                    onChange={e => onChange({ ...data, severity: e.target.value as IncidentSeverity })}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                    data-testid="incident-severity-select"
                  >
                    <option value="">Select...</option>
                    {severityOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Description
                </label>
                <textarea
                  value={data.description || ''}
                  onChange={e => onChange({ ...data, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background resize-none"
                  rows={3}
                  placeholder="Describe what happened..."
                  data-testid="incident-description"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Immediate Action Taken
                </label>
                <textarea
                  value={data.immediateAction || ''}
                  onChange={e => onChange({ ...data, immediateAction: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background resize-none"
                  rows={2}
                  placeholder="What immediate action was taken?"
                  data-testid="incident-immediate-action"
                />
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}