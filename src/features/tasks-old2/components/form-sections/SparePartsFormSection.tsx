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
import { Package, Plus, Trash2, Upload } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { SparePartEntry } from '../../tasks.types';

interface SparePartsFormSectionProps {
  data: SparePartEntry[];
  isExpanded: boolean;
  onToggle: () => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: keyof SparePartEntry, value: string) => void;
}

export function SparePartsFormSection({ 
  data, 
  isExpanded, 
  onToggle,
  onAdd,
  onRemove,
  onUpdate
}: SparePartsFormSectionProps) {
  return (
    <Card className="bg-card border-border overflow-hidden" data-testid="spare-parts-form-section">
      <SectionHeader 
        title="Spare Parts Used" 
        icon={Package} 
        isExpanded={isExpanded}
        onToggle={onToggle}
        color="bg-orange-500/10 text-orange-600"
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
              {data.map((part, index) => (
                <div 
                  key={part.id} 
                  className="p-4 border border-border rounded-lg bg-muted/20 space-y-4"
                  data-testid={`spare-part-entry-${index}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">Part #{index + 1}</span>
                    {data.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemove(part.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        data-testid={`remove-spare-part-${index}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Part Name</Label>
                      <Input
                        placeholder="e.g., Gasket Ring"
                        value={part.partName}
                        onChange={(e) => onUpdate(part.id, 'partName', e.target.value)}
                        className="bg-card"
                        data-testid={`spare-part-name-${index}`}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Part Code</Label>
                      <Input
                        placeholder="e.g., GR-01"
                        value={part.partCode}
                        onChange={(e) => onUpdate(part.id, 'partCode', e.target.value)}
                        className="bg-card"
                        data-testid={`spare-part-code-${index}`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label>Quantity</Label>
                        <Input
                          type="number"
                          min="1"
                          placeholder="1"
                          value={part.quantity}
                          onChange={(e) => onUpdate(part.id, 'quantity', e.target.value)}
                          className="bg-card"
                          data-testid={`spare-part-qty-${index}`}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Unit</Label>
                        <Select 
                          value={part.unit} 
                          onValueChange={(v) => onUpdate(part.id, 'unit', v)}
                        >
                          <SelectTrigger className="bg-card" data-testid={`spare-part-unit-${index}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pcs">Pcs</SelectItem>
                            <SelectItem value="kg">Kg</SelectItem>
                            <SelectItem value="ltr">Ltr</SelectItem>
                            <SelectItem value="mtr">Mtr</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Reason for Replacement</Label>
                      <Select 
                        value={part.reason} 
                        onValueChange={(v) => onUpdate(part.id, 'reason', v)}
                      >
                        <SelectTrigger className="bg-card" data-testid={`spare-part-reason-${index}`}>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wear_tear">Wear & Tear</SelectItem>
                          <SelectItem value="broken">Broken</SelectItem>
                          <SelectItem value="upgrade">Upgrade</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Old Part Disposal</Label>
                      <Select 
                        value={part.disposalMethod} 
                        onValueChange={(v) => onUpdate(part.id, 'disposalMethod', v)}
                      >
                        <SelectTrigger className="bg-card" data-testid={`spare-part-disposal-${index}`}>
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="scrap">♻️ Scrap</SelectItem>
                          <SelectItem value="refurbish">🔧 Refurbish</SelectItem>
                          <SelectItem value="bin">🗑️ Bin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Old Part Photo</Label>
                    <div 
                      className="border-2 border-dashed border-border rounded-lg p-3 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
                      data-testid={`spare-part-photo-${index}`}
                    >
                      <Upload className="h-5 w-5 mx-auto text-muted-foreground" />
                      <p className="text-xs text-muted-foreground mt-1">Upload old part photo</p>
                    </div>
                  </div>
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                onClick={onAdd}
                className="w-full"
                data-testid="add-spare-part-btn"
              >
                <Plus className="h-4 w-4 mr-2" /> Add Another Spare Part
              </Button>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}