import { useState, useCallback } from 'react';
import {
  MaintenanceSession,
  VisualInspection,
  VisualInspectionFormData,
  ElectricalInspection,
  ElectricalInspectionFormData,
  OilAnalysis,
  OilAnalysisFormData,
  MaintenanceWorkLog,
  MaintenanceWorkLogFormData,
  SparePartConsumed,
  SparePartConsumedFormData,
  IncidentReport,
  IncidentReportFormData,
  CompleteInspectionData,
  InspectionStatus,
} from '../types/maintenance.types';

// ============================================================================
// MOCK DATA GENERATORS
// ============================================================================

const generateMockSession = (taskId: string): MaintenanceSession => ({
  id: `session-${taskId}`,
  taskId,
  assetId: 'DT-001',
  startedAt: new Date(Date.now() - 3600000).toISOString(),
  engineerId: 'eng-001',
  engineerName: 'John Smith',
  status: 'in-progress',
  notes: '',
});

const generateMockVisualInspection = (sessionId: string): VisualInspection => ({
  id: `vi-${sessionId}`,
  sessionId,
  oilLeakage: false,
  rustingBodyDamage: 'Minor',
  bushingCondition: 'Intact',
  earthingCondition: 'Connected',
  silicaGelColor: 'Blue',
  bodyHeatStatus: 'Normal',
  tankCondition: 'Good',
  paintCondition: 'Fair',
  foundationCondition: 'Good',
  breatherCondition: 'Good',
  overallCleanliness: 'Good',
  photoUrls: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300',
  ],
  remarks: 'Minor rust spots observed on the outer casing. Recommend paint touch-up in next maintenance cycle.',
  submittedAt: new Date(Date.now() - 3000000).toISOString(),
  submittedBy: 'John Smith',
});

const generateMockElectricalInspection = (sessionId: string): ElectricalInspection => ({
  id: `ei-${sessionId}`,
  sessionId,
  irValuePrimaryMohm: 1250,
  irValueSecondaryMohm: 980,
  windingResistanceOhm: 2.4,
  voltageRatioV1V2: 26.5,
  magneticBalanceAmp: 0.5,
  oilBdvKv: 65,
  loadCurrent: 45,
  temperatureRise: 35,
  voltageHV: 11.2,
  voltageLV: 0.415,
  testResult: 'Pass',
  testReportImageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=300',
  notes: 'All electrical parameters within acceptable range. No abnormalities detected.',
  submittedAt: new Date(Date.now() - 2500000).toISOString(),
  submittedBy: 'John Smith',
});

const generateMockOilAnalysis = (sessionId: string): OilAnalysis => ({
  id: `oa-${sessionId}`,
  sessionId,
  sampleTaken: true,
  oilLevelStatus: 'Medium',
  oilColor: 'Clear',
  oilClarity: 'Transparent',
  isToppedUp: false,
  moistureContent: 12,
  bdvValue: 65,
  acidity: 0.03,
  labReferenceNumber: 'LAB-2024-0156',
  labTestRequired: true,
  sampleId: 'OIL-2024-156',
  notes: 'Oil sample sent to lab for detailed analysis. BDV value is acceptable. Moisture content within limits.',
  submittedAt: new Date(Date.now() - 2000000).toISOString(),
  submittedBy: 'John Smith',
});

const generateMockWorkLogs = (sessionId: string): MaintenanceWorkLog[] => [
  {
    id: `wl-${sessionId}-1`,
    sessionId,
    actionType: 'Cleaning',
    description: 'Cleaned transformer body and removed dust accumulation from cooling fins.',
    manHours: 1.5,
    photoBeforeUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=300',
    photoAfterUrl: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300',
    status: 'Completed',
    toolsUsed: ['Brush', 'Cloth', 'Air Blower'],
    safetyPrecautions: 'Wore PPE, ensured power isolation',
    submittedAt: new Date(Date.now() - 1500000).toISOString(),
    submittedBy: 'John Smith',
  },
  {
    id: `wl-${sessionId}-2`,
    sessionId,
    actionType: 'Tightening',
    description: 'Checked and tightened all terminal connections and bushing clamps.',
    manHours: 0.5,
    status: 'Completed',
    toolsUsed: ['Torque Wrench', 'Spanner Set'],
    safetyPrecautions: 'Used insulated tools',
    submittedAt: new Date(Date.now() - 1400000).toISOString(),
    submittedBy: 'John Smith',
  },
];

const generateMockSparePartsConsumed = (sessionId: string): SparePartConsumed[] => [
  {
    id: `sp-${sessionId}-1`,
    sessionId,
    partName: 'Terminal Connectors',
    partCodeSku: 'TC-450-12',
    quantity: 4,
    reason: 'Wear & Tear',
    oldPartPhotoUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
    newPartBarcode: 'BC-2024-001',
    disposalMethod: 'Scrap',
    warrantyNotes: 'Replaced under warranty',
    unitCost: 25,
    totalCost: 100,
    submittedAt: new Date(Date.now() - 1000000).toISOString(),
    submittedBy: 'John Smith',
  },
  {
    id: `sp-${sessionId}-2`,
    sessionId,
    partName: 'Gasket Set',
    partCodeSku: 'GS-DT25',
    quantity: 1,
    reason: 'Wear & Tear',
    disposalMethod: 'Scrap',
    unitCost: 45,
    totalCost: 45,
    submittedAt: new Date(Date.now() - 900000).toISOString(),
    submittedBy: 'John Smith',
  },
];

const generateMockIncidentReport = (sessionId: string): IncidentReport => ({
  id: `ir-${sessionId}`,
  sessionId,
  hasIncident: false,
  submittedAt: new Date(Date.now() - 500000).toISOString(),
  submittedBy: 'John Smith',
});

// ============================================================================
// MAIN CONTROLLER HOOK
// ============================================================================

export interface UseMaintenanceControllerReturn {
  // Session
  session: MaintenanceSession | null;
  startSession: (taskId: string, assetId: string) => Promise<MaintenanceSession>;
  completeSession: () => Promise<void>;
  
  // Visual Inspection
  visualInspection: VisualInspection | null;
  submitVisualInspection: (data: VisualInspectionFormData) => Promise<void>;
  
  // Electrical Inspection
  electricalInspection: ElectricalInspection | null;
  submitElectricalInspection: (data: ElectricalInspectionFormData) => Promise<void>;
  
  // Oil Analysis
  oilAnalysis: OilAnalysis | null;
  submitOilAnalysis: (data: OilAnalysisFormData) => Promise<void>;
  
  // Work Logs
  workLogs: MaintenanceWorkLog[];
  addWorkLog: (data: MaintenanceWorkLogFormData) => Promise<void>;
  updateWorkLog: (id: string, data: Partial<MaintenanceWorkLogFormData>) => Promise<void>;
  deleteWorkLog: (id: string) => Promise<void>;
  
  // Spare Parts
  sparePartsConsumed: SparePartConsumed[];
  addSparePart: (data: SparePartConsumedFormData) => Promise<void>;
  updateSparePart: (id: string, data: Partial<SparePartConsumedFormData>) => Promise<void>;
  deleteSparePart: (id: string) => Promise<void>;
  
  // Incident Report
  incidentReport: IncidentReport | null;
  submitIncidentReport: (data: IncidentReportFormData) => Promise<void>;
  
  // Loading states
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  
  // Complete data
  getCompleteInspectionData: () => CompleteInspectionData | null;
  loadInspectionData: (taskId: string) => Promise<void>;
  
  // Status
  getCategoryStatus: (categoryId: string) => InspectionStatus;
}

export function useMaintenanceController(): UseMaintenanceControllerReturn {
  const [session, setSession] = useState<MaintenanceSession | null>(null);
  const [visualInspection, setVisualInspection] = useState<VisualInspection | null>(null);
  const [electricalInspection, setElectricalInspection] = useState<ElectricalInspection | null>(null);
  const [oilAnalysis, setOilAnalysis] = useState<OilAnalysis | null>(null);
  const [workLogs, setWorkLogs] = useState<MaintenanceWorkLog[]>([]);
  const [sparePartsConsumed, setSparePartsConsumed] = useState<SparePartConsumed[]>([]);
  const [incidentReport, setIncidentReport] = useState<IncidentReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load inspection data for a task
  const loadInspectionData = useCallback(async (taskId: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockSession = generateMockSession(taskId);
      setSession(mockSession);
      setVisualInspection(generateMockVisualInspection(mockSession.id));
      setElectricalInspection(generateMockElectricalInspection(mockSession.id));
      setOilAnalysis(generateMockOilAnalysis(mockSession.id));
      setWorkLogs(generateMockWorkLogs(mockSession.id));
      setSparePartsConsumed(generateMockSparePartsConsumed(mockSession.id));
      setIncidentReport(generateMockIncidentReport(mockSession.id));
    } catch (err) {
      setError('Failed to load inspection data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Start a new session
  const startSession = useCallback(async (taskId: string, assetId: string): Promise<MaintenanceSession> => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const newSession: MaintenanceSession = {
        id: `session-${Date.now()}`,
        taskId,
        assetId,
        startedAt: new Date().toISOString(),
        engineerId: 'current-user',
        engineerName: 'Current User',
        status: 'in-progress',
      };
      setSession(newSession);
      return newSession;
    } finally {
      setIsSaving(false);
    }
  }, []);

  // Complete session
  const completeSession = useCallback(async () => {
    if (!session) return;
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setSession(prev => prev ? { ...prev, status: 'completed', completedAt: new Date().toISOString() } : null);
    } finally {
      setIsSaving(false);
    }
  }, [session]);

  // Submit Visual Inspection
  const submitVisualInspection = useCallback(async (data: VisualInspectionFormData) => {
    if (!session) throw new Error('No active session');
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const inspection: VisualInspection = {
        id: `vi-${Date.now()}`,
        sessionId: session.id,
        ...data,
        photoUrls: [], // Would be uploaded URLs
        submittedAt: new Date().toISOString(),
        submittedBy: session.engineerName,
      };
      setVisualInspection(inspection);
    } finally {
      setIsSaving(false);
    }
  }, [session]);

  // Submit Electrical Inspection
  const submitElectricalInspection = useCallback(async (data: ElectricalInspectionFormData) => {
    if (!session) throw new Error('No active session');
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const inspection: ElectricalInspection = {
        id: `ei-${Date.now()}`,
        sessionId: session.id,
        ...data,
        testReportImageUrl: undefined, // Would be uploaded URL
        submittedAt: new Date().toISOString(),
        submittedBy: session.engineerName,
      };
      setElectricalInspection(inspection);
    } finally {
      setIsSaving(false);
    }
  }, [session]);

  // Submit Oil Analysis
  const submitOilAnalysis = useCallback(async (data: OilAnalysisFormData) => {
    if (!session) throw new Error('No active session');
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const analysis: OilAnalysis = {
        id: `oa-${Date.now()}`,
        sessionId: session.id,
        ...data,
        submittedAt: new Date().toISOString(),
        submittedBy: session.engineerName,
      };
      setOilAnalysis(analysis);
    } finally {
      setIsSaving(false);
    }
  }, [session]);

  // Add Work Log
  const addWorkLog = useCallback(async (data: MaintenanceWorkLogFormData) => {
    if (!session) throw new Error('No active session');
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const log: MaintenanceWorkLog = {
        id: `wl-${Date.now()}`,
        sessionId: session.id,
        ...data,
        photoBeforeUrl: undefined,
        photoAfterUrl: undefined,
        submittedAt: new Date().toISOString(),
        submittedBy: session.engineerName,
      };
      setWorkLogs(prev => [...prev, log]);
    } finally {
      setIsSaving(false);
    }
  }, [session]);

  // Update Work Log
  const updateWorkLog = useCallback(async (id: string, data: Partial<MaintenanceWorkLogFormData>) => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setWorkLogs(prev => prev.map(log => 
        log.id === id ? { ...log, ...data } : log
      ));
    } finally {
      setIsSaving(false);
    }
  }, []);

  // Delete Work Log
  const deleteWorkLog = useCallback(async (id: string) => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setWorkLogs(prev => prev.filter(log => log.id !== id));
    } finally {
      setIsSaving(false);
    }
  }, []);

  // Add Spare Part
  const addSparePart = useCallback(async (data: SparePartConsumedFormData) => {
    if (!session) throw new Error('No active session');
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const part: SparePartConsumed = {
        id: `sp-${Date.now()}`,
        sessionId: session.id,
        ...data,
        oldPartPhotoUrl: undefined,
        totalCost: (data.unitCost || 0) * data.quantity,
        submittedAt: new Date().toISOString(),
        submittedBy: session.engineerName,
      };
      setSparePartsConsumed(prev => [...prev, part]);
    } finally {
      setIsSaving(false);
    }
  }, [session]);

  // Update Spare Part
  const updateSparePart = useCallback(async (id: string, data: Partial<SparePartConsumedFormData>) => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setSparePartsConsumed(prev => prev.map(part => 
        part.id === id ? { ...part, ...data } : part
      ));
    } finally {
      setIsSaving(false);
    }
  }, []);

  // Delete Spare Part
  const deleteSparePart = useCallback(async (id: string) => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setSparePartsConsumed(prev => prev.filter(part => part.id !== id));
    } finally {
      setIsSaving(false);
    }
  }, []);

  // Submit Incident Report
  const submitIncidentReport = useCallback(async (data: IncidentReportFormData) => {
    if (!session) throw new Error('No active session');
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const report: IncidentReport = {
        id: `ir-${Date.now()}`,
        sessionId: session.id,
        ...data,
        photoEvidenceUrls: [],
        submittedAt: new Date().toISOString(),
        submittedBy: session.engineerName,
      };
      setIncidentReport(report);
    } finally {
      setIsSaving(false);
    }
  }, [session]);

  // Get category status
  const getCategoryStatus = useCallback((categoryId: string): InspectionStatus => {
    switch (categoryId) {
      case 'visual':
        return visualInspection ? 'completed' : 'pending';
      case 'electrical':
        return electricalInspection ? 'completed' : 'pending';
      case 'oil':
        return oilAnalysis ? 'completed' : 'pending';
      case 'maintenance':
        return workLogs.length > 0 ? 'completed' : 'pending';
      case 'spares':
        return sparePartsConsumed.length > 0 ? 'completed' : 'pending';
      case 'incident':
        return incidentReport ? 'completed' : 'pending';
      default:
        return 'pending';
    }
  }, [visualInspection, electricalInspection, oilAnalysis, workLogs, sparePartsConsumed, incidentReport]);

  // Get complete inspection data
  const getCompleteInspectionData = useCallback((): CompleteInspectionData | null => {
    if (!session) return null;
    return {
      session,
      visualInspection: visualInspection || undefined,
      electricalInspection: electricalInspection || undefined,
      oilAnalysis: oilAnalysis || undefined,
      workLogs,
      sparePartsConsumed,
      incidentReport: incidentReport || undefined,
    };
  }, [session, visualInspection, electricalInspection, oilAnalysis, workLogs, sparePartsConsumed, incidentReport]);

  return {
    session,
    startSession,
    completeSession,
    visualInspection,
    submitVisualInspection,
    electricalInspection,
    submitElectricalInspection,
    oilAnalysis,
    submitOilAnalysis,
    workLogs,
    addWorkLog,
    updateWorkLog,
    deleteWorkLog,
    sparePartsConsumed,
    addSparePart,
    updateSparePart,
    deleteSparePart,
    incidentReport,
    submitIncidentReport,
    isLoading,
    isSaving,
    error,
    getCompleteInspectionData,
    loadInspectionData,
    getCategoryStatus,
  };
}
