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
import { AlertTriangle, CheckCircle2, Upload } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { IncidentReportForm } from '../../tasks.types';

interface IncidentReportFormSectionProps {
  data: IncidentReportForm;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (data: IncidentReportForm) => void;
}

export function IncidentReportFormSection({ 
  data, 
  isExpanded, 
  onToggle, 
  onChange 
}: IncidentReportFormSectionProps) {
  const updateField = <K extends keyof IncidentReportForm>(
    field: K, 
    value: IncidentReportForm[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card className="bg-card border-border overflow-hidden" data-testid="incident-report-form-section">
      <SectionHeader 
        title="Incident Report" 
        icon={AlertTriangle} 
        isExpanded={isExpanded}
        onToggle={onToggle}
        color="bg-red-500/10 text-red-600"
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
              <div className="space-y-2">
                <Label>Any Incident Occurred?</Label>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant={data.hasIncident ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => updateField('hasIncident', true)}
                    className={data.hasIncident ? 'bg-red-600 hover:bg-red-700' : ''}
                    data-testid="incident-yes"
                  >
                    <AlertTriangle className="h-4 w-4 mr-1" /> Yes, Report Incident
                  </Button>
                  <Button
                    type="button"
                    variant={!data.hasIncident ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => updateField('hasIncident', false)}
                    className={!data.hasIncident ? 'bg-green-600 hover:bg-green-700' : ''}
                    data-testid="incident-no"
                  >
                    <CheckCircle2 className="h-4 w-4 mr-1" /> No Incident
                  </Button>
                </div>
              </div>

              <AnimatePresence>
                {data.hasIncident && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4"
                  >
                    <div 
                      className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
                      data-testid="incident-warning-banner"
                    >
                      <p className="text-sm text-red-800 dark:text-red-200">
                        ⚠️ Please provide complete details about the incident for proper documentation and follow-up.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Incident Type *</Label>
                        <Select 
                          value={data.incidentType} 
                          onValueChange={(v) => updateField('incidentType', v as any)}
                        >
                          <SelectTrigger className="bg-card" data-testid="incident-type-select">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fire">🔥 Fire</SelectItem>
                            <SelectItem value="theft">🔓 Theft</SelectItem>
                            <SelectItem value="vandalism">💔 Vandalism</SelectItem>
                            <SelectItem value="animal">🐾 Animal Interference</SelectItem>
                            <SelectItem value="explosion">💥 Explosion</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Severity *</Label>
                        <Select 
                          value={data.severity} 
                          onValueChange={(v) => updateField('severity', v as any)}
                        >
                          <SelectTrigger className="bg-card" data-testid="incident-severity-select">
                            <SelectValue placeholder="Select severity" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">🟢 Low</SelectItem>
                            <SelectItem value="medium">🟡 Medium</SelectItem>
                            <SelectItem value="high">🔴 High</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Incident Description *</Label>
                      <Textarea
                        placeholder="Describe what happened..."
                        value={data.description}
                        onChange={(e) => updateField('description', e.target.value)}
                        className="bg-card min-h-[100px]"
                        data-testid="incident-description-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Immediate Action Taken</Label>
                      <Textarea
                        placeholder="Describe any immediate actions taken..."
                        value={data.immediateAction}
                        onChange={(e) => updateField('immediateAction', e.target.value)}
                        className="bg-card"
                        data-testid="incident-action-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Photo Evidence</Label>
                      <div 
                        className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
                        data-testid="incident-photo-dropzone"
                      >
                        <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-1" />
                        <p className="text-sm text-muted-foreground">Upload incident photos</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}