import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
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
import { Camera, Upload, Eye, CheckCircle, XCircle } from 'lucide-react';
import {
  VisualInspection,
  VisualInspectionFormData,
  RustingBodyDamage,
  BushingCondition,
  EarthingCondition,
  SilicaGelColor,
  BodyHeatStatus,
} from '../../types/maintenance.types';

interface VisualInspectionFormProps {
  existingData?: VisualInspection;
  onSubmit: (data: VisualInspectionFormData) => Promise<void>;
  isSubmitting?: boolean;
  readOnly?: boolean;
}

export const VisualInspectionForm: React.FC<VisualInspectionFormProps> = ({
  existingData,
  onSubmit,
  isSubmitting = false,
  readOnly = false,
}) => {
  const [formData, setFormData] = useState<VisualInspectionFormData>({
    oilLeakage: existingData?.oilLeakage ?? false,
    rustingBodyDamage: existingData?.rustingBodyDamage ?? 'None',
    bushingCondition: existingData?.bushingCondition ?? 'Intact',
    earthingCondition: existingData?.earthingCondition ?? 'Connected',
    silicaGelColor: existingData?.silicaGelColor ?? 'Blue',
    bodyHeatStatus: existingData?.bodyHeatStatus ?? 'Normal',
    tankCondition: existingData?.tankCondition ?? '',
    paintCondition: existingData?.paintCondition ?? '',
    foundationCondition: existingData?.foundationCondition ?? '',
    breatherCondition: existingData?.breatherCondition ?? '',
    overallCleanliness: existingData?.overallCleanliness ?? '',
    remarks: existingData?.remarks ?? '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const updateField = <K extends keyof VisualInspectionFormData>(
    field: K,
    value: VisualInspectionFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Read-only view
  if (readOnly && existingData) {
    return (
      <div className="space-y-6">
        {/* Status Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Card className={existingData.oilLeakage ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}>
            <CardContent className="p-4 flex items-center gap-3">
              {existingData.oilLeakage ? (
                <XCircle className="h-5 w-5 text-red-600" />
              ) : (
                <CheckCircle className="h-5 w-5 text-green-600" />
              )}
              <div>
                <p className="text-sm font-medium">Oil Leakage</p>
                <p className="text-sm">{existingData.oilLeakage ? 'Yes' : 'No'}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-muted-foreground">Rusting/Body Damage</p>
              <Badge variant={existingData.rustingBodyDamage === 'None' ? 'default' : existingData.rustingBodyDamage === 'Minor' ? 'secondary' : 'destructive'}>
                {existingData.rustingBodyDamage}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-muted-foreground">Bushing Condition</p>
              <Badge variant={existingData.bushingCondition === 'Intact' ? 'default' : 'destructive'}>
                {existingData.bushingCondition}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-muted-foreground">Earthing Condition</p>
              <Badge variant={existingData.earthingCondition === 'Connected' ? 'default' : 'destructive'}>
                {existingData.earthingCondition}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-muted-foreground">Silica Gel Color</p>
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full ${
                  existingData.silicaGelColor === 'Blue' ? 'bg-blue-500' :
                  existingData.silicaGelColor === 'Pink' ? 'bg-pink-500' :
                  existingData.silicaGelColor === 'Orange' ? 'bg-orange-500' :
                  'bg-gray-300'
                }`} />
                <span className="text-sm font-medium">{existingData.silicaGelColor}</span>
              </div>
            </CardContent>
          </Card>

          <Card className={existingData.bodyHeatStatus === 'Overheating' ? 'border-red-200 bg-red-50' : ''}>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-muted-foreground">Body Heat Status</p>
              <Badge variant={existingData.bodyHeatStatus === 'Normal' ? 'default' : 'destructive'}>
                {existingData.bodyHeatStatus}
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Additional Conditions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Additional Conditions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {existingData.tankCondition && (
                <div>
                  <p className="text-sm text-muted-foreground">Tank Condition</p>
                  <p className="font-medium">{existingData.tankCondition}</p>
                </div>
              )}
              {existingData.paintCondition && (
                <div>
                  <p className="text-sm text-muted-foreground">Paint Condition</p>
                  <p className="font-medium">{existingData.paintCondition}</p>
                </div>
              )}
              {existingData.foundationCondition && (
                <div>
                  <p className="text-sm text-muted-foreground">Foundation</p>
                  <p className="font-medium">{existingData.foundationCondition}</p>
                </div>
              )}
              {existingData.breatherCondition && (
                <div>
                  <p className="text-sm text-muted-foreground">Breather</p>
                  <p className="font-medium">{existingData.breatherCondition}</p>
                </div>
              )}
              {existingData.overallCleanliness && (
                <div>
                  <p className="text-sm text-muted-foreground">Cleanliness</p>
                  <p className="font-medium">{existingData.overallCleanliness}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Photos */}
        {existingData.photoUrls && existingData.photoUrls.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Attached Photos ({existingData.photoUrls.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                {existingData.photoUrls.map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`Inspection photo ${index + 1}`}
                    className="rounded-lg object-cover aspect-square"
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Remarks */}
        {existingData.remarks && (
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-base">Notes & Observations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{existingData.remarks}</p>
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
      {/* Primary Checks */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Primary Visual Checks</CardTitle>
          <CardDescription>Perform eyes-on assessment of the transformer</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="oilLeakage">Oil Leakage Detected?</Label>
              <p className="text-sm text-muted-foreground">Check for any visible oil leaks</p>
            </div>
            <Switch
              id="oilLeakage"
              checked={formData.oilLeakage}
              onCheckedChange={(checked) => updateField('oilLeakage', checked)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rustingBodyDamage">Rusting / Body Damage</Label>
              <Select
                value={formData.rustingBodyDamage}
                onValueChange={(value) => updateField('rustingBodyDamage', value as RustingBodyDamage)}
              >
                <SelectTrigger id="rustingBodyDamage">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="None">None</SelectItem>
                  <SelectItem value="Minor">Minor</SelectItem>
                  <SelectItem value="Severe">Severe</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bushingCondition">Bushing Condition</Label>
              <Select
                value={formData.bushingCondition}
                onValueChange={(value) => updateField('bushingCondition', value as BushingCondition)}
              >
                <SelectTrigger id="bushingCondition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Intact">Intact</SelectItem>
                  <SelectItem value="Chipped">Chipped</SelectItem>
                  <SelectItem value="Cracked">Cracked</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="earthingCondition">Earthing Condition</Label>
              <Select
                value={formData.earthingCondition}
                onValueChange={(value) => updateField('earthingCondition', value as EarthingCondition)}
              >
                <SelectTrigger id="earthingCondition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Connected">Connected</SelectItem>
                  <SelectItem value="Loose">Loose</SelectItem>
                  <SelectItem value="Disconnected">Disconnected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="silicaGelColor">Silica Gel Color</Label>
              <Select
                value={formData.silicaGelColor}
                onValueChange={(value) => updateField('silicaGelColor', value as SilicaGelColor)}
              >
                <SelectTrigger id="silicaGelColor">
                  <SelectValue placeholder="Select color" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Blue">Blue (Healthy)</SelectItem>
                  <SelectItem value="Pink">Pink (Saturated)</SelectItem>
                  <SelectItem value="Orange">Orange (Warning)</SelectItem>
                  <SelectItem value="White">White (Exhausted)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bodyHeatStatus">Body Heat Status</Label>
              <Select
                value={formData.bodyHeatStatus}
                onValueChange={(value) => updateField('bodyHeatStatus', value as BodyHeatStatus)}
              >
                <SelectTrigger id="bodyHeatStatus">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Overheating">Overheating</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Conditions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Additional Conditions</CardTitle>
          <CardDescription>Rate the condition of other components</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tankCondition">Tank Condition</Label>
              <Select
                value={formData.tankCondition || ''}
                onValueChange={(value) => updateField('tankCondition', value)}
              >
                <SelectTrigger id="tankCondition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paintCondition">Paint Condition</Label>
              <Select
                value={formData.paintCondition || ''}
                onValueChange={(value) => updateField('paintCondition', value)}
              >
                <SelectTrigger id="paintCondition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="foundationCondition">Foundation Condition</Label>
              <Select
                value={formData.foundationCondition || ''}
                onValueChange={(value) => updateField('foundationCondition', value)}
              >
                <SelectTrigger id="foundationCondition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="breatherCondition">Breather Condition</Label>
              <Select
                value={formData.breatherCondition || ''}
                onValueChange={(value) => updateField('breatherCondition', value)}
              >
                <SelectTrigger id="breatherCondition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="overallCleanliness">Overall Cleanliness</Label>
              <Select
                value={formData.overallCleanliness || ''}
                onValueChange={(value) => updateField('overallCleanliness', value)}
              >
                <SelectTrigger id="overallCleanliness">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Photo Documentation</CardTitle>
          <CardDescription>Attach photos of the inspection</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed rounded-lg p-8 text-center">
            <Camera className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground mb-2">
              Drag and drop photos here, or click to select
            </p>
            <Button type="button" variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Upload Photos
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Remarks */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notes & Observations</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Enter any additional observations or notes..."
            value={formData.remarks}
            onChange={(e) => updateField('remarks', e.target.value)}
            rows={4}
          />
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Visual Inspection'}
        </Button>
      </div>
    </form>
  );
};

export default VisualInspectionForm;
