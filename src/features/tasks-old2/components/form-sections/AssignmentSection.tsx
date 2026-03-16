import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User, CalendarIcon, Clock, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TaskFormData, Engineer } from '../../tasks.types';
import dayjs from '@/lib/dayjs';

interface AssignmentSectionProps {
  formData: TaskFormData;
  staff: Engineer[];
  onChange: (field: keyof TaskFormData, value: string) => void;
  onDateChange: (date: Date | undefined) => void;
  selectedDate: Date | undefined;
}

export function AssignmentSection({ 
  formData, 
  staff, 
  onChange,
  onDateChange,
  selectedDate
}: AssignmentSectionProps) {
  const suggestedStaff = staff.filter(s => s.onlineStatus === 'online').slice(0, 3);
  const selectedStaff = staff.find(s => s._id === formData.assignedTo);

  return (
    <Card className="bg-card border-border" data-testid="assignment-section">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <User className="h-5 w-5 text-primary" />
          Assignment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Smart Suggestions */}
        {suggestedStaff.length > 0 && (
          <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
              <Lightbulb className="h-4 w-4" />
              Smart Suggestions
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestedStaff.map((engineer) => (
                <button
                  key={engineer._id}
                  type="button"
                  onClick={() => onChange('assignedTo', engineer._id)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors',
                    formData.assignedTo === engineer._id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:bg-muted text-foreground'
                  )}
                  data-testid={`suggested-staff-${engineer._id}`}
                >
                  <span className="font-medium">{engineer.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {engineer.pendingTasks} pending
                  </Badge>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label>Assign To *</Label>
          <Select 
            value={formData.assignedTo} 
            onValueChange={(value) => onChange('assignedTo', value)}
          >
            <SelectTrigger className="bg-card" data-testid="assign-to-select">
              <SelectValue placeholder="Select staff member" />
            </SelectTrigger>
            <SelectContent>
              {staff.map((engineer) => (
                <SelectItem key={engineer._id} value={engineer._id}>
                  <div className="flex items-center gap-2">
                    <span>{engineer.name}</span>
                    <span className="text-muted-foreground">({engineer.employeeCode})</span>
                    <Badge 
                      variant="outline" 
                      className={cn(
                        'text-xs ml-2',
                        engineer.onlineStatus === 'online' 
                          ? 'text-emerald-600' 
                          : engineer.onlineStatus === 'on_task'
                            ? 'text-amber-600'
                            : 'text-gray-500'
                      )}
                    >
                      {engineer.onlineStatus.replace('_', ' ')}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedStaff && (
          <div className="text-sm text-muted-foreground" data-testid="selected-staff-info">
            Zone: {selectedStaff.zoneName} | Circle: {selectedStaff.circleName} | 
            Pending: {selectedStaff.pendingTasks} tasks
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Due Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full justify-start text-left font-normal bg-card',
                    !selectedDate && 'text-muted-foreground'
                  )}
                  data-testid="due-date-picker"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? dayjs(selectedDate).format('MMM D, YYYY') : 'Select date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={onDateChange}
                  disabled={(date) => dayjs(date).isBefore(dayjs(), 'day')}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label>Due Time</Label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="time"
                value={formData.dueTime}
                onChange={(e) => onChange('dueTime', e.target.value)}
                className="pl-10 bg-card"
                data-testid="due-time-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Estimated Duration (hrs)</Label>
            <Input
              type="number"
              step="0.5"
              min="0"
              placeholder="2.0"
              value={formData.estimatedDuration}
              onChange={(e) => onChange('estimatedDuration', e.target.value)}
              className="bg-card"
              data-testid="estimated-duration-input"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}