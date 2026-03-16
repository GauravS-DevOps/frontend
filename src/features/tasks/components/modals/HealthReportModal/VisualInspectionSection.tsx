import { ChevronDown, ChevronUp } from 'lucide-react';
import { VisualInspection } from '../../../tasks.skip.types';

interface VisualInspectionSectionProps {
  data?: VisualInspection;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: VisualInspection) => void;
}

export function VisualInspectionSection({ 
  data = {
    oilLeakage: false,
    rustingDamage: 'none',
    bushingCondition: 'intact',
    earthingCondition: 'connected',
    silicaGelColor: 'blue',
    bodyHeat: 'normal',
    remarks: ''
  }, 
  isExpanded, 
  onToggle, 
  onChange 
}: VisualInspectionSectionProps) {
  return (
    <div className="border border-blue-200 dark:border-blue-800 rounded-lg overflow-hidden" data-testid="visual-inspection-section">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30"
        data-testid="toggle-visual-inspection"
      >
        <span className="font-semibold text-blue-800 dark:text-blue-300">👁️ Visual Inspection</span>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      
      {isExpanded && (
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Oil Leakage</label>
            <div className="flex gap-2">
              {['Yes', 'No'].map(val => (
                <button
                  key={val}
                  onClick={() => onChange({ ...data, oilLeakage: val === 'Yes' })}
                  className={`flex-1 py-2 rounded-lg border transition-colors ${
                    (data.oilLeakage === (val === 'Yes'))
                      ? val === 'Yes' ? 'bg-red-100 border-red-500 text-red-700' : 'bg-green-100 border-green-500 text-green-700'
                      : 'border-border hover:bg-muted'
                  }`}
                  data-testid={`oil-leakage-${val.toLowerCase()}`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Rusting/Body Damage</label>
            <div className="flex gap-2">
              {(['none', 'minor', 'severe'] as const).map(val => (
                <button
                  key={val}
                  onClick={() => onChange({ ...data, rustingDamage: val })}
                  className={`flex-1 py-2 rounded-lg border transition-colors capitalize ${
                    data.rustingDamage === val
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                  data-testid={`rusting-damage-${val}`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Bushing Condition</label>
            <select
              value={data.bushingCondition}
              onChange={e => onChange({ ...data, bushingCondition: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              data-testid="bushing-condition-select"
            >
              <option value="">Select...</option>
              <option value="intact">Intact</option>
              <option value="chipped">Chipped</option>
              <option value="cracked">Cracked</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Earthing Condition</label>
            <select
              value={data.earthingCondition}
              onChange={e => onChange({ ...data, earthingCondition: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              data-testid="earthing-condition-select"
            >
              <option value="">Select...</option>
              <option value="connected">Connected</option>
              <option value="loose">Loose</option>
              <option value="disconnected">Disconnected</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Silica Gel Color</label>
            <div className="flex gap-2">
              {[
                { value: 'blue' as const, color: 'bg-blue-500' },
                { value: 'pink' as const, color: 'bg-pink-500' },
                { value: 'orange' as const, color: 'bg-orange-500' },
                { value: 'white' as const, color: 'bg-gray-200' }
              ].map(opt => (
                <button
                  key={opt.value}
                  onClick={() => onChange({ ...data, silicaGelColor: opt.value })}
                  className={`flex-1 py-2 rounded-lg border transition-colors capitalize flex items-center justify-center gap-2 ${
                    data.silicaGelColor === opt.value
                      ? 'border-primary ring-2 ring-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                  data-testid={`silica-gel-${opt.value}`}
                >
                  <span className={`w-3 h-3 rounded-full ${opt.color}`}></span>
                  {opt.value}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Body Heat</label>
            <div className="flex gap-2">
              {(['normal', 'overheating'] as const).map(val => (
                <button
                  key={val}
                  onClick={() => onChange({ ...data, bodyHeat: val })}
                  className={`flex-1 py-2 rounded-lg border transition-colors capitalize ${
                    data.bodyHeat === val
                      ? val === 'normal' ? 'bg-green-100 border-green-500 text-green-700' : 'bg-red-100 border-red-500 text-red-700'
                      : 'border-border hover:bg-muted'
                  }`}
                  data-testid={`body-heat-${val}`}
                >
                  {val === 'normal' ? '✅ Normal' : '🔥 Overheating'}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-muted-foreground mb-2">Remarks</label>
            <textarea
              value={data.remarks}
              onChange={e => onChange({ ...data, remarks: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background resize-none"
              rows={2}
              placeholder="Enter any observations..."
              data-testid="visual-inspection-remarks"
            />
          </div>
        </div>
      )}
    </div>
  );
}