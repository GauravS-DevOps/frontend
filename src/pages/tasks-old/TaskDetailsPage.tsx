import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Progress } from '../../components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Clock,
  ClipboardList,
  Eye,
  Zap,
  Droplet,
  Wrench,
  Package,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Download,
  Phone,
  Mail,
  Play,
  Loader2,
} from 'lucide-react';

// Import maintenance forms
import { VisualInspectionForm } from '../../components/maintenance/VisualInspectionForm';
import { ElectricalInspectionForm } from '../../components/maintenance/ElectricalInspectionForm';
import { OilAnalysisForm } from '../../components/maintenance/OilAnalysisForm';
import { WorkLogForm } from '../../components/maintenance/WorkLogForm';
import { SparePartsForm } from '../../components/maintenance/SparePartsForm';
import { IncidentReportForm } from '../../components/maintenance/IncidentReportForm';

// Import controller
import { useMaintenanceController } from '../../hooks/useMaintenanceController';
import { INSPECTION_CATEGORIES, InspectionStatus } from '../../types/maintenance.types';

// ============================================================================
// MOCK TASK DATA
// ============================================================================

interface TaskDetail {
  id: string;
  title: string;
  description: string;
  assetId: string;
  assetName: string;
  assetSpecs: string;
  location: string;
  categoryId: string,
  coordinates: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string;
  completedDate?: string;
  assignedTo: {
    name: string;
    email: string;
    phone: string;
    avatar?: string;
  };
  healthScore: number;
  keyInfo: {
    serialNumber: string;
    model: string;
    installationDate: string;
    warrantyExpiry: string;
  };
}


const mockTaskDetails: Record<string, TaskDetail> = {
  "TSK-2341": {
    id: "TSK-2341",
    title: "Visual Inspection - Transformer Unit T3",
    description:
      "Conduct comprehensive visual inspection of transformer unit T3 for corrosion, oil leaks, and structural damage",
    categoryId: "Visual Inspection",
    assetId: "TRF-003",
    assetName: "Transformer Unit T3",
    assetSpecs: "50 MVA • ABB",
    location: "Powai, Mumbai, Maharashtra",
    coordinates: "19.1176, 72.9060",
    status: "in-progress",
    priority: "high",
    dueDate: "2026-02-26",
    assignedTo: {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@company.com",
      phone: "+91 98765 43210",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    healthScore: 81,
    keyInfo: {
      serialNumber: "ABB-2023-T3-050",
      model: "ABB TrafoStar 500",
      installationDate: "2023-06-15",
      warrantyExpiry: "2028-06-15",
    },
  },
  "TSK-1892": {
    id: "TSK-1892",
    title: "Electrical Testing - Substation 220kV",
    description:
      "Perform insulation resistance, winding resistance, and power factor testing on substation equipment",
    categoryId: "Electrical Testing",
    assetId: "SUB-220-BLR",
    assetName: "220kV Substation - Electronic City",
    assetSpecs: "220 kV • Siemens",
    location: "Electronic City, Bengaluru, Karnataka",
    coordinates: "12.8456, 77.6603",
    status: "in-progress",
    priority: "medium",
    dueDate: "2026-02-27",
    assignedTo: {
      name: "Priya Sharma",
      email: "priya.sharma@company.com",
      phone: "+91 87654 32109",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    healthScore: 75,
    keyInfo: {
      serialNumber: "SIE-2022-SUB-220",
      model: "Siemens 8DJH 24kV GIS",
      installationDate: "2022-03-10",
      warrantyExpiry: "2027-03-10",
    },
  },
  "TSK-3456": {
    id: "TSK-3456",
    title: "Oil Analysis - Power Transformer PT-07",
    description:
      "Collect and analyze dissolved gas samples from power transformer oil for early fault detection",
    categoryId: "Oil Analysis",
    assetId: "PT-007",
    assetName: "Power Transformer PT-07",
    assetSpecs: "100 MVA • BHEL",
    location: "Vatva GIDC, Ahmedabad, Gujarat",
    coordinates: "22.9727, 72.6356",
    status: "pending",
    priority: "medium",
    dueDate: "2026-02-28",
    assignedTo: {
      name: "Amit Patel",
      email: "amit.patel@company.com",
      phone: "+91 76543 21098",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    },
    healthScore: 68,
    keyInfo: {
      serialNumber: "BHEL-2021-PT07-100",
      model: "BHEL 100MVA 220/66kV",
      installationDate: "2021-11-20",
      warrantyExpiry: "2026-11-20",
    },
  },
  "TSK-7821": {
    id: "TSK-7821",
    title: "Work & Repair - Circuit Breaker Overhaul",
    description:
      "Complete overhaul and repair of 132kV circuit breaker including contact replacement and mechanism servicing",
    categoryId: "Work & Repair",
    assetId: "CB-132-CHN",
    assetName: "132kV SF6 Circuit Breaker",
    assetSpecs: "132 kV • Crompton Greaves",
    location: "Manali, Chennai, Tamil Nadu",
    coordinates: "13.1667, 80.2667",
    status: "completed",
    priority: "high",
    dueDate: "2026-02-25",
    completedDate: "2026-02-24",
    assignedTo: {
      name: "Deepika Nair",
      email: "deepika.nair@company.com",
      phone: "+91 65432 10987",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    healthScore: 92,
    keyInfo: {
      serialNumber: "CG-2022-CB132-009",
      model: "CG GL316 SF6 Breaker",
      installationDate: "2022-08-05",
      warrantyExpiry: "2027-08-05",
    },
  },
  "TSK-5632": {
    id: "TSK-5632",
    title: "Inventory/Spares - Quarterly Stock Audit",
    description:
      "Conduct quarterly inventory audit of spare parts warehouse including bushings, insulators, and relay components",
    categoryId: "Spare Parts",
    assetId: "WH-DEL-01",
    assetName: "Central Spares Warehouse",
    assetSpecs: "12,000 sq ft • Capacity: 5,000 SKUs",
    location: "Okhla Industrial Area, Delhi, NCR",
    coordinates: "28.5308, 77.2711",
    status: "pending",
    priority: "low",
    dueDate: "2026-03-01",
    assignedTo: {
      name: "Vikram Singh",
      email: "vikram.singh@company.com",
      phone: "+91 54321 09876",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
    healthScore: 95,
    keyInfo: {
      serialNumber: "WH-DEL-2020-01",
      model: "N/A",
      installationDate: "2020-04-01",
      warrantyExpiry: "N/A",
    },
  },
  "TSK-9871": {
    id: "TSK-9871",
    title: "Incident Management - Arc Flash Event at Grid Station",
    description:
      "Investigate and document arc flash incident at grid station, perform root cause analysis, and implement corrective actions",
    categoryId: "Incident Report",
    assetId: "GS-HYD-400",
    assetName: "400kV Grid Station - Shamshabad",
    assetSpecs: "400 kV • L&T",
    location: "Shamshabad, Hyderabad, Telangana",
    coordinates: "17.2403, 78.4294",
    status: "in-progress",
    priority: "urgent",
    dueDate: "2026-02-25",
    assignedTo: {
      name: "Ananya Iyer",
      email: "ananya.iyer@company.com",
      phone: "+91 43210 98765",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    },
    healthScore: 42,
    keyInfo: {
      serialNumber: "LT-2021-GS400-HYD",
      model: "L&T 400kV AIS Switchyard",
      installationDate: "2021-09-12",
      warrantyExpiry: "2026-09-12",
    },
  },
};

// Generate task for any ID
const generateTaskDetail = (taskId: string): TaskDetail => {
  const randomHealth = 60 + Math.floor(Math.random() * 35);
  return {
    id: taskId,
    title: `Inspection Task ${taskId}`,
    description: 'Routine inspection and maintenance task',
    assetId: `ASSET-${taskId.replace('TSK-', '')}`,
    assetName: 'Distribution Transformer',
    assetSpecs: '100 kVA • ABB',
    location: 'Industrial Area, Phase 2',
    coordinates: '28.5355, 77.3910',
    categoryId: "",
    status: 'in-progress',
    priority: 'medium',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    assignedTo: {
      name: 'Field Engineer',
      email: 'engineer@company.com',
      phone: '+1 (555) 000-0000',
    },
    healthScore: randomHealth,
    keyInfo: {
      serialNumber: `SN-${Date.now()}`,
      model: 'Standard Model',
      installationDate: '2023-01-01',
      warrantyExpiry: '2026-01-01',
    },
  };
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export const TaskDetailsPage: React.FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<any>();



  // Get the maintenance controller
  const maintenance = useMaintenanceController();

  // Get task data
  const task = taskId
    ? mockTaskDetails[taskId] || generateTaskDetail(taskId)
    : null;


  useEffect(() => {
    setActiveTab(task?.categoryId)
    return () => { }
  }, [task])


  // Load inspection data on mount
  useEffect(() => {
    if (taskId) {
      maintenance.loadInspectionData(taskId);
    }
  }, [taskId]);

  if (!task) {
    return (
      <div className="p-8 flex flex-col items-center justify-center h-full">
        <h2 className="text-2xl font-bold text-foreground mb-2">Task Not Found</h2>
        <p className="text-muted-foreground mb-4">The task you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/tasks')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Tasks
        </Button>
      </div>
    );
  }

  // Helper functions
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-700">Completed</Badge>;
      case 'in-progress':
        return <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-600 text-white">Urgent</Badge>;
      case 'high':
        return <Badge className="bg-orange-500 text-white">High</Badge>;
      case 'medium':
        return <Badge className="bg-blue-500 text-white">Medium</Badge>;
      case 'low':
        return <Badge variant="secondary">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getCategoryStatusIcon = (status: InspectionStatus) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-gray-400" />;
      case 'skipped':
        return <XCircle className="h-4 w-4 text-gray-400" />;
      default:
        return null;
    }
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye': return Eye;
      case 'Zap': return Zap;
      case 'Droplet': return Droplet;
      case 'Wrench': return Wrench;
      case 'Package': return Package;
      case 'AlertTriangle': return AlertTriangle;
      default: return ClipboardList;
    }
  };

  // Calculate progress
  const completedCount = INSPECTION_CATEGORIES.filter(
    cat => maintenance.getCategoryStatus(cat.id) === 'completed'
  ).length;
  const progressPercentage = (completedCount / INSPECTION_CATEGORIES.length) * 100;

  // Render form based on category
  const renderCategoryContent = (categoryId: string) => {
    const isReadOnly = task.status === 'completed';

    switch (categoryId) {
      case 'visual':
        return (
          <VisualInspectionForm
            existingData={maintenance.visualInspection || undefined}
            onSubmit={maintenance.submitVisualInspection}
            isSubmitting={maintenance.isSaving}
            readOnly={isReadOnly || !!maintenance.visualInspection}
          />
        );
      case 'electrical':
        return (
          <ElectricalInspectionForm
            existingData={maintenance.electricalInspection || undefined}
            onSubmit={maintenance.submitElectricalInspection}
            isSubmitting={maintenance.isSaving}
            readOnly={isReadOnly || !!maintenance.electricalInspection}
          />
        );
      case 'oil':
        return (
          <OilAnalysisForm
            existingData={maintenance.oilAnalysis || undefined}
            onSubmit={maintenance.submitOilAnalysis}
            isSubmitting={maintenance.isSaving}
            readOnly={isReadOnly || !!maintenance.oilAnalysis}
          />
        );
      case 'maintenance':
        return (
          <WorkLogForm
            existingLogs={maintenance.workLogs}
            onAddLog={maintenance.addWorkLog}
            onDeleteLog={!isReadOnly ? maintenance.deleteWorkLog : undefined}
            isSubmitting={maintenance.isSaving}
            readOnly={isReadOnly}
          />
        );
      case 'spares':
        return (
          <SparePartsForm
            existingParts={maintenance.sparePartsConsumed}
            onAddPart={maintenance.addSparePart}
            onDeletePart={!isReadOnly ? maintenance.deleteSparePart : undefined}
            isSubmitting={maintenance.isSaving}
            readOnly={isReadOnly}
          />
        );
      case 'incident':
        return (
          <IncidentReportForm
            existingData={maintenance.incidentReport || undefined}
            onSubmit={maintenance.submitIncidentReport}
            isSubmitting={maintenance.isSaving}
            readOnly={isReadOnly || !!maintenance.incidentReport}
          />
        );
      default:
        return <p>Unknown category</p>;
    }
  };


  const category: any = useMemo(() => INSPECTION_CATEGORIES.find((d: any) => d.name == task.categoryId), [task, INSPECTION_CATEGORIES])

  const Icon = getCategoryIcon(category.icon);
  const status = maintenance.getCategoryStatus(category.id);

  if (maintenance.isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/tasks')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{task.title}</h1>
            <p className="text-muted-foreground">Task ID: {task.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {task.status !== 'completed' && !maintenance.session && (
            <Button onClick={() => maintenance.startSession(task.id, task.assetId)}>
              <Play className="h-4 w-4 mr-2" />
              Start Inspection
            </Button>
          )}
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Task Header Card */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold">{task.assetId}</h2>
                {getStatusBadge(task.status)}
                {getPriorityBadge(task.priority)}
              </div>
              <p className="text-primary-foreground/80">{task.assetSpecs}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 min-w-[200px]">
              <p className="text-primary-foreground/80 text-sm mb-2">Health Score</p>
              <div className="flex items-center gap-3">
                <Progress value={task.healthScore} className="flex-1 bg-white/20" />
                <span className="text-3xl font-bold">{task.healthScore}%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Task Info */}
        <div className="space-y-6">
          {/* Key Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Key Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Serial Number</p>
                  <p className="font-medium">{task.keyInfo.serialNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Model</p>
                  <p className="font-medium">{task.keyInfo.model}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Installation Date</p>
                  <p className="font-medium">{new Date(task.keyInfo.installationDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Warranty Expiry</p>
                  <p className="font-medium">{new Date(task.keyInfo.warrantyExpiry).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                <MapPin className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">{task.location}</p>
                  <p className="text-sm text-muted-foreground">{task.coordinates}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assigned To */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Assigned To</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={task.assignedTo.avatar} />
                  <AvatarFallback>
                    {task.assignedTo.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{task.assignedTo.name}</p>
                  <p className="text-sm text-muted-foreground">Field Technician</p>
                </div>
              </div>
              <Separator className="my-3" />
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{task.assignedTo.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{task.assignedTo.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Task Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="font-medium">{new Date(task.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
              {task.completedDate && (
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Completed Date</p>
                    <p className="font-medium">{new Date(task.completedDate).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Priority</p>
                  <div className="mt-1">{getPriorityBadge(task.priority)}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Inspection Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Inspection Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {completedCount} of {INSPECTION_CATEGORIES.length} categories completed
                  </span>
                  <span className="text-sm font-medium">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Inspection Categories Tabs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Inspection Categories & Reports</CardTitle>
            </CardHeader>
            <CardContent>

              {/* Category Header */}
              <div className={`${category.bgColor} ${category.color} p-4 rounded-lg`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-white p-2 rounded-lg">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{category.name}</h3>
                      <p className="text-sm opacity-90 mt-1">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {category.isRequired && (
                      <Badge variant="outline" className="text-xs">Required</Badge>
                    )}
                    {getCategoryStatusIcon(status)}
                  </div>
                </div>
              </div>

              {/* Category Form/Content */}
              {renderCategoryContent(category.id)}

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsPage;
