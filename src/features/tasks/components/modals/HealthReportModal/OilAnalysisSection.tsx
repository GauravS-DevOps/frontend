import { ChevronDown, ChevronUp } from 'lucide-react';
import { OilAnalysis } from '../../../tasks.skip.types';

interface OilAnalysisSectionProps {
  data?: OilAnalysis;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: OilAnalysis) => void;
}

const defaultData: OilAnalysis = {
  sampleTaken: false,
  oilLevel: 'medium',
  oilColor: 'clear',
  oilClarity: 'transparent',
  isToppedUp: false,
  labReferenceNumber: ''
};

export function OilAnalysisSection({ 
  data = defaultData, 
  isExpanded, 
  onToggle, 
  onChange 
}: OilAnalysisSectionProps) {
  return (
    <div 
      className="border border-purple-200 dark:border-purple-800 rounded-lg overflow-hidden" 
      data-testid="oil-analysis-section"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30"
        data-testid="toggle-oil-analysis"
      >
        <span className="font-semibold text-purple-800 dark:text-purple-300">💧 Oil Analysis</span>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      
      {isExpanded && (
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Sample Taken</label>
            <div className="flex gap-2">
              {['Yes', 'No'].map(val => (
                <button
                  key={val}
                  onClick={() => onChange({ ...data, sampleTaken: val === 'Yes' })}
                  className={`flex-1 py-2 rounded-lg border transition-colors ${
                    data.sampleTaken === (val === 'Yes')
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                  data-testid={`sample-taken-${val.toLowerCase()}`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Oil Topped Up</label>
            <div className="flex gap-2">
              {['Yes', 'No'].map(val => (
                <button
                  key={val}
                  onClick={() => onChange({ ...data, isToppedUp: val === 'Yes' })}
                  className={`flex-1 py-2 rounded-lg border transition-colors ${
                    data.isToppedUp === (val === 'Yes')
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                  data-testid={`topped-up-${val.toLowerCase()}`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Oil Level</label>
            <select
              value={data.oilLevel}
              onChange={e => onChange({ ...data, oilLevel: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              data-testid="oil-level-select"
            >
              <option value="">Select...</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Oil Color</label>
            <select
              value={data.oilColor}
              onChange={e => onChange({ ...data, oilColor: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              data-testid="oil-color-select"
            >
              <option value="">Select...</option>
              <option value="clear">Clear</option>
              <option value="dark">Dark</option>
              <option value="cloudy">Cloudy</option>
              <option value="black">Black</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Oil Clarity</label>
            <select
              value={data.oilClarity}
              onChange={e => onChange({ ...data, oilClarity: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              data-testid="oil-clarity-select"
            >
              <option value="">Select...</option>
              <option value="transparent">Transparent</option>
              <option value="hazy">Hazy</option>
              <option value="opaque">Opaque</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Lab Reference Number</label>
            <input
              type="text"
              value={data.labReferenceNumber}
              onChange={e => onChange({ ...data, labReferenceNumber: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              placeholder="e.g., LAB-2025-0001"
              data-testid="lab-reference-input"
            />
          </div>
        </div>
      )}
    </div>
  );
}