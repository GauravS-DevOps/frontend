import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FileText } from 'lucide-react';
import { TaskFormData, TaskType, TaskPriority } from '../../tasks.types';
import { taskTypeOptions } from '../../tasks.config';

interface TaskBasicsSectionProps {
  formData: TaskFormData;
  onChange: (field: keyof TaskFormData, value: string) => void;
}

const priorities: Array<{ value: TaskPriority; label: string; color: string }> = [
  { value: 'low', label: 'Low', color: 'bg-green-500' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-500' },
  { value: 'high', label: 'High', color: 'bg-orange-500' },
  { value: 'critical', label: 'Critical', color: 'bg-red-500' },
];

export function TaskBasicsSection({ formData, onChange }: TaskBasicsSectionProps) {
  return (
    <Card className="bg-card border-border" data-testid="task-basics-section">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="h-5 w-5 text-primary" />
          Task Basics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Task Title *</Label>
          <Input
            id="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={(e) => onChange('title', e.target.value)}
            className="bg-card"
            required
            data-testid="task-title-input"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Task Type *</Label>
            <Select 
              value={formData.taskType} 
              onValueChange={(value) => onChange('taskType', value)}
            >
              <SelectTrigger className="bg-card" data-testid="task-type-select">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {taskTypeOptions.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Priority *</Label>
            <div className="flex gap-2">
              {priorities.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => onChange('priority', p.value)}
                  className={`flex-1 px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                    formData.priority === p.value
                      ? `${p.color} text-white border-transparent`
                      : 'border-border text-foreground hover:bg-muted'
                  }`}
                  data-testid={`priority-btn-${p.value}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Enter task description"
            value={formData.description}
            onChange={(e) => onChange('description', e.target.value)}
            className="min-h-[100px] bg-card"
            data-testid="task-description-input"
          />
        </div>
      </CardContent>
    </Card>
  );
}