import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Zap, Upload } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { ElectricalTestForm } from '../../tasks.types';

interface ElectricalTestFormSectionProps {
  data: ElectricalTestForm;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: ElectricalTestForm) => void;
}

const fields = [
  { 
    key: 'irValuePrimary' as const, 
    label: 'IR Value Primary (MΩ)', 
    placeholder: 'e.g., 520.5',
    hint: 'Acceptable: > 500 MΩ' 
  },
  { 
    key: 'irValueSecondary' as const, 
    label: 'IR Value Secondary (MΩ)', 
    placeholder: 'e.g., 480.2',
    hint: 'Acceptable: > 450 MΩ' 
  },
  { 
    key: 'windingResistance' as const, 
    label: 'Winding Resistance (Ω)', 
    placeholder: 'e.g., 0.45',
    hint: '' 
  },
  { 
    key: 'voltageRatio' as const, 
    label: 'Voltage Ratio', 
    placeholder: 'e.g., 27.5',
    hint: '' 
  },
  { 
    key: 'magneticBalance' as const, 
    label: 'Magnetic Balance (A)', 
    placeholder: 'e.g., 1.2',
    hint: '' 
  },
  { 
    key: 'oilBDV' as const, 
    label: 'Oil BDV (kV)', 
    placeholder: 'e.g., 45',
    hint: 'Acceptable: > 40 kV' 
  },
];

export function ElectricalTestFormSection({ 
  data, 
  isExpanded, 
  onToggle, 
  onChange 
}: ElectricalTestFormSectionProps) {
  const updateField = <K extends keyof ElectricalTestForm>(
    field: K, 
    value: ElectricalTestForm[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="bg-card border-border overflow-hidden" data-testid="electrical-test-form-section">
      <SectionHeader 
        title="Electrical Test" 
        icon={Zap} 
        isExpanded={isExpanded}
        onToggle={onToggle}
        color="bg-yellow-500/10 text-yellow-600"
      />
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CardContent className="space-y-4 pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fields.map((field) => (
                  <div key={field.key} className="space-y-2">
                    <Label>{field.label}</Label>
                    <Input
                      type="number"
                      step="0.1"
                      placeholder={field.placeholder}
                      value={data[field.key]}
                      onChange={(e) => updateField(field.key, e.target.value)}
                      className="bg-card"
                      data-testid={`electrical-${field.key}-input`}
                    />
                    {field.hint && (
                      <p className="text-xs text-muted-foreground">{field.hint}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Label>Test Report Photo</Label>
                <div 
                  className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
                  data-testid="electrical-report-dropzone"
                >
                  <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-1" />
                  <p className="text-sm text-muted-foreground">Upload test report</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  placeholder="Test observations..."
                  value={data.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  className="bg-card"
                  data-testid="electrical-notes-input"
                />
              </div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}