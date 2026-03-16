import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Droplets, CheckCircle2, XCircle } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { OilAnalysisForm } from '../../tasks.types';

interface OilAnalysisFormSectionProps {
  data: OilAnalysisForm;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: OilAnalysisForm) => void;
}

export function OilAnalysisFormSection({ 
  data, 
  isExpanded, 
  onToggle, 
  onChange 
}: OilAnalysisFormSectionProps) {
  const updateField = <K extends keyof OilAnalysisForm>(
    field: K, 
    value: OilAnalysisForm[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="bg-card border-border overflow-hidden" data-testid="oil-analysis-form-section">
      <SectionHeader 
        title="Oil Analysis" 
        icon={Droplets} 
        isExpanded={isExpanded}
        onToggle={onToggle}
        color="bg-purple-500/10 text-purple-600"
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
                {/* Sample Taken */}
                <div className="space-y-2">
                  <Label>Sample Taken?</Label>
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant={data.sampleTaken ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateField('sampleTaken', true)}
                      className={data.sampleTaken ? 'bg-green-600 hover:bg-green-700' : ''}
                      data-testid="sample-taken-yes"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-1" /> Yes
                    </Button>
                    <Button
                      type="button"
                      variant={!data.sampleTaken ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateField('sampleTaken', false)}
                      data-testid="sample-taken-no"
                    >
                      <XCircle className="h-4 w-4 mr-1" /> No
                    </Button>
                  </div>
                </div>

                {/* Topped Up */}
                <div className="space-y-2">
                  <Label>Oil Topped Up?</Label>
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant={data.isToppedUp ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateField('isToppedUp', true)}
                      className={data.isToppedUp ? 'bg-green-600 hover:bg-green-700' : ''}
                      data-testid="topped-up-yes"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-1" /> Yes
                    </Button>
                    <Button
                      type="button"
                      variant={!data.isToppedUp ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateField('isToppedUp', false)}
                      data-testid="topped-up-no"
                    >
                      <XCircle className="h-4 w-4 mr-1" /> No
                    </Button>
                  </div>
                </div>

                {/* Oil Level */}
                <div className="space-y-2">
                  <Label>Oil Level</Label>
                  <Select 
                    value={data.oilLevel} 
                    onValueChange={(v) => updateField('oilLevel', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="oil-level-select">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">🟢 High</SelectItem>
                      <SelectItem value="medium">🟡 Medium</SelectItem>
                      <SelectItem value="low">🟠 Low</SelectItem>
                      <SelectItem value="critical">🔴 Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Oil Color */}
                <div className="space-y-2">
                  <Label>Oil Color</Label>
                  <Select 
                    value={data.oilColor} 
                    onValueChange={(v) => updateField('oilColor', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="oil-color-select">
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="clear">🟢 Clear</SelectItem>
                      <SelectItem value="dark">🟡 Dark</SelectItem>
                      <SelectItem value="cloudy">🟠 Cloudy</SelectItem>
                      <SelectItem value="black">🔴 Black</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Oil Clarity */}
                <div className="space-y-2">
                  <Label>Oil Clarity</Label>
                  <Select 
                    value={data.oilClarity} 
                    onValueChange={(v) => updateField('oilClarity', v as any)}
                  >
                    <SelectTrigger className="bg-card" data-testid="oil-clarity-select">
                      <SelectValue placeholder="Select clarity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="transparent">🟢 Transparent</SelectItem>
                      <SelectItem value="hazy">🟡 Hazy</SelectItem>
                      <SelectItem value="opaque">🔴 Opaque</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Lab Reference */}
                <div className="space-y-2">
                  <Label>Lab Reference Number</Label>
                  <Input
                    placeholder="e.g., LAB-2025-0456"
                    value={data.labReferenceNumber}
                    onChange={(e) => updateField('labReferenceNumber', e.target.value)}
                    className="bg-card"
                    data-testid="lab-reference-input"
                  />
                </div>
              </div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}