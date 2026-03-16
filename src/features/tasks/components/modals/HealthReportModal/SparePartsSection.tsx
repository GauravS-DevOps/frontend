import { ChevronDown, ChevronUp } from 'lucide-react';
import { SparePartEntry, PartReason, DisposalMethod } from '../../../tasks.skip.types';

interface SparePartsSectionProps {
  data: SparePartEntry[];
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: SparePartEntry[]) => void;
}

const reasons: PartReason[] = ['wear_tear', 'broken', 'upgrade'];
const disposalMethods: DisposalMethod[] = ['scrap', 'refurbish', 'bin'];
const units = ['pcs', 'kg', 'ltr', 'mtr'];

export function SparePartsSection({ 
  data, 
  isExpanded, 
  onToggle, 
  onChange 
}: SparePartsSectionProps) {
  const addPart = () => {
    const newPart: SparePartEntry = {
      id: Date.now().toString(),
      partName: '',
      partCode: '',
      quantity: 1,
      unit: 'pcs',
      reason: 'wear_tear',
      disposalMethod: 'scrap'
    };
    onChange([...data, newPart]);
  };

  const removePart = (id: string) => {
    onChange(data.filter(part => part.id !== id));
  };

  const updatePart = (id: string, updates: Partial<SparePartEntry>) => {
    onChange(data.map(part => 
      part.id === id ? { ...part, ...updates } : part
    ));
  };

  const formatReason = (reason: PartReason): string => {
    const labels: Record<PartReason, string> = {
      wear_tear: 'Wear & Tear',
      broken: 'Broken',
      upgrade: 'Upgrade'
    };
    return labels[reason];
  };

  return (
    <div 
      className="border border-orange-200 dark:border-orange-800 rounded-lg overflow-hidden" 
      data-testid="spare-parts-section"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30"
        data-testid="toggle-spare-parts"
      >
        <span className="font-semibold text-orange-800 dark:text-orange-300">
          🔩 Spare Parts Used ({data.length})
        </span>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      
      {isExpanded && (
        <div className="p-4 space-y-4">
          {data.map((part, index) => (
            <div 
              key={part.id} 
              className="p-3 bg-muted/30 rounded-lg space-y-3"
              data-testid={`spare-part-entry-${index}`}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">Part #{index + 1}</span>
                <button
                  onClick={() => removePart(part.id)}
                  className="text-red-600 hover:text-red-700 text-sm"
                  data-testid={`remove-spare-part-${index}`}
                >
                  Remove
                </button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <input
                  value={part.partName}
                  onChange={e => updatePart(part.id, { partName: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  placeholder="Part Name"
                  data-testid={`part-name-${index}`}
                />
                
                <input
                  value={part.partCode}
                  onChange={e => updatePart(part.id, { partCode: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  placeholder="Part Code"
                  data-testid={`part-code-${index}`}
                />
                
                <input
                  type="number"
                  value={part.quantity}
                  onChange={e => updatePart(part.id, { quantity: parseInt(e.target.value) || 0 })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  placeholder="Qty"
                  data-testid={`part-quantity-${index}`}
                />
                
                <select
                  value={part.unit}
                  onChange={e => updatePart(part.id, { unit: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  data-testid={`part-unit-${index}`}
                >
                  {units.map(unit => (
                    <option key={unit} value={unit}>{unit.toUpperCase()}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={part.reason}
                  onChange={e => updatePart(part.id, { reason: e.target.value as PartReason })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  data-testid={`part-reason-${index}`}
                >
                  {reasons.map(reason => (
                    <option key={reason} value={reason}>{formatReason(reason)}</option>
                  ))}
                </select>
                
                <select
                  value={part.disposalMethod}
                  onChange={e => updatePart(part.id, { disposalMethod: e.target.value as DisposalMethod })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  data-testid={`part-disposal-${index}`}
                >
                  {disposalMethods.map(method => (
                    <option key={method} value={method}>
                      {method.charAt(0).toUpperCase() + method.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
          
          <button
            onClick={addPart}
            className="w-full py-2 border-2 border-dashed border-border rounded-lg text-muted-foreground hover:bg-muted/30 transition-colors"
            data-testid="add-spare-part-btn"
          >
            + Add Spare Part
          </button>
        </div>
      )}
    </div>
  );
}