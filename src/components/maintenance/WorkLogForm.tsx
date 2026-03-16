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
import { Wrench, Camera, Upload, Clock, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import {
  MaintenanceWorkLog,
  MaintenanceWorkLogFormData,
  ActionType,
  WorkStatus,
} from '../../types/maintenance.types';

interface WorkLogFormProps {
  existingLogs?: MaintenanceWorkLog[];
  onAddLog: (data: MaintenanceWorkLogFormData) => Promise<void>;
  onDeleteLog?: (id: string) => Promise<void>;
  isSubmitting?: boolean;
  readOnly?: boolean;
}

export const WorkLogForm: React.FC<WorkLogFormProps> = ({
  existingLogs = [],
  onAddLog,
  onDeleteLog,
  isSubmitting = false,
  readOnly = false,
}) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState<MaintenanceWorkLogFormData>({
    actionType: 'Repair',
    description: '',
    manHours: 0,
    status: 'Completed',
    toolsUsed: [],
    safetyPrecautions: '',
  });
  const [newTool, setNewTool] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onAddLog(formData);
    setFormData({
      actionType: 'Repair',
      description: '',
      manHours: 0,
      status: 'Completed',
      toolsUsed: [],
      safetyPrecautions: '',
    });
    setIsAddingNew(false);
  };

  const updateField = <K extends keyof MaintenanceWorkLogFormData>(
    field: K,
    value: MaintenanceWorkLogFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addTool = () => {
    if (newTool.trim()) {
      updateField('toolsUsed', [...(formData.toolsUsed || []), newTool.trim()]);
      setNewTool('');
    }
  };

  const removeTool = (index: number) => {
    updateField('toolsUsed', formData.toolsUsed?.filter((_, i) => i !== index));
  };

  const getActionIcon = (actionType: ActionType) => {
    switch (actionType) {
      case 'Repair': return '🔧';
      case 'Cleaning': return '🧹';
      case 'Tightening': return '🔩';
      case 'Replacement': return '🔄';
      default: return '⚙️';
    }
  };

  // Read-only view
  if (readOnly) {
    return (
      <div className="space-y-6">
        {existingLogs.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Wrench className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No work logs recorded for this session.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {existingLogs.map((log, index) => (
              <Card key={log.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <span className="text-xl">{getActionIcon(log.actionType)}</span>
                      {log.actionType}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant={log.status === 'Completed' ? 'default' : 'secondary'}>
                        {log.status === 'Completed' ? (
                          <CheckCircle className="h-3 w-3 mr-1" />
                        ) : (
                          <AlertCircle className="h-3 w-3 mr-1" />
                        )}
                        {log.status}
                      </Badge>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {log.manHours}h
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{log.description}</p>

                  {log.toolsUsed && log.toolsUsed.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Tools Used:</p>
                      <div className="flex flex-wrap gap-2">
                        {log.toolsUsed.map((tool, i) => (
                          <Badge key={i} variant="secondary">{tool}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {log.safetyPrecautions && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm font-medium text-yellow-800">Safety Precautions:</p>
                      <p className="text-sm text-yellow-700">{log.safetyPrecautions}</p>
                    </div>
                  )}

                  {(log.photoBeforeUrl || log.photoAfterUrl) && (
                    <div className="grid grid-cols-2 gap-4">
                      {log.photoBeforeUrl && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Before</p>
                          <img
                            src={log.photoBeforeUrl}
                            alt="Before"
                            className="rounded-lg object-cover aspect-video"
                          />
                        </div>
                      )}
                      {log.photoAfterUrl && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">After</p>
                          <img
                            src={log.photoAfterUrl}
                            alt="After"
                            className="rounded-lg object-cover aspect-video"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    Submitted by {log.submittedBy} at {new Date(log.submittedAt).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Editable form
  return (
    <div className="space-y-6">
      {/* Existing Logs */}
      {existingLogs.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-semibold">Recorded Work Logs ({existingLogs.length})</h4>
          {existingLogs.map((log) => (
            <Card key={log.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{getActionIcon(log.actionType)}</span>
                    <div>
                      <p className="font-medium">{log.actionType}</p>
                      <p className="text-sm text-muted-foreground">{log.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline">
                          <Clock className="h-3 w-3 mr-1" />
                          {log.manHours}h
                        </Badge>
                        <Badge variant={log.status === 'Completed' ? 'default' : 'secondary'}>
                          {log.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  {onDeleteLog && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteLog(log.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add New Log Button/Form */}
      {!isAddingNew ? (
        <Button onClick={() => setIsAddingNew(true)} className="w-full" variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          Add Work Log Entry
        </Button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">New Work Log Entry</CardTitle>
              <CardDescription>Record maintenance work performed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="actionType">Action Type</Label>
                  <Select
                    value={formData.actionType}
                    onValueChange={(value) => updateField('actionType', value as ActionType)}
                  >
                    <SelectTrigger id="actionType">
                      <SelectValue placeholder="Select action" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Repair">🔧 Repair</SelectItem>
                      <SelectItem value="Cleaning">🧹 Cleaning</SelectItem>
                      <SelectItem value="Tightening">🔩 Tightening</SelectItem>
                      <SelectItem value="Replacement">🔄 Replacement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="manHours">Man Hours</Label>
                  <Input
                    id="manHours"
                    type="number"
                    step="0.5"
                    min="0"
                    value={formData.manHours}
                    onChange={(e) => updateField('manHours', parseFloat(e.target.value) || 0)}
                    placeholder="Enter hours"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => updateField('status', value as WorkStatus)}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Pending Follow-up">Pending Follow-up</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Describe the work performed..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Tools Used</Label>
                <div className="flex gap-2">
                  <Input
                    value={newTool}
                    onChange={(e) => setNewTool(e.target.value)}
                    placeholder="Add tool..."
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTool())}
                  />
                  <Button type="button" variant="outline" onClick={addTool}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {formData.toolsUsed && formData.toolsUsed.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.toolsUsed.map((tool, index) => (
                      <Badge key={index} variant="secondary" className="pr-1">
                        {tool}
                        <button
                          type="button"
                          onClick={() => removeTool(index)}
                          className="ml-1 hover:text-red-600"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="safetyPrecautions">Safety Precautions</Label>
                <Input
                  id="safetyPrecautions"
                  value={formData.safetyPrecautions || ''}
                  onChange={(e) => updateField('safetyPrecautions', e.target.value)}
                  placeholder="List safety measures taken..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  <Camera className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground mb-2">Before Photo</p>
                  <Button type="button" variant="outline" size="sm">
                    <Upload className="h-3 w-3 mr-1" />
                    Upload
                  </Button>
                </div>
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  <Camera className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground mb-2">After Photo</p>
                  <Button type="button" variant="outline" size="sm">
                    <Upload className="h-3 w-3 mr-1" />
                    Upload
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsAddingNew(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || !formData.description}>
              {isSubmitting ? 'Saving...' : 'Save Work Log'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default WorkLogForm;
