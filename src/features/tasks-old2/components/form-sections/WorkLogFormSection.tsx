import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
import { ClipboardList, Plus, Trash2, Upload } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { WorkLogEntry } from '../../tasks.types';

interface WorkLogFormSectionProps {
  data: WorkLogEntry[];
  isExpanded: boolean;
  onToggle: () => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: keyof WorkLogEntry, value: string) => void;
}

export function WorkLogFormSection({ 
  data, 
  isExpanded, 
  onToggle,
  onAdd,
  onRemove,
  onUpdate
}: WorkLogFormSectionProps) {
  return (
    <Card className="bg-card border-border overflow-hidden" data-testid="work-log-form-section">
      <SectionHeader 
        title="Work Log" 
        icon={ClipboardList} 
        isExpanded={isExpanded}
        onToggle={onToggle}
        color="bg-green-500/10 text-green-600"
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
              {data.map((log, index) => (
                <div 
                  key={log.id} 
                  className="p-4 border border-border rounded-lg bg-muted/20 space-y-4"
                  data-testid={`work-log-entry-${index}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">Work Log #{index + 1}</span>
                    {data.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemove(log.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        data-testid={`remove-work-log-${index}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Action Type</Label>
                      <Select 
                        value={log.actionType} 
                        onValueChange={(v) => onUpdate(log.id, 'actionType', v)}
                      >
                        <SelectTrigger className="bg-card" data-testid={`work-log-action-${index}`}>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="repair">🔧 Repair</SelectItem>
                          <SelectItem value="cleaning">🧹 Cleaning</SelectItem>
                          <SelectItem value="tightening">🔩 Tightening</SelectItem>
                          <SelectItem value="replacement">🔄 Replacement</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Man Hours</Label>
                      <Input
                        type="number"
                        step="0.5"
                        placeholder="e.g., 2.5"
                        value={log.manHours}
                        onChange={(e) => onUpdate(log.id, 'manHours', e.target.value)}
                        className="bg-card"
                        data-testid={`work-log-hours-${index}`}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select 
                        value={log.status} 
                        onValueChange={(v) => onUpdate(log.id, 'status', v)}
                      >
                        <SelectTrigger className="bg-card" data-testid={`work-log-status-${index}`}>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="completed">✅ Completed</SelectItem>
                          <SelectItem value="pending_followup">🔄 Pending Follow-up</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe the work performed..."
                      value={log.description}
                      onChange={(e) => onUpdate(log.id, 'description', e.target.value)}
                      className="bg-card"
                      data-testid={`work-log-description-${index}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Before Photo</Label>
                      <div 
                        className="border-2 border-dashed border-border rounded-lg p-3 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
                        data-testid={`work-log-before-photo-${index}`}
                      >
                        <Upload className="h-5 w-5 mx-auto text-muted-foreground" />
                        <p className="text-xs text-muted-foreground mt-1">Upload</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>After Photo</Label>
                      <div 
                        className="border-2 border-dashed border-border rounded-lg p-3 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
                        data-testid={`work-log-after-photo-${index}`}
                      >
                        <Upload className="h-5 w-5 mx-auto text-muted-foreground" />
                        <p className="text-xs text-muted-foreground mt-1">Upload</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                onClick={onAdd}
                className="w-full"
                data-testid="add-work-log-btn"
              >
                <Plus className="h-4 w-4 mr-2" /> Add Another Work Log Entry
              </Button>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}