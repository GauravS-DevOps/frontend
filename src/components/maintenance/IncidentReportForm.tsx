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
import { AlertTriangle, Camera, Upload, Shield, CheckCircle, XCircle, Phone } from 'lucide-react';
import {
  IncidentReport,
  IncidentReportFormData,
  IncidentType,
  Severity,
} from '../../types/maintenance.types';

interface IncidentReportFormProps {
  existingData?: IncidentReport;
  onSubmit: (data: IncidentReportFormData) => Promise<void>;
  isSubmitting?: boolean;
  readOnly?: boolean;
}

export const IncidentReportForm: React.FC<IncidentReportFormProps> = ({
  existingData,
  onSubmit,
  isSubmitting = false,
  readOnly = false,
}) => {
  const [formData, setFormData] = useState<IncidentReportFormData>({
    hasIncident: existingData?.hasIncident ?? false,
    incidentType: existingData?.incidentType,
    severity: existingData?.severity,
    description: existingData?.description ?? '',
    immediateActionTaken: existingData?.immediateActionTaken ?? '',
    reportedToAuthorities: existingData?.reportedToAuthorities ?? false,
    authoritiesContactInfo: existingData?.authoritiesContactInfo ?? '',
    followUpRequired: existingData?.followUpRequired ?? false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const updateField = <K extends keyof IncidentReportFormData>(
    field: K,
    value: IncidentReportFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getIncidentIcon = (type?: IncidentType) => {
    switch (type) {
      case 'Fire': return '🔥';
      case 'Theft': return '🚨';
      case 'Vandalism': return '💢';
      case 'Animal Intrusion': return '🐾';
      case 'Explosion': return '💥';
      default: return '⚠️';
    }
  };

  // Read-only view
  if (readOnly && existingData) {
    if (!existingData.hasIncident) {
      return (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <CheckCircle className="h-12 w-12 text-green-600" />
              <div>
                <h3 className="text-xl font-bold text-green-900">No Incident Reported</h3>
                <p className="text-sm text-green-700">
                  No safety incidents or concerns were observed during this inspection.
                </p>
              </div>
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              Submitted by {existingData.submittedBy} at {new Date(existingData.submittedAt).toLocaleString()}
            </div>
          </CardContent>
        </Card>
      );
    }

    return (
      <div className="space-y-6">
        {/* Incident Alert Banner */}
        <Card className={`border-2 ${getSeverityColor(existingData.severity!)}`}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <span className="text-4xl">{getIncidentIcon(existingData.incidentType)}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold">{existingData.incidentType} Incident</h3>
                  <Badge className={getSeverityColor(existingData.severity!)}>
                    {existingData.severity} Severity
                  </Badge>
                </div>
                <p className="text-sm">{existingData.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Immediate Action */}
        {existingData.immediateActionTaken && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Immediate Action Taken
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{existingData.immediateActionTaken}</p>
            </CardContent>
          </Card>
        )}

        {/* Authorities */}
        {existingData.reportedToAuthorities && (
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium text-blue-900">Reported to Authorities</p>
                  {existingData.authoritiesContactInfo && (
                    <p className="text-sm text-blue-700">{existingData.authoritiesContactInfo}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Follow-up Required */}
        {existingData.followUpRequired && (
          <Card className="bg-orange-50 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <p className="font-medium text-orange-900">Follow-up Required</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Photo Evidence */}
        {existingData.photoEvidenceUrls && existingData.photoEvidenceUrls.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Photo Evidence</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {existingData.photoEvidenceUrls.map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`Evidence ${index + 1}`}
                    className="rounded-lg object-cover aspect-square"
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Submission Info */}
        <div className="text-sm text-muted-foreground">
          Submitted by {existingData.submittedBy} at {new Date(existingData.submittedAt).toLocaleString()}
        </div>
      </div>
    );
  }

  // Editable form
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Incident Toggle */}
      <Card className={formData.hasIncident ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {formData.hasIncident ? (
                <XCircle className="h-10 w-10 text-red-600" />
              ) : (
                <CheckCircle className="h-10 w-10 text-green-600" />
              )}
              <div>
                <h3 className="text-lg font-bold">
                  {formData.hasIncident ? 'Incident Detected' : 'No Incident'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {formData.hasIncident 
                    ? 'Please provide details about the incident'
                    : 'Toggle on if you need to report an incident'}
                </p>
              </div>
            </div>
            <Switch
              checked={formData.hasIncident}
              onCheckedChange={(checked) => updateField('hasIncident', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Incident Details (shown only if hasIncident) */}
      {formData.hasIncident && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Incident Details</CardTitle>
              <CardDescription>Provide information about the incident</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="incidentType">Incident Type *</Label>
                  <Select
                    value={formData.incidentType}
                    onValueChange={(value) => updateField('incidentType', value as IncidentType)}
                  >
                    <SelectTrigger id="incidentType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fire">🔥 Fire</SelectItem>
                      <SelectItem value="Theft">🚨 Theft</SelectItem>
                      <SelectItem value="Vandalism">💢 Vandalism</SelectItem>
                      <SelectItem value="Animal Intrusion">🐾 Animal Intrusion</SelectItem>
                      <SelectItem value="Explosion">💥 Explosion</SelectItem>
                      <SelectItem value="Other">⚠️ Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="severity">Severity Level *</Label>
                  <Select
                    value={formData.severity}
                    onValueChange={(value) => updateField('severity', value as Severity)}
                  >
                    <SelectTrigger id="severity">
                      <SelectValue placeholder="Select severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low - Minor issue</SelectItem>
                      <SelectItem value="Medium">Medium - Needs attention</SelectItem>
                      <SelectItem value="High">High - Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description || ''}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Describe what happened in detail..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="immediateActionTaken">Immediate Action Taken</Label>
                <Textarea
                  id="immediateActionTaken"
                  value={formData.immediateActionTaken || ''}
                  onChange={(e) => updateField('immediateActionTaken', e.target.value)}
                  placeholder="What actions were taken immediately?"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Authorities & Follow-up */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Reporting & Follow-up</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                  <Label htmlFor="reportedToAuthorities">Reported to Authorities?</Label>
                  <p className="text-sm text-muted-foreground">
                    Was this incident reported to police or other authorities?
                  </p>
                </div>
                <Switch
                  id="reportedToAuthorities"
                  checked={formData.reportedToAuthorities}
                  onCheckedChange={(checked) => updateField('reportedToAuthorities', checked)}
                />
              </div>

              {formData.reportedToAuthorities && (
                <div className="space-y-2">
                  <Label htmlFor="authoritiesContactInfo">Authority Contact Info</Label>
                  <Input
                    id="authoritiesContactInfo"
                    value={formData.authoritiesContactInfo || ''}
                    onChange={(e) => updateField('authoritiesContactInfo', e.target.value)}
                    placeholder="Officer name, badge number, case number..."
                  />
                </div>
              )}

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                  <Label htmlFor="followUpRequired">Follow-up Required?</Label>
                  <p className="text-sm text-muted-foreground">
                    Does this incident require further investigation?
                  </p>
                </div>
                <Switch
                  id="followUpRequired"
                  checked={formData.followUpRequired}
                  onCheckedChange={(checked) => updateField('followUpRequired', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Photo Evidence */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Photo Evidence</CardTitle>
              <CardDescription>Upload photos documenting the incident</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Camera className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag and drop photos here, or click to select
                </p>
                <Button type="button" variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Evidence Photos
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button 
          type="submit" 
          disabled={isSubmitting || (formData.hasIncident && (!formData.incidentType || !formData.severity))}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Incident Report'}
        </Button>
      </div>
    </form>
  );
};

export default IncidentReportForm;
