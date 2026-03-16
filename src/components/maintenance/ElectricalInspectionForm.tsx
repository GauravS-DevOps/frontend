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
import { Camera, Upload, Zap, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import {
  ElectricalInspection,
  ElectricalInspectionFormData,
} from '../../types/maintenance.types';

interface ElectricalInspectionFormProps {
  existingData?: ElectricalInspection;
  onSubmit: (data: ElectricalInspectionFormData) => Promise<void>;
  isSubmitting?: boolean;
  readOnly?: boolean;
}

export const ElectricalInspectionForm: React.FC<ElectricalInspectionFormProps> = ({
  existingData,
  onSubmit,
  isSubmitting = false,
  readOnly = false,
}) => {
  const [formData, setFormData] = useState<ElectricalInspectionFormData>({
    irValuePrimaryMohm: existingData?.irValuePrimaryMohm ?? 0,
    irValueSecondaryMohm: existingData?.irValueSecondaryMohm ?? 0,
    windingResistanceOhm: existingData?.windingResistanceOhm ?? 0,
    voltageRatioV1V2: existingData?.voltageRatioV1V2 ?? 0,
    magneticBalanceAmp: existingData?.magneticBalanceAmp ?? 0,
    oilBdvKv: existingData?.oilBdvKv ?? 0,
    loadCurrent: existingData?.loadCurrent,
    temperatureRise: existingData?.temperatureRise,
    voltageHV: existingData?.voltageHV,
    voltageLV: existingData?.voltageLV,
    testResult: existingData?.testResult ?? 'Pass',
    notes: existingData?.notes ?? '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const updateField = <K extends keyof ElectricalInspectionFormData>(
    field: K,
    value: ElectricalInspectionFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Read-only view
  if (readOnly && existingData) {
    return (
      <div className="space-y-6">
        {/* Test Result Banner */}
        <Card className={`${
          existingData.testResult === 'Pass' ? 'bg-green-50 border-green-200' :
          existingData.testResult === 'Fail' ? 'bg-red-50 border-red-200' :
          'bg-yellow-50 border-yellow-200'
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              {existingData.testResult === 'Pass' ? (
                <CheckCircle className="h-10 w-10 text-green-600" />
              ) : existingData.testResult === 'Fail' ? (
                <XCircle className="h-10 w-10 text-red-600" />
              ) : (
                <AlertTriangle className="h-10 w-10 text-yellow-600" />
              )}
              <div>
                <h3 className="text-xl font-bold">Test Result: {existingData.testResult}</h3>
                <p className="text-sm text-muted-foreground">
                  All electrical parameters have been measured and recorded
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* IR Values */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Insulation Resistance (IR) Values
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Primary (HV)</p>
                <p className="text-3xl font-bold">{existingData.irValuePrimaryMohm}</p>
                <p className="text-sm">MΩ</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Secondary (LV)</p>
                <p className="text-3xl font-bold">{existingData.irValueSecondaryMohm}</p>
                <p className="text-sm">MΩ</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Measurements Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Electrical Measurements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground">Winding Resistance</p>
                <p className="text-xl font-bold">{existingData.windingResistanceOhm} Ω</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground">Voltage Ratio (V1/V2)</p>
                <p className="text-xl font-bold">{existingData.voltageRatioV1V2}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground">Magnetic Balance</p>
                <p className="text-xl font-bold">{existingData.magneticBalanceAmp} A</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground">Oil BDV</p>
                <p className="text-xl font-bold">{existingData.oilBdvKv} kV</p>
              </div>
              {existingData.loadCurrent && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Load Current</p>
                  <p className="text-xl font-bold">{existingData.loadCurrent} A</p>
                </div>
              )}
              {existingData.temperatureRise && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Temperature Rise</p>
                  <p className="text-xl font-bold">{existingData.temperatureRise}°C</p>
                </div>
              )}
              {existingData.voltageHV && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Voltage (HV)</p>
                  <p className="text-xl font-bold">{existingData.voltageHV} kV</p>
                </div>
              )}
              {existingData.voltageLV && (
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Voltage (LV)</p>
                  <p className="text-xl font-bold">{existingData.voltageLV} kV</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Test Report Image */}
        {existingData.testReportImageUrl && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Test Equipment Reading</CardTitle>
            </CardHeader>
            <CardContent>
              <img
                src={existingData.testReportImageUrl}
                alt="Test report"
                className="rounded-lg max-h-64 object-contain"
              />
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
      {/* IR Values */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Insulation Resistance (IR) Values</CardTitle>
          <CardDescription>Measure and record IR values in MegaOhms</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="irValuePrimaryMohm">Primary (HV) IR Value (MΩ)</Label>
              <Input
                id="irValuePrimaryMohm"
                type="number"
                step="0.1"
                value={formData.irValuePrimaryMohm}
                onChange={(e) => updateField('irValuePrimaryMohm', parseFloat(e.target.value) || 0)}
                placeholder="Enter IR value"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="irValueSecondaryMohm">Secondary (LV) IR Value (MΩ)</Label>
              <Input
                id="irValueSecondaryMohm"
                type="number"
                step="0.1"
                value={formData.irValueSecondaryMohm}
                onChange={(e) => updateField('irValueSecondaryMohm', parseFloat(e.target.value) || 0)}
                placeholder="Enter IR value"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Winding & Voltage Tests */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Winding & Voltage Tests</CardTitle>
          <CardDescription>Record winding resistance and voltage measurements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="windingResistanceOhm">Winding Resistance (Ω)</Label>
              <Input
                id="windingResistanceOhm"
                type="number"
                step="0.01"
                value={formData.windingResistanceOhm}
                onChange={(e) => updateField('windingResistanceOhm', parseFloat(e.target.value) || 0)}
                placeholder="Enter resistance"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="voltageRatioV1V2">Voltage Ratio (V1/V2)</Label>
              <Input
                id="voltageRatioV1V2"
                type="number"
                step="0.1"
                value={formData.voltageRatioV1V2}
                onChange={(e) => updateField('voltageRatioV1V2', parseFloat(e.target.value) || 0)}
                placeholder="Enter ratio"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="magneticBalanceAmp">Magnetic Balance (A)</Label>
              <Input
                id="magneticBalanceAmp"
                type="number"
                step="0.01"
                value={formData.magneticBalanceAmp}
                onChange={(e) => updateField('magneticBalanceAmp', parseFloat(e.target.value) || 0)}
                placeholder="Enter current"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="oilBdvKv">Oil BDV (kV)</Label>
              <Input
                id="oilBdvKv"
                type="number"
                step="0.1"
                value={formData.oilBdvKv}
                onChange={(e) => updateField('oilBdvKv', parseFloat(e.target.value) || 0)}
                placeholder="Enter BDV"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="voltageHV">Voltage HV (kV)</Label>
              <Input
                id="voltageHV"
                type="number"
                step="0.1"
                value={formData.voltageHV || ''}
                onChange={(e) => updateField('voltageHV', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="voltageLV">Voltage LV (kV)</Label>
              <Input
                id="voltageLV"
                type="number"
                step="0.001"
                value={formData.voltageLV || ''}
                onChange={(e) => updateField('voltageLV', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Measurements */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Additional Measurements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="loadCurrent">Load Current (A)</Label>
              <Input
                id="loadCurrent"
                type="number"
                step="0.1"
                value={formData.loadCurrent || ''}
                onChange={(e) => updateField('loadCurrent', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="temperatureRise">Temperature Rise (°C)</Label>
              <Input
                id="temperatureRise"
                type="number"
                step="0.1"
                value={formData.temperatureRise || ''}
                onChange={(e) => updateField('temperatureRise', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Result */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Test Result</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="testResult">Overall Test Result</Label>
              <Select
                value={formData.testResult}
                onValueChange={(value) => updateField('testResult', value as 'Pass' | 'Fail' | 'Conditional')}
              >
                <SelectTrigger id="testResult">
                  <SelectValue placeholder="Select result" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pass">Pass</SelectItem>
                  <SelectItem value="Fail">Fail</SelectItem>
                  <SelectItem value="Conditional">Conditional</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="border-2 border-dashed rounded-lg p-6 text-center">
              <Camera className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Upload photo of test equipment reading
              </p>
              <Button type="button" variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload Photo
              </Button>
            </div>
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
          {isSubmitting ? 'Submitting...' : 'Submit Electrical Testing'}
        </Button>
      </div>
    </form>
  );
};

export default ElectricalInspectionForm;
