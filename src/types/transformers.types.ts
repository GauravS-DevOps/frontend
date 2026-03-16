// All Transformer-related types consolidated

export type TransformerStatus = 'operational' | 'maintenance' | 'failed' | 'decommissioned' | 'in_warehouse';

export type FailureType =
  | 'overload'
  | 'short_circuit'
  | 'insulation_failure'
  | 'oil_leakage'
  | 'winding_failure'
  | 'bushing_failure'
  | 'cooling_failure'
  | 'tap_changer_failure'
  | 'external_damage'
  | 'lightning_strike'
  | 'other';

export type IndentType = 'repair' | 'maintenance' | 'replacement' | 'inspection' | 'emergency';
export type IndentStatus = 'pending' | 'approved' | 'in_progress' | 'completed' | 'rejected' | 'cancelled';

// Transformer
export interface Transformer {
  id: string;
  name: string;
  code: string;
  systemCode: string;
  discomId: string;
  discomName?: string;
  feederId: string;
  feederName?: string;
  warehouseId?: string;
  warehouseName?: string;

  // Technical Details
  capacity: string;
  serialNumber: string;
  modelNumber: string;
  manufacturer?: string;
  manufacturingDate?: string;
  installationDate?: string;
  health: number;
  warrantyExpiry: string;
  ratedCapacity: string;
  primaryVoltage: string;
  secondaryVoltage: string;
  frequency: string;
  coolingType: string;
  insulationClass: string;
  vectorGroup: string;
  blockchainId?: string;

  // Location
  location?: string;
  latitude?: number;
  longitude?: number;

  // Status
  status: TransformerStatus;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Indent / Request
export interface TransformerIndent {
  id: string;
  transformerId: string;
  indentNumber: string;
  type: IndentType;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: IndentStatus;
  requestedBy: string;
  requestedByName: string;
  requestedDate: string;
  approvedBy?: string;
  approvedByName?: string;
  approvedDate?: string;
  description: string;
  estimatedCost?: number;
  actualCost?: number;
  completedDate?: string;
  remarks?: string;
}

// Spare Part Usage
export interface SparePartUsage {
  id: string;
  transformerId: string;
  sparePartId: string;
  sparePartName: string;
  sparePartCode: string;
  action: 'replaced' | 'repaired' | 'changed';
  quantity: number;
  unitCost: number;
  totalCost: number;
  reason: string;
  replacedDate: string;
  replacedBy: string;
  replacedByName: string;
  oldPartCondition?: string;
  newPartSerialNumber?: string;
  warrantyApplicable: boolean;
  indentId?: string;
  indentNumber?: string;
  remarks?: string;
}

// Failure Report
export interface FailureReport {
  id: string;
  transformerId: string;
  failureNumber: string;
  failureDate: string;
  failureType: FailureType;
  severity: 'minor' | 'moderate' | 'major' | 'critical';
  cause: string;
  description: string;
  affectedArea?: string;
  downtime: number;
  impactedConsumers?: number;
  reportedBy: string;
  reportedByName: string;
  investigatedBy?: string;
  investigatedByName?: string;
  rootCauseAnalysis?: string;
  correctiveAction?: string;
  preventiveMeasures?: string;
  repairStartDate?: string;
  repairEndDate?: string;
  repairCost?: number;
  status: 'reported' | 'investigating' | 'repairing' | 'resolved' | 'closed';
  images?: string[];
}

// Energy Reading
export interface EnergyReading {
  id: string;
  transformerId: string;
  readingDate: string;
  readingTime: string;

  inputVoltageR: number;
  inputVoltageY: number;
  inputVoltageB: number;
  inputCurrentR: number;
  inputCurrentY: number;
  inputCurrentB: number;
  inputPowerFactor: number;
  inputKW: number;
  inputKVA: number;
  inputKWH: number;

  outputVoltageR: number;
  outputVoltageY: number;
  outputVoltageB: number;
  outputCurrentR: number;
  outputCurrentY: number;
  outputCurrentB: number;
  outputPowerFactor: number;
  outputKW: number;
  outputKVA: number;
  outputKWH: number;

  efficiency: number;
  loadPercentage: number;
  losses: number;

  ambientTemperature?: number;
  oilTemperature?: number;
  windingTemperature?: number;

  recordedBy: string;
  recordedByName: string;
  remarks?: string;
}

// Maintenance
export interface MaintenanceRecord {
  id: string;
  transformerId: string;
  maintenanceNumber: string;
  type: 'preventive' | 'corrective' | 'emergency' | 'routine_inspection';
  scheduledDate: string;
  completedDate?: string;
  performedBy: string;
  performedByName: string;
  description: string;
  findings?: string;
  actionsPerformed: string[];
  partsReplaced?: string[];
  cost?: number;
  nextScheduledDate?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'overdue' | 'cancelled';
  healthBefore?: number;
  healthAfter?: number;
}

// Scrap Analysis
export interface ScrapAnalysis {
  transformerId: string;
  currentAge: number;
  expectedLifespan: number;
  remainingLife: number;
  estimatedScrapDate: string;
  currentHealth: number;
  healthDeclineRate: number;
  totalFailures: number;
  totalRepairCost: number;
  currentMarketValue: number;
  scrapValue: number;
  recommendedAction: 'continue' | 'major_overhaul' | 'plan_replacement' | 'immediate_replacement';
  recommendation: string;
  factors: ScrapFactor[];
}

export interface ScrapFactor {
  factor: string;
  impact: 'positive' | 'negative' | 'neutral';
  score: number;
  description: string;
}

// Analytics
export interface TransformerAnalytics {
  transformerId: string;
  totalFailures: number;
  failuresByType: { type: string; count: number }[];
  failuresByMonth: { month: string; count: number }[];
  averageDowntime: number;
  mtbf: number;
  mttr: number;

  totalRepairs: number;
  repairsByType: { type: string; count: number }[];
  totalRepairCost: number;
  averageRepairCost: number;
  repairCostByMonth: { month: string; cost: number }[];

  totalSparePartsUsed: number;
  sparePartsCost: number;
  topSparePartsUsed: { partName: string; count: number; cost: number }[];

  averageEfficiency: number;
  averageLoadPercentage: number;
  peakLoad: number;
  averageLosses: number;
  energyTrend: { date: string; inputKWH: number; outputKWH: number; efficiency: number }[];

  healthTrend: { date: string; health: number }[];
  healthDeclineRate: number;

  totalOperatingCost: number;
  costPerKWH: number;
}

// Insights
export interface TransformerInsight {
  id: string;
  type: 'warning' | 'info' | 'success' | 'critical';
  category: 'health' | 'energy' | 'maintenance' | 'cost' | 'failure';
  title: string;
  description: string;
  value?: string;
  trend?: 'up' | 'down' | 'stable';
  actionRequired?: boolean;
  recommendedAction?: string;
  priority: number;
}

// Form Data
export interface TransformerFormData {
  name: string;
  code: string;
  systemCode: string;
  discomId: string;
  feederId: string;
  warehouseId?: string;
  capacity: string;
  serialNumber: string;
  modelNumber: string;
  manufacturer?: string;
  manufacturingDate?: string;
  installationDate?: string;
  health: number | null;
  warrantyExpiry: string;
  ratedCapacity: string;
  primaryVoltage: string;
  secondaryVoltage: string;
  frequency: string;
  coolingType: string;
  insulationClass: string;
  vectorGroup: string;
  blockchainId?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  isActive: boolean;
}

// Filter Types
export interface TransformerFilters {
  searchQuery: string;
  healthFilter: string;
  locationFilter: string;
  capacityFilter: string;
  statusFilter?: TransformerStatus | 'all';
}

// Dropdown Options
export const failureTypeOptions = [
  { value: 'overload', label: 'Overload' },
  { value: 'short_circuit', label: 'Short Circuit' },
  { value: 'insulation_failure', label: 'Insulation Failure' },
  { value: 'oil_leakage', label: 'Oil Leakage' },
  { value: 'winding_failure', label: 'Winding Failure' },
  { value: 'bushing_failure', label: 'Bushing Failure' },
  { value: 'cooling_failure', label: 'Cooling Failure' },
  { value: 'tap_changer_failure', label: 'Tap Changer Failure' },
  { value: 'external_damage', label: 'External Damage' },
  { value: 'lightning_strike', label: 'Lightning Strike' },
  { value: 'other', label: 'Other' },
];

export const indentTypeOptions = [
  { value: 'repair', label: 'Repair' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'replacement', label: 'Replacement' },
  { value: 'inspection', label: 'Inspection' },
  { value: 'emergency', label: 'Emergency' },
];

export const transformerStatusOptions = [ 
  { value: 'operational', label: 'Operational' },
  { value: 'maintenance', label: 'Under Maintenance' },
  { value: 'failed', label: 'Failed' },
  { value: 'decommissioned', label: 'Decommissioned' },
  { value: 'in_warehouse', label: 'In Warehouse' },
];



// Backend API Response Types

export interface TransformerStatsResponse {
  total: number,
  operational: number,
  maintenance: number,
  faulty: number,
  decommissioned: number,
  inWarehouse: number,
  inField: number,
  healthyCount: number,
  warningCount: number,
  criticalCount: number,
  averageHealth: number,
}

export interface CapacityDistribution {
  capacity: string; // e.g., "100", "250", "500", "Unknown"
  count: number;
}

export interface CapacityDistributionResponse {
  distribution: CapacityDistribution[];
}

export interface HealthDistributionRange {
  label: string; // e.g., "90-100%", "70-89%"
  min: number;
  max: number;
  count: number;
  color: string; // e.g., "bg-green-500"
}

export interface HealthDistributionResponse {
  ranges: HealthDistributionRange[];
}

export interface DashboardStatsResponse {
  stats: TransformerStatsResponse;
  capacityDistribution: CapacityDistribution[];
  healthDistribution: HealthDistributionRange[];
}