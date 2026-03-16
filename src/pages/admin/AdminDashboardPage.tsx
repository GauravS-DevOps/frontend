import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { 
  Trophy, 
  Star, 
  Users, 
  Calendar,
  Award,
  TrendingUp,
  Clock,
  AlertTriangle,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { useGamificationController, usePerformanceController, useTaskDispatcherController } from '../../hooks/useAdminControllers';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';

const AdminDashboardPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage gamification, monitor performance, and dispatch tasks</p>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="gamification" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="gamification" className="flex items-center gap-2">
            <Trophy className="h-4 w-4" />
            Gamification
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="dispatcher" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Task Dispatcher
          </TabsTrigger>
        </TabsList>

        {/* Gamification Tab */}
        <TabsContent value="gamification">
          <GamificationConfigurator />
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance">
          <PerformanceMonitor />
        </TabsContent>

        {/* Dispatcher Tab */}
        <TabsContent value="dispatcher">
          <TaskDispatcher />
        </TabsContent>
      </Tabs>
    </div>
  );
};

// ============================================================================
// GAMIFICATION CONFIGURATOR
// ============================================================================

const GamificationConfigurator: React.FC = () => {
  const { pointsConfig, badges, updatePointsConfig, createBadge, updateBadge, deleteBadge, isLoading } = useGamificationController();
  const [isAddBadgeOpen, setIsAddBadgeOpen] = useState(false);
  const [editingBadge, setEditingBadge] = useState<any>(null);
  const [newBadge, setNewBadge] = useState({
    name: '',
    description: '',
    icon: '⭐',
    criteria: '',
    pointsRequired: 100,
    color: '#3b82f6',
    isActive: true,
  });

  const handleSavePoints = async (taskType: string, points: number) => {
    await updatePointsConfig(taskType, points);
  };

  const handleCreateBadge = async () => {
    await createBadge(newBadge);
    setIsAddBadgeOpen(false);
    setNewBadge({
      name: '',
      description: '',
      icon: '⭐',
      criteria: '',
      pointsRequired: 100,
      color: '#3b82f6',
      isActive: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Points Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Points Configuration
          </CardTitle>
          <CardDescription>
            Set point values for different task types
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pointsConfig.map((config) => (
              <div key={config.taskType} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{config.taskType}</span>
                  <Badge variant="secondary">{config.points} pts</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{config.description}</p>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    defaultValue={config.points}
                    className="w-24"
                    onBlur={(e) => handleSavePoints(config.taskType, parseInt(e.target.value))}
                  />
                  <span className="text-sm text-muted-foreground">points</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Badge Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-500" />
                Badge Management
              </CardTitle>
              <CardDescription>
                Create and manage achievement badges
              </CardDescription>
            </div>
            <Button onClick={() => setIsAddBadgeOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Badge
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="p-4 border rounded-lg"
                style={{ borderLeftColor: badge.color, borderLeftWidth: '4px' }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{badge.icon}</span>
                    <div>
                      <h4 className="font-semibold">{badge.name}</h4>
                      <p className="text-sm text-muted-foreground">{badge.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditingBadge(badge)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteBadge(badge.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{badge.criteria}</span>
                  <Badge>{badge.pointsRequired} pts</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Badge Dialog */}
      <Dialog open={isAddBadgeOpen} onOpenChange={setIsAddBadgeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Badge</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-4 gap-4">
              <div className="col-span-3">
                <Label>Badge Name</Label>
                <Input
                  value={newBadge.name}
                  onChange={(e) => setNewBadge({ ...newBadge, name: e.target.value })}
                  placeholder="e.g., Night Owl"
                />
              </div>
              <div>
                <Label>Icon</Label>
                <Input
                  value={newBadge.icon}
                  onChange={(e) => setNewBadge({ ...newBadge, icon: e.target.value })}
                  placeholder="🦉"
                />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Input
                value={newBadge.description}
                onChange={(e) => setNewBadge({ ...newBadge, description: e.target.value })}
                placeholder="Complete 5 tasks after 8 PM"
              />
            </div>
            <div>
              <Label>Criteria (Logic Expression)</Label>
              <Input
                value={newBadge.criteria}
                onChange={(e) => setNewBadge({ ...newBadge, criteria: e.target.value })}
                placeholder="e.g., tasks_night >= 5"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Points Required</Label>
                <Input
                  type="number"
                  value={newBadge.pointsRequired}
                  onChange={(e) => setNewBadge({ ...newBadge, pointsRequired: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label>Color</Label>
                <Input
                  type="color"
                  value={newBadge.color}
                  onChange={(e) => setNewBadge({ ...newBadge, color: e.target.value })}
                  className="h-10"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddBadgeOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateBadge} disabled={isLoading}>Create Badge</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ============================================================================
// PERFORMANCE MONITOR
// ============================================================================

const PerformanceMonitor: React.FC = () => {
  const {
    staff,
    isLoading,
    searchQuery,
    setSearchQuery,
    divisionFilter,
    setDivisionFilter,
    pagination,
    handlePageChange,
  } = usePerformanceController();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'on-break': return 'bg-yellow-100 text-yellow-800';
      case 'offline': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Engineers</p>
                <p className="text-3xl font-bold">{pagination.total_records}</p>
              </div>
              <Users className="h-10 w-10 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Now</p>
                <p className="text-3xl font-bold text-green-600">{staff.filter(s => s.status === 'active').length}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-3xl font-bold">{(staff.reduce((acc, s) => acc + s.rating, 0) / staff.length || 0).toFixed(1)}</p>
              </div>
              <Star className="h-10 w-10 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue Tasks</p>
                <p className="text-3xl font-bold text-red-600">{staff.reduce((acc, s) => acc + s.tasksOverdue, 0)}</p>
              </div>
              <AlertTriangle className="h-10 w-10 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={divisionFilter} onValueChange={setDivisionFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Division" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Divisions</SelectItem>
                <SelectItem value="North">North</SelectItem>
                <SelectItem value="South">South</SelectItem>
                <SelectItem value="East">East</SelectItem>
                <SelectItem value="West">West</SelectItem>
                <SelectItem value="Central">Central</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Staff Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Field Engineers Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Engineer</th>
                  <th className="text-left py-3 px-4">Division</th>
                  <th className="text-center py-3 px-4">Rating</th>
                  <th className="text-center py-3 px-4">Tasks Completed</th>
                  <th className="text-center py-3 px-4">Overdue</th>
                  <th className="text-center py-3 px-4">Status</th>
                  <th className="text-right py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member) => (
                  <tr key={member.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{member.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{member.division}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span>{member.rating.toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center font-medium">{member.tasksCompleted}</td>
                    <td className="py-3 px-4 text-center">
                      <Badge variant={member.tasksOverdue > 0 ? 'destructive' : 'secondary'}>
                        {member.tasksOverdue}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge className={getStatusColor(member.status)}>
                        {member.status.replace('-', ' ')}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="sm">
                        View History
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <span className="text-sm text-muted-foreground">
              Showing {((pagination.page - 1) * pagination.items_per_page) + 1} to {Math.min(pagination.page * pagination.items_per_page, pagination.total_records)} of {pagination.total_records}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(pagination.page - 1, pagination.items_per_page)}
                disabled={pagination.page === 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(pagination.page + 1, pagination.items_per_page)}
                disabled={pagination.page >= pagination.total_pages}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// ============================================================================
// TASK DISPATCHER
// ============================================================================

const TaskDispatcher: React.FC = () => {
  const { tasks, unassignedTasks, engineers, scheduleTask, getSuggestedEngineers, isLoading } = useTaskDispatcherController();
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [selectedEngineer, setSelectedEngineer] = useState<string>('');

  const handleAssignTask = async () => {
    if (selectedTask && selectedEngineer) {
      await scheduleTask(selectedTask.id, selectedEngineer, selectedTask.dueDate);
      setSelectedTask(null);
      setSelectedEngineer('');
    }
  };

  const suggestedEngineers = selectedTask
    ? getSuggestedEngineers(28.6, 77.2)
    : [];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-blue-500 text-white';
      case 'low': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Unassigned Tasks */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Unassigned Tasks ({unassignedTasks.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {unassignedTasks.map((task) => (
              <div
                key={task.id}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  selectedTask?.id === task.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                }`}
                onClick={() => setSelectedTask(task)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-sm">{task.title}</h4>
                    <p className="text-xs text-muted-foreground">{task.assetName}</p>
                  </div>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{task.estimatedDuration} min</span>
                </div>
              </div>
            ))}
            {unassignedTasks.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No unassigned tasks
              </p>
            )}
          </CardContent>
        </Card>

        {/* Assignment Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              {selectedTask ? `Assign: ${selectedTask.title}` : 'Select a Task to Assign'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedTask ? (
              <div className="space-y-6">
                {/* Task Details */}
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-2">Task Details</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Asset:</span>
                      <span className="ml-2 font-medium">{selectedTask.assetId}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <span className="ml-2 font-medium capitalize">{selectedTask.taskType}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="ml-2 font-medium">{selectedTask.estimatedDuration} min</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Due:</span>
                      <span className="ml-2 font-medium">{new Date(selectedTask.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Suggested Engineers */}
                <div>
                  <h4 className="font-medium mb-3">Suggested Engineers (by proximity)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {suggestedEngineers.map((engineer: any) => (
                      <div
                        key={engineer.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedEngineer === engineer.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                        }`}
                        onClick={() => setSelectedEngineer(engineer.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={engineer.avatar} />
                            <AvatarFallback>{engineer.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium">{engineer.name}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{engineer.distance.toFixed(1)} km away</span>
                            </div>
                          </div>
                          <Badge className={engineer.status === 'on-job' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                            {engineer.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Assign Button */}
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setSelectedTask(null)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAssignTask} disabled={!selectedEngineer || isLoading}>
                    Assign Task
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                <Calendar className="h-16 w-16 mb-4" />
                <p>Select a task from the left panel to assign it</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* All Tasks Calendar View (simplified) */}
      <Card>
        <CardHeader>
          <CardTitle>Scheduled Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {tasks.filter(t => t.status !== 'unassigned').map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-medium">{task.title}</h4>
                    <p className="text-sm text-muted-foreground">{task.assetName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">{task.assigneeName}</p>
                    <p className="text-xs text-muted-foreground">{new Date(task.dueDate).toLocaleDateString()}</p>
                  </div>
                  <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboardPage;
