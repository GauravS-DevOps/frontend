import React from 'react';
import { Task } from '../../types/task.types';
import { Mail, Phone, MapPin, Calendar, Clock } from 'lucide-react';
import { Badge } from '../ui/badge';

interface TaskExpandedDetailsProps {
  task: Task;
}

export const TaskExpandedDetails: React.FC<TaskExpandedDetailsProps> = ({ task }) => {
  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Task Details */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Task Details
          </h4>
          <div className="space-y-2 text-sm">
            <div className="text-gray-600 dark:text-gray-300">
              <span className="font-medium">ID:</span> {task.id}
            </div>
            <div className="text-gray-600 dark:text-gray-300">
              <span className="font-medium">Description:</span> {task.description}
            </div>
            <div className="text-gray-600 dark:text-gray-300">
              <span className="font-medium">Created:</span> {new Date(task.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Assignee Info */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Assigned To
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <span className="font-medium">{task.assignedTo.name}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <Mail className="h-4 w-4" />
              {task.assignedTo.email}
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <Phone className="h-4 w-4" />
              {task.assignedTo.phone}
            </div>
          </div>
        </div>

        {/* Location & Schedule */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Location & Schedule
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <MapPin className="h-4 w-4" />
              {task.location}
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <Calendar className="h-4 w-4" />
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </div>
            {task.completedDate && (
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-700">
                  Completed: {new Date(task.completedDate).toLocaleDateString()}
                </Badge>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskExpandedDetails;
