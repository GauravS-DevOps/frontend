import { ChevronDown, ChevronUp } from 'lucide-react';
import { WorkLogEntry, ActionType } from '../../../tasks.skip.types';

interface WorkLogSectionProps {
  data: WorkLogEntry[];
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: WorkLogEntry[]) => void;
}

const actionTypes: ActionType[] = ['repair', 'cleaning', 'tightening', 'replacement'];

export function WorkLogSection({ 
  data, 
  isExpanded, 
  onToggle, 
  onChange 
}: WorkLogSectionProps) {
  const addEntry = () => {
    const newEntry: WorkLogEntry = {
      id: Date.now().toString(),
      actionType: 'repair',
      description: '',
      manHours: 0,
      status: 'completed'
    };
    onChange([...data, newEntry]);
  };

  const removeEntry = (id: string) => {
    onChange(data.filter(entry => entry.id !== id));
  };

  const updateEntry = (id: string, updates: Partial<WorkLogEntry>) => {
    onChange(data.map(entry => 
      entry.id === id ? { ...entry, ...updates } : entry
    ));
  };

  return (
    <div 
      className="border border-green-200 dark:border-green-800 rounded-lg overflow-hidden" 
      data-testid="work-log-section"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30"
        data-testid="toggle-work-log"
      >
        <span className="font-semibold text-green-800 dark:text-green-300">
          🔧 Work Log ({data.length})
        </span>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      
      {isExpanded && (
        <div className="p-4 space-y-4">
          {data.map((log, index) => (
            <div 
              key={log.id} 
              className="p-3 bg-muted/30 rounded-lg space-y-3"
              data-testid={`work-log-entry-${index}`}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">Work Entry #{index + 1}</span>
                <button
                  onClick={() => removeEntry(log.id)}
                  className="text-red-600 hover:text-red-700 text-sm"
                  data-testid={`remove-work-log-${index}`}
                >
                  Remove
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={log.actionType}
                  onChange={e => updateEntry(log.id, { actionType: e.target.value as ActionType })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  data-testid={`work-log-action-${index}`}
                >
                  {actionTypes.map(type => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
                
                <input
                  type="number"
                  step="0.1"
                  value={log.manHours}
                  onChange={e => updateEntry(log.id, { manHours: parseFloat(e.target.value) || 0 })}
                  className="px-3 py-2 rounded-lg border border-border bg-background"
                  placeholder="Man Hours"
                  data-testid={`work-log-hours-${index}`}
                />
              </div>
              
              <textarea
                value={log.description}
                onChange={e => updateEntry(log.id, { description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background resize-none"
                rows={2}
                placeholder="Description of work done..."
                data-testid={`work-log-description-${index}`}
              />
            </div>
          ))}
          
          <button
            onClick={addEntry}
            className="w-full py-2 border-2 border-dashed border-border rounded-lg text-muted-foreground hover:bg-muted/30 transition-colors"
            data-testid="add-work-log-btn"
          >
            + Add Work Entry
          </button>
        </div>
      )}
    </div>
  );
}