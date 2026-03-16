import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  X,
  RefreshCw,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../../components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Skeleton } from '../../components/ui/skeleton';
import { ComponentErrorBoundary } from '../../components/ErrorBoundary';

// ============================================================
// TYPES
// ============================================================

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee: string;
  assigneeEmail: string;
  dueDate: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// MOCK DATA & API SIMULATION
// ============================================================

const MOCK_TASKS: Task[] = Array.from({ length: 50 }, (_, i) => ({
  id: `task-${i + 1}`,
  title: [
    'Transformer Inspection',
    'Cable Replacement',
    'Meter Reading',
    'Safety Audit',
    'Equipment Maintenance',
    'Power Line Repair',
    'Substation Check',
    'Load Balancing',
  ][i % 8],
  description: `Task description for item ${i + 1}. This is a detailed description of what needs to be done.`,
  status: ['pending', 'in_progress', 'completed', 'cancelled'][i % 4] as Task['status'],
  priority: ['low', 'medium', 'high', 'urgent'][i % 4] as Task['priority'],
  assignee: ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Williams'][i % 4],
  assigneeEmail: ['john@example.com', 'jane@example.com', 'bob@example.com', 'alice@example.com'][i % 4],
  dueDate: new Date(Date.now() + (i - 10) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  category: ['Maintenance', 'Inspection', 'Repair', 'Installation'][i % 4],
  createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
  updatedAt: new Date(Date.now() - i * 12 * 60 * 60 * 1000).toISOString(),
}));

// Simulate API call
const fetchTasks = async (params: {
  page: number;
  items_per_page: number;
  search?: string;
  status?: string;
  priority?: string;
}): Promise<{ data: Task[]; total: number }> => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  let filtered = [...MOCK_TASKS];

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(searchLower) ||
        t.assignee.toLowerCase().includes(searchLower)
    );
  }

  if (params.status && params.status !== 'all') {
    filtered = filtered.filter((t) => t.status === params.status);
  }

  if (params.priority && params.priority !== 'all') {
    filtered = filtered.filter((t) => t.priority === params.priority);
  }

  const total = filtered.length;
  const start = (params.page - 1) * params.items_per_page;
  const end = start + params.items_per_page;
  const paginatedData = filtered.slice(start, end);

  return { data: paginatedData, total };
};

// ============================================================
// BADGE COMPONENTS
// ============================================================

const StatusBadge: React.FC<{ status: Task['status'] }> = ({ status }) => {
  const config = {
    pending: { className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', icon: Clock, label: 'Pending' },
    in_progress: { className: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200', icon: RefreshCw, label: 'In Progress' },
    completed: { className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', icon: CheckCircle, label: 'Completed' },
    cancelled: { className: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200', icon: X, label: 'Cancelled' },
  }[status];

  const Icon = config.icon;

  return (
    <Badge className={`${config.className} gap-1`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
};

const PriorityBadge: React.FC<{ priority: Task['priority'] }> = ({ priority }) => {
  const config = {
    low: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    medium: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    high: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
    urgent: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  }[priority];

  return (
    <Badge className={config}>
      {priority === 'urgent' && <AlertTriangle className="h-3 w-3 mr-1" />}
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </Badge>
  );
};

// ============================================================
// TABLE SKELETON
// ============================================================

const TableSkeleton: React.FC = () => (
  <div className="space-y-4">
    <div className="rounded-lg border bg-card">
      <div className="p-4 border-b">
        <div className="flex gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-4 flex-1" />
          ))}
        </div>
      </div>
      {[1, 2, 3, 4, 5].map((row) => (
        <div key={row} className="p-4 border-b last:border-b-0">
          <div className="flex gap-4">
            {[1, 2, 3, 4, 5].map((col) => (
              <Skeleton key={col} className="h-4 flex-1" />
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ============================================================
// ACTION MENU
// ============================================================

interface ActionMenuProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onView: (task: Task) => void;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ task, onEdit, onDelete, onView }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon" className="h-8 w-8">
        <MoreVertical className="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem onClick={() => onView(task)}>
        <Eye className="h-4 w-4 mr-2" />
        View Details
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => onEdit(task)}>
        <Edit className="h-4 w-4 mr-2" />
        Edit Task
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem onClick={() => onDelete(task)} className="text-red-600">
        <Trash2 className="h-4 w-4 mr-2" />
        Delete Task
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

// ============================================================
// TASK TABLE
// ============================================================

interface TaskTableProps {
  tasks: Task[];
  isLoading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onView: (task: Task) => void;
}

const TaskTable: React.FC<TaskTableProps> = ({ tasks, isLoading, onEdit, onDelete, onView }) => {
  if (isLoading) {
    return <TableSkeleton />;
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-card rounded-lg border">
        <p className="text-muted-foreground">No tasks found</p>
        <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Task</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Priority</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Assignee</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Due Date</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tasks.map((task) => (
              <motion.tr
                key={task.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="hover:bg-muted/50 transition-colors"
              >
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[200px]">{task.description}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={task.status} />
                </td>
                <td className="px-4 py-3">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium">{task.assignee}</p>
                    <p className="text-xs text-muted-foreground">{task.assigneeEmail}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={new Date(task.dueDate) < new Date() ? 'text-red-600' : ''}>
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <ComponentErrorBoundary fallback="compact" componentName="ActionMenu">
                    <ActionMenu task={task} onEdit={onEdit} onDelete={onDelete} onView={onView} />
                  </ComponentErrorBoundary>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================
// TASK FORM DIALOG
// ============================================================

interface TaskFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task | null;
  onSubmit: (data: Partial<Task>) => void;
}

const TaskFormDialog: React.FC<TaskFormDialogProps> = ({ isOpen, onClose, task, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    category: '',
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        assignee: task.assignee,
        dueDate: task.dueDate,
        category: task.category,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        assignee: '',
        dueDate: '',
        category: '',
      });
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{task ? 'Edit Task' : 'Create New Task'}</DialogTitle>
          <DialogDescription>
            {task ? 'Update the task details below' : 'Fill in the details to create a new task'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter task title"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter task description"
              className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Priority</Label>
              <Select value={formData.priority} onValueChange={(v) => setFormData({ ...formData, priority: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="assignee">Assignee</Label>
              <Input
                id="assignee"
                value={formData.assignee}
                onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                placeholder="Assignee name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {task ? 'Update Task' : 'Create Task'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// ============================================================
// VIEW TASK DIALOG
// ============================================================

interface ViewTaskDialogProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onEdit: (task: Task) => void;
}

const ViewTaskDialog: React.FC<ViewTaskDialogProps> = ({ isOpen, onClose, task, onEdit }) => {
  if (!task) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Task Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg">{task.title}</h3>
            <p className="text-muted-foreground mt-1">{task.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <StatusBadge status={task.status} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Priority</p>
              <PriorityBadge priority={task.priority} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Assignee</p>
              <p className="font-medium">{task.assignee}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="font-medium">{new Date(task.dueDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="font-medium">{task.category}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Created</p>
              <p className="font-medium">{new Date(task.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button
              onClick={() => {
                onClose();
                onEdit(task);
              }}
            >
              Edit Task
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  // Pagination
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Dialogs
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Fetch data
  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchTasks({
        page,
        items_per_page: itemsPerPage,
        search: searchTerm,
        status: statusFilter,
        priority: priorityFilter,
      });
      setTasks(result.data);
      setTotal(result.total);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, [page, itemsPerPage, searchTerm, statusFilter, priorityFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handlers
  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleEdit = (task: Task) => {
    setSelectedTask(task);
    setIsFormDialogOpen(true);
  };

  const handleView = (task: Task) => {
    setSelectedTask(task);
    setIsViewDialogOpen(true);
  };

  const handleDelete = (task: Task) => {
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      console.log('Delete task:', task.id);
      loadData();
    }
  };

  const handleCreate = () => {
    setSelectedTask(null);
    setIsFormDialogOpen(true);
  };

  const handleFormSubmit = async (data: Partial<Task>) => {
    console.log('Form submitted:', data);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsFormDialogOpen(false);
    loadData();
  };

  const totalPages = Math.ceil(total / itemsPerPage);

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tasks & Maintenance</h1>
          <p className="text-muted-foreground">
            Manage tasks, maintenance schedules, and work orders
          </p>
        </div>
        <Button onClick={handleCreate} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Task
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={(v) => { setPriorityFilter(v); setPage(1); }}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-center justify-between">
          <p className="text-red-600 dark:text-red-400">{error}</p>
          <Button variant="outline" size="sm" onClick={loadData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      )}

      {/* Table */}
      <ComponentErrorBoundary fallback="page" componentName="TasksTable" onRetry={loadData}>
        <TaskTable
          tasks={tasks}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
        />
      </ComponentErrorBoundary>

      {/* Pagination */}
      {!isLoading && tasks.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {(page - 1) * itemsPerPage + 1} to {Math.min(page * itemsPerPage, total)} of {total} results
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
              Previous
            </Button>
            <Button variant="outline" size="sm" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Dialogs */}
      <TaskFormDialog
        isOpen={isFormDialogOpen}
        onClose={() => setIsFormDialogOpen(false)}
        task={selectedTask}
        onSubmit={handleFormSubmit}
      />
      <ViewTaskDialog
        isOpen={isViewDialogOpen}
        onClose={() => setIsViewDialogOpen(false)}
        task={selectedTask}
        onEdit={handleEdit}
      />
    </div>
  );
}
