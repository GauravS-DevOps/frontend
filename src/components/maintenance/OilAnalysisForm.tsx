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
import { Switch } from '../ui/switch';
import { Droplet, TestTube, Beaker } from 'lucide-react';
import {
  OilAnalysis,
  OilAnalysisFormData,
  OilLevelStatus,
  OilColor,
  OilClarity,
} from '../../types/maintenance.types';

interface OilAnalysisFormProps {
  existingData?: OilAnalysis;
  onSubmit: (data: OilAnalysisFormData) => Promise<void>;
  isSubmitting?: boolean;
  readOnly?: boolean;
}

export const OilAnalysisForm: React.FC<OilAnalysisFormProps> = ({
  existingData,
  onSubmit,
  isSubmitting = false,
  readOnly = false,
}) => {
  const [formData, setFormData] = useState<OilAnalysisFormData>({
    sampleTaken: existingData?.sampleTaken ?? false,
    oilLevelStatus: existingData?.oilLevelStatus ?? 'Medium',
    oilColor: existingData?.oilColor ?? 'Clear',
    oilClarity: existingData?.oilClarity ?? 'Transparent',
    isToppedUp: existingData?.isToppedUp ?? false,
    moistureContent: existingData?.moistureContent,
    bdvValue: existingData?.bdvValue,
    acidity: existingData?.acidity,
    labReferenceNumber: existingData?.labReferenceNumber ?? '',
    labTestRequired: existingData?.labTestRequired ?? false,
    sampleId: existingData?.sampleId ?? '',
    notes: existingData?.notes ?? '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const updateField = <K extends keyof OilAnalysisFormData>(
    field: K,
    value: OilAnalysisFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getOilLevelColor = (level: OilLevelStatus) => {
    switch (level) {
      case 'High': return 'bg-blue-500';
      case 'Medium': return 'bg-green-500';
      case 'Low': return 'bg-yellow-500';
      case 'Critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // Read-only view
  if (readOnly && existingData) {
    return (
      <div className="space-y-6">
        {/* Oil Level Visual */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Droplet className="h-4 w-4" />
              Oil Level Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-32 border-2 border-gray-300 rounded-lg overflow-hidden">
                <div 
                  className={`absolute bottom-0 left-0 right-0 ${getOilLevelColor(existingData.oilLevelStatus)} transition-all`}
                  style={{ 
                    height: existingData.oilLevelStatus === 'High' ? '90%' : 
                            existingData.oilLevelStatus === 'Medium' ? '60%' :
                            existingData.oilLevelStatus === 'Low' ? '30%' : '15%'
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold drop-shadow-md">
                    {existingData.oilLevelStatus}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <Badge variant={existingData.isToppedUp ? 'default' : 'secondary'}>
                  {existingData.isToppedUp ? 'Topped Up' : 'Not Topped Up'}
                </Badge>
                {existingData.sampleTaken && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <TestTube className="h-3 w-3" />
                    Sample Taken
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Oil Condition */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Oil Condition</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground">Color</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`w-4 h-4 rounded-full ${
                    existingData.oilColor === 'Clear' ? 'bg-yellow-200' :
                    existingData.oilColor === 'Dark' ? 'bg-amber-700' :
                    existingData.oilColor === 'Cloudy' ? 'bg-gray-300' :
                    'bg-gray-900'
                  }`} />
                  <span className="font-medium">{existingData.oilColor}</span>
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground">Clarity</p>
                <p className="font-medium">{existingData.oilClarity}</p>
              </div>
              {existingData.moistureContent !== undefined && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Moisture Content</p>
                  <p className="font-medium">{existingData.moistureContent} ppm</p>
                </div>
              )}
              {existingData.bdvValue !== undefined && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">BDV Value</p>
                  <p className="font-medium">{existingData.bdvValue} kV</p>
                </div>
              )}
              {existingData.acidity !== undefined && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Acidity</p>
                  <p className="font-medium">{existingData.acidity} mg KOH/g</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Lab Information */}
        {(existingData.labTestRequired || existingData.labReferenceNumber || existingData.sampleId) && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Beaker className="h-4 w-4" />
                Lab Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {existingData.sampleId && (
                  <div>
                    <p className="text-sm text-muted-foreground">Sample ID</p>
                    <p className="font-medium font-mono">{existingData.sampleId}</p>
                  </div>
                )}
                {existingData.labReferenceNumber && (
                  <div>
                    <p className="text-sm text-muted-foreground">Lab Reference</p>
                    <p className="font-medium font-mono">{existingData.labReferenceNumber}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Lab Test Required</p>
                  <Badge variant={existingData.labTestRequired ? 'default' : 'secondary'}>
                    {existingData.labTestRequired ? 'Yes' : 'No'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notes */}
        {existingData.notes && (
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-base">Notes & Observations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{existingData.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Submission Info */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Submitted by: {existingData.submittedBy}</span>
          <span>Submitted at: {new Date(existingData.submittedAt).toLocaleString()}</span>
        </div>
      </div>
    );
  }

  // Editable form
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Oil Level */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Oil Level & Status</CardTitle>
          <CardDescription>Check the current oil level and condition</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="oilLevelStatus">Oil Level Status</Label>
              <Select
                value={formData.oilLevelStatus}
                onValueChange={(value) => updateField('oilLevelStatus', value as OilLevelStatus)}
              >
                <SelectTrigger id="oilLevelStatus">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="isToppedUp">Oil Topped Up?</Label>
                <p className="text-sm text-muted-foreground">Was oil added during this visit?</p>
              </div>
              <Switch
                id="isToppedUp"
                checked={formData.isToppedUp}
                onCheckedChange={(checked) => updateField('isToppedUp', checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Oil Condition */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Oil Condition</CardTitle>
          <CardDescription>Visual assessment of oil quality</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="oilColor">Oil Color</Label>
              <Select
                value={formData.oilColor}
                onValueChange={(value) => updateField('oilColor', value as OilColor)}
              >
                <SelectTrigger id="oilColor">
                  <SelectValue placeholder="Select color" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Clear">Clear (Good)</SelectItem>
                  <SelectItem value="Dark">Dark (Used)</SelectItem>
                  <SelectItem value="Cloudy">Cloudy (Contaminated)</SelectItem>
                  <SelectItem value="Black">Black (Degraded)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="oilClarity">Oil Clarity</Label>
              <Select
                value={formData.oilClarity}
                onValueChange={(value) => updateField('oilClarity', value as OilClarity)}
              >
                <SelectTrigger id="oilClarity">
                  <SelectValue placeholder="Select clarity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Transparent">Transparent</SelectItem>
                  <SelectItem value="Hazy">Hazy</SelectItem>
                  <SelectItem value="Opaque">Opaque</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Measurements */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Oil Analysis Measurements</CardTitle>
          <CardDescription>Record test measurements if available</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="moistureContent">Moisture Content (ppm)</Label>
              <Input
                id="moistureContent"
                type="number"
                step="0.1"
                value={formData.moistureContent || ''}
                onChange={(e) => updateField('moistureContent', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bdvValue">BDV Value (kV)</Label>
              <Input
                id="bdvValue"
                type="number"
                step="0.1"
                value={formData.bdvValue || ''}
                onChange={(e) => updateField('bdvValue', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="acidity">Acidity (mg KOH/g)</Label>
              <Input
                id="acidity"
                type="number"
                step="0.01"
                value={formData.acidity || ''}
                onChange={(e) => updateField('acidity', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sample Collection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Sample Collection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="sampleTaken">Sample Taken?</Label>
              <p className="text-sm text-muted-foreground">Was an oil sample collected?</p>
            </div>
            <Switch
              id="sampleTaken"
              checked={formData.sampleTaken}
              onCheckedChange={(checked) => updateField('sampleTaken', checked)}
            />
          </div>

          {formData.sampleTaken && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sampleId">Sample ID</Label>
                <Input
                  id="sampleId"
                  value={formData.sampleId || ''}
                  onChange={(e) => updateField('sampleId', e.target.value)}
                  placeholder="Enter sample ID"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="labReferenceNumber">Lab Reference Number</Label>
                <Input
                  id="labReferenceNumber"
                  value={formData.labReferenceNumber || ''}
                  onChange={(e) => updateField('labReferenceNumber', e.target.value)}
                  placeholder="Optional"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="labTestRequired">Lab Test Required?</Label>
              <p className="text-sm text-muted-foreground">Does this sample need lab analysis?</p>
            </div>
            <Switch
              id="labTestRequired"
              checked={formData.labTestRequired}
              onCheckedChange={(checked) => updateField('labTestRequired', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notes & Observations</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Enter any additional observations or notes..."
            value={formData.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            rows={4}
          />
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Oil Analysis'}
        </Button>
      </div>
    </form>
  );
};

export default OilAnalysisForm;
