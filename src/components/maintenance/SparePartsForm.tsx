import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Package, Camera, Upload, Plus, Trash2, DollarSign, Barcode } from 'lucide-react';
import {
  SparePartConsumed,
  SparePartConsumedFormData,
  SparePartReason,
  DisposalMethod,
} from '../../types/maintenance.types';

interface SparePartsFormProps {
  existingParts?: SparePartConsumed[];
  onAddPart: (data: SparePartConsumedFormData) => Promise<void>;
  onDeletePart?: (id: string) => Promise<void>;
  isSubmitting?: boolean;
  readOnly?: boolean;
}

export const SparePartsForm: React.FC<SparePartsFormProps> = ({
  existingParts = [],
  onAddPart,
  onDeletePart,
  isSubmitting = false,
  readOnly = false,
}) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState<SparePartConsumedFormData>({
    partName: '',
    partCodeSku: '',
    quantity: 1,
    reason: 'Wear & Tear',
    disposalMethod: 'Scrap',
    warrantyNotes: '',
    unitCost: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onAddPart(formData);
    setFormData({
      partName: '',
      partCodeSku: '',
      quantity: 1,
      reason: 'Wear & Tear',
      disposalMethod: 'Scrap',
      warrantyNotes: '',
      unitCost: 0,
    });
    setIsAddingNew(false);
  };

  const updateField = <K extends keyof SparePartConsumedFormData>(
    field: K,
    value: SparePartConsumedFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const totalCost = existingParts.reduce((sum, part) => sum + (part.totalCost || 0), 0);

  const getReasonColor = (reason: SparePartReason) => {
    switch (reason) {
      case 'Wear & Tear': return 'bg-yellow-100 text-yellow-800';
      case 'Broken': return 'bg-red-100 text-red-800';
      case 'Upgrade': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Read-only view
  if (readOnly) {
    return (
      <div className="space-y-6">
        {existingParts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No spare parts consumed for this session.</p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Summary Card */}
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="h-6 w-6 text-purple-600" />
                    <div>
                      <p className="font-medium">Parts Replaced</p>
                      <p className="text-sm text-muted-foreground">{existingParts.length} items</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Cost</p>
                    <p className="text-2xl font-bold text-purple-600">${totalCost.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Parts List */}
            <div className="space-y-3">
              {existingParts.map((part) => (
                <Card key={part.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{part.partName}</p>
                          <Badge className={getReasonColor(part.reason)}>{part.reason}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Barcode className="h-3 w-3" />
                            {part.partCodeSku}
                          </span>
                          <span>Qty: {part.quantity}</span>
                          <span>Disposal: {part.disposalMethod}</span>
                        </div>
                        {part.warrantyNotes && (
                          <p className="text-sm text-blue-600 mt-2">
                            Warranty: {part.warrantyNotes}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        {part.unitCost && (
                          <p className="text-sm text-muted-foreground">
                            ${part.unitCost} × {part.quantity}
                          </p>
                        )}
                        {part.totalCost && (
                          <p className="font-bold text-lg">${part.totalCost.toFixed(2)}</p>
                        )}
                      </div>
                    </div>
                    {part.oldPartPhotoUrl && (
                      <div className="mt-3">
                        <p className="text-xs text-muted-foreground mb-1">Old Part Photo:</p>
                        <img
                          src={part.oldPartPhotoUrl}
                          alt="Old part"
                          className="rounded-lg h-24 object-cover"
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  // Editable form
  return (
    <div className="space-y-6">
      {/* Summary */}
      {existingParts.length > 0 && (
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Parts Added: {existingParts.length}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Total Cost</p>
                <p className="text-xl font-bold text-purple-600">${totalCost.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Existing Parts */}
      {existingParts.length > 0 && (
        <div className="space-y-3">
          {existingParts.map((part) => (
            <Card key={part.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{part.partName}</p>
                      <p className="text-sm text-muted-foreground">
                        SKU: {part.partCodeSku} • Qty: {part.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getReasonColor(part.reason)}>{part.reason}</Badge>
                    {part.totalCost && (
                      <span className="font-medium">${part.totalCost.toFixed(2)}</span>
                    )}
                    {onDeletePart && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeletePart(part.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add New Part Button/Form */}
      {!isAddingNew ? (
        <Button onClick={() => setIsAddingNew(true)} className="w-full" variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          Add Spare Part
        </Button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add Spare Part</CardTitle>
              <CardDescription>Document parts consumed during maintenance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="partName">Part Name *</Label>
                  <Input
                    id="partName"
                    value={formData.partName}
                    onChange={(e) => updateField('partName', e.target.value)}
                    placeholder="Enter part name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="partCodeSku">Part Code / SKU *</Label>
                  <Input
                    id="partCodeSku"
                    value={formData.partCodeSku}
                    onChange={(e) => updateField('partCodeSku', e.target.value)}
                    placeholder="Enter SKU"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => updateField('quantity', parseInt(e.target.value) || 1)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unitCost">Unit Cost ($)</Label>
                  <Input
                    id="unitCost"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.unitCost || ''}
                    onChange={(e) => updateField('unitCost', parseFloat(e.target.value) || undefined)}
                    placeholder="Optional"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Replacement</Label>
                  <Select
                    value={formData.reason}
                    onValueChange={(value) => updateField('reason', value as SparePartReason)}
                  >
                    <SelectTrigger id="reason">
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Wear & Tear">Wear & Tear</SelectItem>
                      <SelectItem value="Broken">Broken</SelectItem>
                      <SelectItem value="Upgrade">Upgrade</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="disposalMethod">Disposal Method</Label>
                  <Select
                    value={formData.disposalMethod}
                    onValueChange={(value) => updateField('disposalMethod', value as DisposalMethod)}
                  >
                    <SelectTrigger id="disposalMethod">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Scrap">Scrap</SelectItem>
                      <SelectItem value="Refurbish">Refurbish</SelectItem>
                      <SelectItem value="Bin">Bin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPartBarcode">New Part Barcode</Label>
                <Input
                  id="newPartBarcode"
                  value={formData.newPartBarcode || ''}
                  onChange={(e) => updateField('newPartBarcode', e.target.value)}
                  placeholder="Scan or enter barcode"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="warrantyNotes">Warranty Notes</Label>
                <Textarea
                  id="warrantyNotes"
                  value={formData.warrantyNotes || ''}
                  onChange={(e) => updateField('warrantyNotes', e.target.value)}
                  placeholder="Any warranty information..."
                  rows={2}
                />
              </div>

              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <Camera className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">
                  Upload photo of old/replaced part
                </p>
                <Button type="button" variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Photo
                </Button>
              </div>

              {/* Calculated Total */}
              {formData.unitCost && formData.quantity > 0 && (
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Estimated Total:</span>
                    <span className="text-lg font-bold">
                      ${(formData.unitCost * formData.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsAddingNew(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting || !formData.partName || !formData.partCodeSku}
            >
              {isSubmitting ? 'Saving...' : 'Add Part'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default SparePartsForm;
