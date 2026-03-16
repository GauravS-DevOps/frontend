import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Eye, Upload, CheckCircle2, XCircle } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { VisualInspectionForm } from '../../tasks.types';

interface VisualInspectionFormSectionProps {
  data: VisualInspectionForm;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: VisualInspectionForm) => void;
}

export function VisualInspectionFormSection({ 
  data, 
  isExpanded, 
  onToggle, 
  onChange 
}: VisualInspectionFormSectionProps) {
  const updateField = <K extends keyof VisualInspectionForm>(
    field: K, 
    value: VisualInspectionForm[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="bg-card border-border overflow-hidden" data-testid="visual-inspection-form-section">
      <SectionHeader 
        title="Visual Inspection" 
        icon={Eye} 
        isExpanded={isExpanded}
        onToggle={onToggle}
        color="bg-blue-500/10 text-blue-600"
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
                {/* Oil Leakage */}
                <div className="space-y-2">
                  <Label>Oil Leakage Detected?</Label>
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant={data.oilLeakage ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateField('oilLeakage', true)}
                      className={data.oilLeakage ? 'bg-red-600 hover:bg-red-700' : ''}
                      data-testid="oil-leakage-yes"
                    >
                      <XCircle className="h-4 w-4 mr-1" /> Yes
                    </Button>
                    <Button
                      type="button"
                      variant={!data.oilLeakage ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateField('oilLeakage', false)}
                      className={!data.oilLeakage ? 'bg-green-600 hover:bg-green-700' : ''}
                      data-testid="oil-leakage-no"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-1" /> No
                    </Button>
                  </div>
                </div>

                {/* Rusting/Damage */}
                <div className="space-y-2">
                  <Label>Rusting/Body Damage</Label>
                  <Select 
                    value={data.rustingDamage} 
                    onValueChange={(v) => updateField('rustingDamage', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="rusting-damage-select">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">🟢 None</SelectItem>
                      <SelectItem value="minor">🟡 Minor</SelectItem>
                      <SelectItem value="severe">🔴 Severe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Bushing Condition */}
                <div className="space-y-2">
                  <Label>Bushing Condition</Label>
                  <Select 
                    value={data.bushingCondition} 
                    onValueChange={(v) => updateField('bushingCondition', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="bushing-condition-select">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="intact">🟢 Intact</SelectItem>
                      <SelectItem value="chipped">🟡 Chipped</SelectItem>
                      <SelectItem value="cracked">🔴 Cracked</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Earthing Condition */}
                <div className="space-y-2">
                  <Label>Earthing Condition</Label>
                  <Select 
                    value={data.earthingCondition} 
                    onValueChange={(v) => updateField('earthingCondition', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="earthing-condition-select">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="connected">🟢 Connected</SelectItem>
                      <SelectItem value="loose">🟡 Loose</SelectItem>
                      <SelectItem value="disconnected">🔴 Disconnected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Silica Gel Color */}
                <div className="space-y-2">
                  <Label>Silica Gel Color</Label>
                  <Select 
                    value={data.silicaGelColor} 
                    onValueChange={(v) => updateField('silicaGelColor', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="silica-gel-color-select">
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blue">🔵 Blue (Good)</SelectItem>
                      <SelectItem value="pink">🟣 Pink (Needs attention)</SelectItem>
                      <SelectItem value="orange">🟠 Orange (Replace soon)</SelectItem>
                      <SelectItem value="white">⚪ White (Replace)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Body Heat */}
                <div className="space-y-2">
                  <Label>Body Heat</Label>
                  <Select 
                    value={data.bodyHeat} 
                    onValueChange={(v) => updateField('bodyHeat', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="body-heat-select">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">🟢 Normal</SelectItem>
                      <SelectItem value="overheating">🔴 Overheating</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Visual Inspection Photos</Label>
                <div 
                  className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
                  data-testid="visual-photos-dropzone"
                >
                  <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-1" />
                  <p className="text-sm text-muted-foreground">Upload photos</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Remarks</Label>
                <Textarea
                  placeholder="Additional observations..."
                  value={data.remarks}
                  onChange={(e) => updateField('remarks', e.target.value)}
                  className="bg-card"
                  data-testid="visual-remarks-input"
                />
              </div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}