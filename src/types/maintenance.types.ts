// ============================================================================
// MAINTENANCE EXECUTION MODULE TYPES
// Based on Database Schema
// ============================================================================

// ============================================================================
// ENUMS
// ============================================================================

export type RustingBodyDamage = 'None' | 'Minor' | 'Severe';
export type BushingCondition = 'Intact' | 'Chipped' | 'Cracked';
export type EarthingCondition = 'Connected' | 'Loose' | 'Disconnected';
export type SilicaGelColor = 'Blue' | 'Pink' | 'Orange' | 'White';
export type BodyHeatStatus = 'Normal' | 'Overheating';
export type OilLevelStatus = 'High' | 'Medium' | 'Low' | 'Critical';
export type OilColor = 'Clear' | 'Dark' | 'Cloudy' | 'Black';
export type OilClarity = 'Transparent' | 'Hazy' | 'Opaque';
export type ActionType = 'Repair' | 'Cleaning' | 'Tightening' | 'Replacement';
export type WorkStatus = 'Completed' | 'Pending Follow-up';
export type SparePartReason = 'Wear & Tear' | 'Broken' | 'Upgrade';
export type DisposalMethod = 'Scrap' | 'Refurbish' | 'Bin';
export type IncidentType = 'Fire' | 'Theft' | 'Vandalism' | 'Animal Intrusion' | 'Explosion' | 'Other';
export type Severity = 'Low' | 'Medium' | 'High';
export type InspectionStatus = 'pending' | 'in-progress' | 'completed' | 'skipped';

// ============================================================================
// MAINTENANCE SESSION
// ============================================================================

export interface MaintenanceSession {
  id: string;
  taskId: string;
  assetId: string;
  startedAt: string;
  completedAt?: string;
  engineerId: string;
  engineerName: string;
  status: 'in-progress' | 'completed' | 'paused';
  overallHealthScore?: number;
  notes?: string;
}

// ============================================================================
// TABLE 1: VISUAL INSPECTION
// ============================================================================

export interface VisualInspection {
  id: string;
  sessionId: string;
  oilLeakage: boolean;
  rustingBodyDamage: RustingBodyDamage;
  bushingCondition: BushingCondition;
  earthingCondition: EarthingCondition;
  silicaGelColor: SilicaGelColor;
  bodyHeatStatus: BodyHeatStatus;
  tankCondition?: string;
  paintCondition?: string;
  foundationCondition?: string;
  breatherCondition?: string;
  overallCleanliness?: string;
  photoUrls: string[];
  remarks: string;
  submittedAt: string;
  submittedBy: string;
}

export interface VisualInspectionFormData {
  oilLeakage: boolean;
  rustingBodyDamage: RustingBodyDamage;
  bushingCondition: BushingCondition;
  earthingCondition: EarthingCondition;
  silicaGelColor: SilicaGelColor;
  bodyHeatStatus: BodyHeatStatus;
  tankCondition?: string;
  paintCondition?: string;
  foundationCondition?: string;
  breatherCondition?: string;
  overallCleanliness?: string;
  photos?: File[];
  remarks: string;
}

// ============================================================================
// TABLE 2: ELECTRICAL INSPECTION
// ============================================================================

export interface ElectricalInspection {
  id: string;
  sessionId: string;
  irValuePrimaryMohm: number;
  irValueSecondaryMohm: number;
  windingResistanceOhm: number;
  voltageRatioV1V2: number;
  magneticBalanceAmp: number;
  oilBdvKv: number;
  loadCurrent?: number;
  temperatureRise?: number;
  voltageHV?: number;
  voltageLV?: number;
  testResult: 'Pass' | 'Fail' | 'Conditional';
  testReportImageUrl?: string;
  notes: string;
  submittedAt: string;
  submittedBy: string;
}

export interface ElectricalInspectionFormData {
  irValuePrimaryMohm: number;
  irValueSecondaryMohm: number;
  windingResistanceOhm: number;
  voltageRatioV1V2: number;
  magneticBalanceAmp: number;
  oilBdvKv: number;
  loadCurrent?: number;
  temperatureRise?: number;
  voltageHV?: number;
  voltageLV?: number;
  testResult: 'Pass' | 'Fail' | 'Conditional';
  testReportImage?: File;
  notes: string;
}

// ============================================================================
// TABLE 3: OIL ANALYSIS
// ============================================================================

export interface OilAnalysis {
  id: string;
  sessionId: string;
  sampleTaken: boolean;
  oilLevelStatus: OilLevelStatus;
  oilColor: OilColor;
  oilClarity: OilClarity;
  isToppedUp: boolean;
  moistureContent?: number;
  bdvValue?: number;
  acidity?: number;
  labReferenceNumber?: string;
  labTestRequired: boolean;
  sampleId?: string;
  notes: string;
  submittedAt: string;
  submittedBy: string;
}

export interface OilAnalysisFormData {
  sampleTaken: boolean;
  oilLevelStatus: OilLevelStatus;
  oilColor: OilColor;
  oilClarity: OilClarity;
  isToppedUp: boolean;
  moistureContent?: number;
  bdvValue?: number;
  acidity?: number;
  labReferenceNumber?: string;
  labTestRequired: boolean;
  sampleId?: string;
  notes: string;
}

// ============================================================================
// TABLE 4: MAINTENANCE WORK LOGS
// ============================================================================

export interface MaintenanceWorkLog {
  id: string;
  sessionId: string;
  actionType: ActionType;
  description: string;
  manHours: number;
  photoBeforeUrl?: string;
  photoAfterUrl?: string;
  status: WorkStatus;
  toolsUsed?: string[];
  safetyPrecautions?: string;
  submittedAt: string;
  submittedBy: string;
}

export interface MaintenanceWorkLogFormData {
  actionType: ActionType;
  description: string;
  manHours: number;
  photoBefore?: File;
  photoAfter?: File;
  status: WorkStatus;
  toolsUsed?: string[];
  safetyPrecautions?: string;
}

// ============================================================================
// TABLE 5: SPARE PARTS CONSUMED
// ============================================================================

export interface SparePartConsumed {
  id: string;
  sessionId: string;
  partName: string;
  partCodeSku: string;
  quantity: number;
  reason: SparePartReason;
  oldPartPhotoUrl?: string;
  newPartBarcode?: string;
  disposalMethod: DisposalMethod;
  warrantyNotes?: string;
  unitCost?: number;
  totalCost?: number;
  submittedAt: string;
  submittedBy: string;
}

export interface SparePartConsumedFormData {
  partName: string;
  partCodeSku: string;
  quantity: number;
  reason: SparePartReason;
  oldPartPhoto?: File;
  newPartBarcode?: string;
  disposalMethod: DisposalMethod;
  warrantyNotes?: string;
  unitCost?: number;
}

// ============================================================================
// TABLE 6: INCIDENT REPORTS
// ============================================================================

export interface IncidentReport {
  id: string;
  sessionId: string;
  hasIncident: boolean;
  incidentType?: IncidentType;
  severity?: Severity;
  description?: string;
  photoEvidenceUrls?: string[];
  immediateActionTaken?: string;
  reportedToAuthorities?: boolean;
  authoritiesContactInfo?: string;
  followUpRequired?: boolean;
  submittedAt: string;
  submittedBy: string;
}

export interface IncidentReportFormData {
  hasIncident: boolean;
  incidentType?: IncidentType;
  severity?: Severity;
  description?: string;
  photoEvidence?: File[];
  immediateActionTaken?: string;
  reportedToAuthorities?: boolean;
  authoritiesContactInfo?: string;
  followUpRequired?: boolean;
}

// ============================================================================
// COMPLETE INSPECTION DATA (for Task Details)
// ============================================================================

export interface CompleteInspectionData {
  session: MaintenanceSession;
  visualInspection?: VisualInspection;
  electricalInspection?: ElectricalInspection;
  oilAnalysis?: OilAnalysis;
  workLogs: MaintenanceWorkLog[];
  sparePartsConsumed: SparePartConsumed[];
  incidentReport?: IncidentReport;
}

// ============================================================================
// INSPECTION CATEGORY CONFIG
// ============================================================================

export interface InspectionCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  status: InspectionStatus;
  isRequired: boolean;
  order: number;
}

export const INSPECTION_CATEGORIES: InspectionCategory[] = [
  {
    id: 'visual',
    name: 'Visual Inspection',
    description: 'Inspect physical condition, leakage, and components',
    icon: 'Eye',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
    status: 'pending',
    isRequired: true,
    order: 1,
  },
  {
    id: 'electrical',
    name: 'Electrical Testing',
    description: 'Measure IR values, winding resistance, and voltage',
    icon: 'Zap',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100',
    status: 'pending',
    isRequired: true,
    order: 2,
  },
  {
    id: 'oil',
    name: 'Oil Analysis',
    description: 'Check oil condition, level, and take samples',
    icon: 'Droplet',
    color: 'text-cyan-700',
    bgColor: 'bg-cyan-100',
    status: 'pending',
    isRequired: true,
    order: 3,
  },
  {
    id: 'maintenance',
    name: 'Work & Repair',
    description: 'Record maintenance actions and repairs performed',
    icon: 'Wrench',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    status: 'pending',
    isRequired: false,
    order: 4,
  },
  {
    id: 'spares',
    name: 'Spare Parts',
    description: 'Document parts replaced and inventory used',
    icon: 'Package',
    color: 'text-purple-700',
    bgColor: 'bg-purple-100',
    status: 'pending',
    isRequired: false,
    order: 5,
  },
  {
    id: 'incident',
    name: 'Incident Report',
    description: 'Report issues, failures, or safety concerns',
    icon: 'AlertTriangle',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
    status: 'pending',
    isRequired: true,
    order: 6,
  },
];
