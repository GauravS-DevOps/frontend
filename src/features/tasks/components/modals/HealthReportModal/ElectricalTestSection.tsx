import { ChevronDown, ChevronUp } from 'lucide-react';
import { ElectricalTest } from '../../../tasks.skip.types';

interface ElectricalTestSectionProps {
  data?: ElectricalTest;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: ElectricalTest) => void;
}

const defaultData: ElectricalTest = {
  irValuePrimary: 0,
  irValueSecondary: 0,
  windingResistance: 0,
  voltageRatio: 0,
  magneticBalance: 0,
  oilBDV: 0,
  notes: ''
};

const fields = [
  { key: 'irValuePrimary' as const, label: 'IR Value Primary (MΩ)', hint: '≥500 MΩ' },
  { key: 'irValueSecondary' as const, label: 'IR Value Secondary (MΩ)', hint: '≥500 MΩ' },
  { key: 'windingResistance' as const, label: 'Winding Resistance (Ω)', hint: '' },
  { key: 'voltageRatio' as const, label: 'Voltage Ratio', hint: '' },
  { key: 'magneticBalance' as const, label: 'Magnetic Balance (A)', hint: '' },
  { key: 'oilBDV' as const, label: 'Oil BDV (kV)', hint: '≥50 kV optimal' }
];

export function ElectricalTestSection({ 
  data = defaultData, 
  isExpanded, 
  onToggle, 
  onChange 
}: ElectricalTestSectionProps) {
  return (
    <div 
      className="border border-yellow-200 dark:border-yellow-800 rounded-lg overflow-hidden" 
      data-testid="electrical-test-section"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 hover:bg-yellow-100 dark:hover:bg-yellow-900/30"
        data-testid="toggle-electrical-test"
      >
        <span className="font-semibold text-yellow-800 dark:text-yellow-300">⚡ Electrical Test</span>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      
      {isExpanded && (
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {fields.map(field => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                {field.label}
              </label>
              <input
                type="number"
                step="0.01"
                value={data[field.key] || ''}
                onChange={e => onChange({ 
                  ...data, 
                  [field.key]: parseFloat(e.target.value) || 0 
                })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                data-testid={`electrical-${field.key}`}
              />
              {field.hint && (
                <p className="text-xs text-muted-foreground mt-1">{field.hint}</p>
              )}
            </div>
          ))}
          
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-muted-foreground mb-1">Notes</label>
            <textarea
              value={data.notes || ''}
              onChange={e => onChange({ ...data, notes: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background resize-none"
              rows={2}
              placeholder="Enter test notes..."
              data-testid="electrical-test-notes"
            />
          </div>
        </div>
      )}
    </div>
  );
}