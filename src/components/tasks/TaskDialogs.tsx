import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface TaskDialogsProps {
  isAddDialogOpen: boolean;
  onAddDialogClose: () => void;
}

export const TaskDialogs: React.FC<TaskDialogsProps> = ({
  isAddDialogOpen,
  onAddDialogClose,
}) => {
  return (
    <Dialog open={isAddDialogOpen} onOpenChange={onAddDialogClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>
            Add a new task and assign it to a field staff member.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="task-title">Task Title</Label>
            <Input id="task-title" placeholder="Enter task title" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="task-description">Description</Label>
            <Textarea id="task-description" placeholder="Enter task description" rows={3} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="task-type">Task Type</Label>
            <Select>
              <SelectTrigger id="task-type">
                <SelectValue placeholder="Select task type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inspection">Inspection</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="repair">Repair</SelectItem>
                <SelectItem value="installation">Installation</SelectItem>
                <SelectItem value="consultation">Consultation</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="inspection-template">Inspection Checklist (Optional)</Label>
            <Select>
              <SelectTrigger id="inspection-template">
                <SelectValue placeholder="Select inspection template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="visual">Building Visual Inspection - Standard</SelectItem>
                <SelectItem value="safety">Fire Safety Compliance Check</SelectItem>
                <SelectItem value="hvac">HVAC System Quarterly Maintenance</SelectItem>
                <SelectItem value="electrical">Electrical Panel Safety Inspection</SelectItem>
                <SelectItem value="mechanical">Elevator Mechanical Inspection</SelectItem>
                <SelectItem value="plumbing">Plumbing System Check - Monthly</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500">Assign a pre-configured inspection checklist to this task</p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="assign-to">Assign To</Label>
            <Select>
              <SelectTrigger id="assign-to">
                <SelectValue placeholder="Select staff member" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="john">John Smith</SelectItem>
                <SelectItem value="sarah">Sarah Johnson</SelectItem>
                <SelectItem value="mike">Mike Chen</SelectItem>
                <SelectItem value="emily">Emily Davis</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="priority">Priority</Label>
              <Select>
                <SelectTrigger id="priority">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="due-date">Due Date</Label>
              <Input id="due-date" type="date" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" placeholder="Enter location" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onAddDialogClose}>
            Cancel
          </Button>
          <Button onClick={onAddDialogClose}>
            Create Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TaskDialogs;
