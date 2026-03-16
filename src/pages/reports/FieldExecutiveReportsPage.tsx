import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { 
  Download, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  CheckCircle, 
  Clock,
  AlertTriangle,
  Calendar
} from "lucide-react";
import { Badge } from "../../components/ui/badge";

// Staff Performance Data
const staffPerformanceData = [
  { name: "Rajesh Patel", tasksCompleted: 45, avgTime: 3.2, rating: 4.8 },
  { name: "Priya Shah", tasksCompleted: 52, avgTime: 2.8, rating: 4.9 },
  { name: "Amit Desai", tasksCompleted: 38, avgTime: 3.5, rating: 4.7 },
  { name: "Kavita Mehta", tasksCompleted: 47, avgTime: 3.0, rating: 4.8 },
  { name: "Hitesh Joshi", tasksCompleted: 41, avgTime: 3.3, rating: 4.6 },
  { name: "Neha Trivedi", tasksCompleted: 49, avgTime: 2.9, rating: 4.9 },
];

// Task Completion Trends (Monthly)
const monthlyTaskData = [
  { month: "Jan", completed: 234, pending: 45, overdue: 12 },
  { month: "Feb", completed: 267, pending: 38, overdue: 8 },
  { month: "Mar", completed: 298, pending: 42, overdue: 15 },
  { month: "Apr", completed: 312, pending: 35, overdue: 10 },
  { month: "May", completed: 289, pending: 48, overdue: 18 },
  { month: "Jun", completed: 334, pending: 32, overdue: 9 },
];

// Weekly Productivity
const weeklyProductivityData = [
  { week: "Week 1", productivity: 85, target: 90 },
  { week: "Week 2", productivity: 92, target: 90 },
  { week: "Week 3", productivity: 88, target: 90 },
  { week: "Week 4", productivity: 95, target: 90 },
];

// Task Distribution by Type
const taskTypeData = [
  { name: "Inspections", value: 145, color: "#3b82f6" },
  { name: "Maintenance", value: 98, color: "#22c55e" },
  { name: "Installations", value: 67, color: "#f59e0b" },
  { name: "Repairs", value: 52, color: "#ef4444" },
  { name: "Consultations", value: 43, color: "#8b5cf6" },
];

// Task Priority Distribution
const priorityDistributionData = [
  { name: "Urgent", value: 23, color: "#dc2626" },
  { name: "High", value: 67, color: "#f97316" },
  { name: "Medium", value: 142, color: "#3b82f6" },
  { name: "Low", value: 89, color: "#6b7280" },
];

// Average Completion Time by Task Type
const completionTimeData = [
  { type: "Inspection", time: 2.5 },
  { type: "Maintenance", time: 4.2 },
  { type: "Installation", time: 5.8 },
  { type: "Repair", time: 3.6 },
  { type: "Consultation", time: 1.8 },
];

// Regional Performance
const regionalData = [
  { region: "North", tasks: 234, completion: 92 },
  { region: "South", tasks: 198, completion: 88 },
  { region: "East", tasks: 267, completion: 95 },
  { region: "West", tasks: 221, completion: 90 },
];

const summaryStats = [
  {
    title: "Total Tasks This Month",
    value: "412",
    change: "+18%",
    trend: "up" as const,
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    title: "Avg Completion Time",
    value: "3.2h",
    change: "-12%",
    trend: "down" as const,
    icon: Clock,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    title: "Staff Utilization",
    value: "87%",
    change: "+5%",
    trend: "up" as const,
    icon: Users,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    title: "Overdue Tasks",
    value: "9",
    change: "-43%",
    trend: "down" as const,
    icon: AlertTriangle,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
];

const FieldExecutiveReportsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState("30");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Comprehensive insights into field operations</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 Days</SelectItem>
              <SelectItem value="30">Last 30 Days</SelectItem>
              <SelectItem value="90">Last 90 Days</SelectItem>
              <SelectItem value="365">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;
          const trendColor = stat.trend === "up" ? "text-green-600" : "text-red-600";
          
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendIcon className={`h-4 w-4 ${trendColor}`} />
                      <span className={`text-sm font-medium ${trendColor}`}>
                        {stat.change}
                      </span>
                      <span className="text-sm text-muted-foreground">vs last period</span>
                    </div>
                  </div>
                  <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Reports Tabs */}
      <Tabs defaultValue="performance" className="space-y-6">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="tasks">Task Analytics</TabsTrigger>
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
          <TabsTrigger value="regional">Regional</TabsTrigger>
        </TabsList>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Staff Performance Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Staff Performance - Tasks Completed</CardTitle>
                <CardDescription>Number of tasks completed by each staff member</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={staffPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="tasksCompleted" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Average Completion Time */}
            <Card>
              <CardHeader>
                <CardTitle>Average Completion Time by Type</CardTitle>
                <CardDescription>Average hours to complete each task type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={completionTimeData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="type" type="category" width={100} />
                    <Tooltip />
                    <Bar dataKey="time" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Staff Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Staff Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Staff Member</th>
                      <th className="text-right py-3 px-4">Tasks Completed</th>
                      <th className="text-right py-3 px-4">Avg Time (hrs)</th>
                      <th className="text-right py-3 px-4">Rating</th>
                      <th className="text-right py-3 px-4">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {staffPerformanceData.map((staff) => {
                      const performance = staff.tasksCompleted >= 45 ? 'excellent' : 
                                        staff.tasksCompleted >= 40 ? 'good' : 'average';
                      return (
                        <tr key={staff.name} className="border-b">
                          <td className="py-3 px-4 font-medium">{staff.name}</td>
                          <td className="py-3 px-4 text-right">{staff.tasksCompleted}</td>
                          <td className="py-3 px-4 text-right">{staff.avgTime}</td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <span className="text-yellow-500">★</span>
                              <span>{staff.rating}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Badge className={
                              performance === 'excellent' ? 'bg-green-100 text-green-700' :
                              performance === 'good' ? 'bg-blue-100 text-blue-700' :
                              'bg-gray-100 text-gray-700'
                            }>
                              {performance.charAt(0).toUpperCase() + performance.slice(1)}
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Task Analytics Tab */}
        <TabsContent value="tasks" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Task Trends */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Monthly Task Completion Trends</CardTitle>
                <CardDescription>Task completion, pending, and overdue trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyTaskData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="completed" stackId="1" stroke="#22c55e" fill="#22c55e" />
                    <Area type="monotone" dataKey="pending" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
                    <Area type="monotone" dataKey="overdue" stackId="1" stroke="#ef4444" fill="#ef4444" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Task Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Task Distribution by Type</CardTitle>
                <CardDescription>Breakdown of tasks by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={taskTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {taskTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {taskTypeData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Priority Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Task Priority Distribution</CardTitle>
                <CardDescription>Current tasks by priority level</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={priorityDistributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {priorityDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {priorityDistributionData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Productivity Tab */}
        <TabsContent value="productivity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Productivity */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Weekly Productivity vs Target</CardTitle>
                <CardDescription>Team productivity percentage compared to target goals</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyProductivityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="productivity" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Productivity Insights */}
            <Card>
              <CardHeader>
                <CardTitle>Productivity Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-900 dark:text-green-100">Above Target</p>
                      <p className="text-sm text-green-700 dark:text-green-300">Team exceeded productivity target in 3 out of 4 weeks</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-900 dark:text-blue-100">Peak Performance</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">Week 4 achieved highest productivity at 95%</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-orange-900 dark:text-orange-100">Attention Needed</p>
                      <p className="text-sm text-orange-700 dark:text-orange-300">Week 1 fell below target - review resource allocation</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Key Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Task Completion Rate</span>
                      <span className="text-sm font-bold">94%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">On-Time Delivery</span>
                      <span className="text-sm font-bold">89%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Customer Satisfaction</span>
                      <span className="text-sm font-bold">4.7/5.0</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Staff Utilization</span>
                      <span className="text-sm font-bold">87%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-orange-600 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Regional Tab */}
        <TabsContent value="regional" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Regional Tasks */}
            <Card>
              <CardHeader>
                <CardTitle>Tasks by Region</CardTitle>
                <CardDescription>Total tasks handled in each region</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="tasks" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Regional Completion Rate */}
            <Card>
              <CardHeader>
                <CardTitle>Regional Completion Rate</CardTitle>
                <CardDescription>Task completion percentage by region</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="completion" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Regional Summary */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Regional Performance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Region</th>
                        <th className="text-right py-3 px-4">Total Tasks</th>
                        <th className="text-right py-3 px-4">Completion Rate</th>
                        <th className="text-right py-3 px-4">Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {regionalData.map((region) => (
                        <tr key={region.region} className="border-b">
                          <td className="py-3 px-4 font-medium">{region.region}</td>
                          <td className="py-3 px-4 text-right">{region.tasks}</td>
                          <td className="py-3 px-4 text-right">{region.completion}%</td>
                          <td className="py-3 px-4 text-right">
                            <Badge className={
                              region.completion >= 92 ? 'bg-green-100 text-green-700' :
                              region.completion >= 88 ? 'bg-blue-100 text-blue-700' :
                              'bg-yellow-100 text-yellow-700'
                            }>
                              {region.completion >= 92 ? 'Excellent' :
                               region.completion >= 88 ? 'Good' : 'Average'}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FieldExecutiveReportsPage;
