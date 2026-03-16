import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskService } from '@/api/services/task.service';
import { 
  TaskFormData, 
  TaskCreateFormData,
  TaskDetailEditForm,
  VisualInspectionForm,
  ElectricalTestForm,
  OilAnalysisForm,
  WorkLogEntry,
  SparePartEntry,
  IncidentReportForm,
  Task
} from '../tasks.types';
import dayjs from '@/lib/dayjs';

interface UseTaskFormOptions {
  initialData?: Partial<TaskFormData>;
  isEdit?: boolean;
  taskId?: string;
}

interface UseTaskFormReturn {
  // Form data
  formData: TaskFormData;
  selectedDate: Date | undefined;
  visualInspection: VisualInspectionForm;
  electricalTest: ElectricalTestForm;
  oilAnalysis: OilAnalysisForm;
  workLogs: WorkLogEntry[];
  spareParts: SparePartEntry[];
  incidentReport: IncidentReportForm;
  expandedSections: Record<string, boolean>;
  isSubmitting: boolean;
  error: string | null;

  // Handlers
  updateFormField: (field: keyof TaskFormData, value: string) => void;
  handleDateChange: (date: Date | undefined) => void;
  toggleSection: (section: string) => void;
  setVisualInspection: React.Dispatch<React.SetStateAction<VisualInspectionForm>>;
  setElectricalTest: React.Dispatch<React.SetStateAction<ElectricalTestForm>>;
  setOilAnalysis: React.Dispatch<React.SetStateAction<OilAnalysisForm>>;
  addWorkLog: () => void;
  removeWorkLog: (id: string) => void;
  updateWorkLog: (id: string, field: keyof WorkLogEntry, value: string) => void;
  addSparePart: () => void;
  removeSparePart: (id: string) => void;
  updateSparePart: (id: string, field: keyof SparePartEntry, value: string) => void;
  setIncidentReport: React.Dispatch<React.SetStateAction<IncidentReportForm>>;
  handleSubmit: (isDraft?: boolean) => Promise<Task | void>;
  resetForm: () => void;
}

// Default form values
const getDefaultFormData = (initialData?: Partial<TaskFormData>): TaskFormData => ({
  title: initialData?.title || '',
  taskType: initialData?.taskType || '',
  priority: initialData?.priority || '',
  description: initialData?.description || '',
  assetId: initialData?.assetId || '',
  assignedTo: initialData?.assignedTo || '',
  dueDate: initialData?.dueDate || '',
  dueTime: initialData?.dueTime || '',
  estimatedDuration: initialData?.estimatedDuration || '',
  adminInstructions: initialData?.adminInstructions || '',
});

const getDefaultVisualInspection = (): VisualInspectionForm => ({
  oilLeakage: false,
  rustingDamage: '',
  bushingCondition: '',
  earthingCondition: '',
  silicaGelColor: '',
  bodyHeat: '',
  remarks: '',
});

const getDefaultElectricalTest = (): ElectricalTestForm => ({
  irValuePrimary: '',
  irValueSecondary: '',
  windingResistance: '',
  voltageRatio: '',
  magneticBalance: '',
  oilBDV: '',
  notes: '',
});

const getDefaultOilAnalysis = (): OilAnalysisForm => ({
  sampleTaken: false,
  oilLevel: '',
  oilColor: '',
  oilClarity: '',
  isToppedUp: false,
  labReferenceNumber: '',
});

const getDefaultWorkLog = (): WorkLogEntry => ({
  id: Date.now().toString(),
  actionType: '',
  description: '',
  manHours: '',
  status: ''
});

const getDefaultSparePart = (): SparePartEntry => ({
  id: Date.now().toString(),
  partName: '',
  partCode: '',
  quantity: '',
  unit: 'pcs',
  reason: '',
  disposalMethod: ''
});

const getDefaultIncidentReport = (): IncidentReportForm => ({
  hasIncident: false,
  incidentType: '',
  severity: '',
  description: '',
  immediateAction: '',
});

export function useTaskForm({ 
  initialData, 
  isEdit = false, 
  taskId 
}: UseTaskFormOptions = {}): UseTaskFormReturn {
  const navigate = useNavigate();
  
  // Loading and error states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Basic form data
  const [formData, setFormData] = useState<TaskFormData>(getDefaultFormData(initialData));

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    initialData?.dueDate ? new Date(initialData.dueDate) : undefined
  );

  // Expanded sections state
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    visual: true,
    electrical: true,
    oil: true,
    worklog: true,
    spareparts: true,
    incident: true,
  });

  // Inspection forms
  const [visualInspection, setVisualInspection] = useState<VisualInspectionForm>(
    getDefaultVisualInspection()
  );

  const [electricalTest, setElectricalTest] = useState<ElectricalTestForm>(
    getDefaultElectricalTest()
  );

  const [oilAnalysis, setOilAnalysis] = useState<OilAnalysisForm>(
    getDefaultOilAnalysis()
  );

  const [workLogs, setWorkLogs] = useState<WorkLogEntry[]>([getDefaultWorkLog()]);

  const [spareParts, setSpareParts] = useState<SparePartEntry[]>([getDefaultSparePart()]);

  const [incidentReport, setIncidentReport] = useState<IncidentReportForm>(
    getDefaultIncidentReport()
  );

  // ==========================================================================
  // FORM FIELD HANDLERS
  // ==========================================================================

  const updateFormField = useCallback((field: keyof TaskFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  }, []);

  const handleDateChange = useCallback((date: Date | undefined) => {
    setSelectedDate(date);
    if (date) {
      setFormData(prev => ({ 
        ...prev, 
        dueDate: dayjs(date).format('YYYY-MM-DD')
      }));
    } else {
      setFormData(prev => ({ ...prev, dueDate: '' }));
    }
  }, []);

  const toggleSection = useCallback((section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  }, []);

  // ==========================================================================
  // WORK LOG HANDLERS
  // ==========================================================================

  const addWorkLog = useCallback(() => {
    setWorkLogs(prev => [...prev, getDefaultWorkLog()]);
  }, []);

  const removeWorkLog = useCallback((id: string) => {
    setWorkLogs(prev => {
      if (prev.length <= 1) return prev;
      return prev.filter(w => w.id !== id);
    });
  }, []);

  const updateWorkLog = useCallback((id: string, field: keyof WorkLogEntry, value: string) => {
    setWorkLogs(prev => prev.map(w => 
      w.id === id ? { ...w, [field]: value } : w
    ));
  }, []);

  // ==========================================================================
  // SPARE PARTS HANDLERS
  // ==========================================================================

  const addSparePart = useCallback(() => {
    setSpareParts(prev => [...prev, getDefaultSparePart()]);
  }, []);

  const removeSparePart = useCallback((id: string) => {
    setSpareParts(prev => {
      if (prev.length <= 1) return prev;
      return prev.filter(p => p.id !== id);
    });
  }, []);

  const updateSparePart = useCallback((id: string, field: keyof SparePartEntry, value: string) => {
    setSpareParts(prev => prev.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  }, []);

  // ==========================================================================
  // FORM VALIDATION
  // ==========================================================================

  const validateForm = useCallback((): boolean => {
    // Required fields validation
    if (!formData.title.trim()) {
      setError('Task title is required');
      return false;
    }

    if (!formData.taskType) {
      setError('Task type is required');
      return false;
    }

    if (!formData.priority) {
      setError('Priority is required');
      return false;
    }

    if (!formData.assetId) {
      setError('Please select an asset');
      return false;
    }

    if (!formData.dueDate) {
      setError('Due date is required');
      return false;
    }

    // Validate incident report if has incident
    // if (incidentReport.hasIncident) {
    //   if (!incidentReport.incidentType) {
    //     setError('Incident type is required');
    //     return false;
    //   }
    //   if (!incidentReport.severity) {
    //     setError('Incident severity is required');
    //     return false;
    //   }
    //   if (!incidentReport.description.trim()) {
    //     setError('Incident description is required');
    //     return false;
    //   }
    // }

    return true;
  }, [formData, incidentReport]);

  // ==========================================================================
  // FORM SUBMISSION
  // ==========================================================================

  const handleSubmit = useCallback(async (isDraft: boolean = false): Promise<Task | void> => {
    setError(null);

    // Skip validation for drafts
    if (!isDraft && !validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Check if any inspection data has been filled
      // const hasVisualData = visualInspection.rustingDamage || 
      //                      visualInspection.bushingCondition || 
      //                      visualInspection.remarks;
      
      // const hasElectricalData = electricalTest.irValuePrimary || 
      //                           electricalTest.oilBDV || 
      //                           electricalTest.notes;
      
      // const hasOilData = oilAnalysis.oilLevel || 
      //                    oilAnalysis.oilColor || 
      //                    oilAnalysis.labReferenceNumber;
      
      // const hasWorkLogData = workLogs.some(w => w.actionType || w.description);
      
      // const hasSparePartsData = spareParts.some(p => p.partName || p.partCode);
      
      // const hasIncidentData = incidentReport.hasIncident;

      // Build task data
      const taskData: TaskCreateFormData = {
        ...formData,
        // ...(hasVisualData && { visualInspection }),
        // ...(hasElectricalData && { electricalTest }),
        // ...(hasOilData && { oilAnalysis }),
        // ...(hasWorkLogData && { workLogs: workLogs.filter(w => w.actionType || w.description) }),
        // ...(hasSparePartsData && { spareParts: spareParts.filter(p => p.partName || p.partCode) }),
        // ...(hasIncidentData && { incidentReport }),
      };

      let result: Task;

      if (isEdit && taskId) {
        // Update existing task
        const updateData: Partial<TaskDetailEditForm> = {
          title: formData.title,
          taskType: formData.taskType as any,
          priority: formData.priority as any,
          description: formData.description,
          dueDate: formData.dueDate,
          dueTime: formData.dueTime,
          estimatedDuration: formData.estimatedDuration ? parseFloat(formData.estimatedDuration) : undefined,
          adminInstructions: formData.adminInstructions,
        };
        result = await taskService.updateTask(taskId, updateData);
      } else {
        // Create new task
        result = await taskService.createTask(taskData, isDraft);
      }

      // Navigate to tasks list on success
      navigate('/tasks');
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit task. Please try again.';
      setError(errorMessage);
      console.error('Task submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  }, [
    formData,
    visualInspection,
    electricalTest,
    oilAnalysis,
    workLogs,
    spareParts,
    incidentReport,
    isEdit,
    taskId,
    validateForm,
    navigate
  ]);

  // ==========================================================================
  // RESET FORM
  // ==========================================================================

  const resetForm = useCallback(() => {
    setFormData(getDefaultFormData());
    setSelectedDate(undefined);
    setVisualInspection(getDefaultVisualInspection());
    setElectricalTest(getDefaultElectricalTest());
    setOilAnalysis(getDefaultOilAnalysis());
    setWorkLogs([getDefaultWorkLog()]);
    setSpareParts([getDefaultSparePart()]);
    setIncidentReport(getDefaultIncidentReport());
    setExpandedSections({
      visual: true,
      electrical: true,
      oil: true,
      worklog: true,
      spareparts: true,
      incident: true,
    });
    setError(null);
  }, []);

  return {
    // Form data
    formData,
    selectedDate,
    visualInspection,
    electricalTest,
    oilAnalysis,
    workLogs,
    spareParts,
    incidentReport,
    expandedSections,
    isSubmitting,
    error,

    // Handlers
    updateFormField,
    handleDateChange,
    toggleSection,
    setVisualInspection,
    setElectricalTest,
    setOilAnalysis,
    addWorkLog,
    removeWorkLog,
    updateWorkLog,
    addSparePart,
    removeSparePart,
    updateSparePart,
    setIncidentReport,
    handleSubmit,
    resetForm,
  };
}