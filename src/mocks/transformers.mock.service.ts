import {
  Transformer,
  TransformerFormData,
  TransformerIndent,
  SparePartUsage,
  FailureReport,
  EnergyReading,
  MaintenanceRecord,
  ScrapAnalysis,
  TransformerAnalytics,
  TransformerInsight,
} from '@/types/transformers.types';
import { ApiResponse, PaginationatedData } from '@/api';
import { TransformerDetailsResponse } from '@/services/transformers.service';
import dayjs from 'dayjs';
import { Discom, Feeder } from '@/types/hierarchy.types';
import { Store } from '@/types/store.types';

// Mock Discoms
export const mockDiscoms: Discom[] = [
  {
    id: '1',
    name: 'UPPCL',
    code: 'UPPCL',
    systemCode: 'DISC001',
    address: 'Lucknow, Uttar Pradesh',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'DVVNL',
    code: 'DVVNL',
    systemCode: 'DISC002',
    address: 'Agra, Uttar Pradesh',
    isActive: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
];

// Mock Feeders
export const mockFeeders: Partial<Feeder>[] = [
  {
    id: '1',
    name: 'Feeder 11KV-01',
    code: 'F11KV01',
    voltageLevel: '11KV',
    systemCode: 'FEED001',
    discomId: '1',
    createdAt: new Date('2024-01-09'),
    updatedAt: new Date('2024-01-09'),
  },
  {
    id: '2',
    name: 'Feeder 33KV-01',
    code: 'F33KV01',
    voltageLevel: '33KV',
    systemCode: 'FEED002',
    discomId: '1',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    name: 'Feeder 11KV-02',
    code: 'F11KV02',
    voltageLevel: '11KV',
    systemCode: 'FEED003',
    discomId: '2',
    createdAt: new Date('2024-01-28'),
    updatedAt: new Date('2024-01-28'),
  },
];

// Mock Warehouses
export const mockWarehouses: Store[] = [
  { id: '1', name: 'Central Warehouse', code: 'CW001', is_active: true, created_at: dayjs().toISOString(), updated_at: dayjs().toISOString() },
  { id: '2', name: 'East Zone Warehouse', code: 'EZW001', is_active: true, created_at: dayjs().toISOString(), updated_at: dayjs().toISOString() },
  { id: '3', name: 'West Zone Warehouse', code: 'WZW001', is_active: true, created_at: dayjs().toISOString(), updated_at: dayjs().toISOString() },
];

// Mock Transformers
export const mockTransformers: Transformer[] | any[] = [
  {
    id: 'tf-001',
    name: 'Distribution Transformer DT-001',
    code: 'DT-001',
    systemCode: 'SYS-DT-001',
    discomId: '1',
    discomName: 'UPPCL',
    feederId: '1',
    feederName: 'Feeder 11KV-01',
    warehouseId: undefined,
    capacity: '100',
    serialNumber: 'SN-2020-001234',
    modelNumber: 'TRF-100-OIL',
    manufacturer: 'ABB India Ltd.',
    manufacturingDate: '2020-01-15',
    installationDate: '2020-03-20',
    health: 78,
    warrantyExpiry: '2025-01-15',
    ratedCapacity: '100 KVA',
    primaryVoltage: '11 KV',
    secondaryVoltage: '415 V',
    frequency: '50 Hz',
    coolingType: 'ONAN',
    insulationClass: 'A',
    vectorGroup: 'Dyn11',
    blockchainId: 'BC-TRF-001-HASH',
    location: 'Sector 15, Industrial Area',
    latitude: 28.6139,
    longitude: 77.2090,
    status: 'operational',
    isActive: true,
    createdAt: '2020-03-20T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
  },
  {
    id: 'tf-002',
    name: 'Transformer T-002',
    code: 'T002',
    systemCode: 'TRANS002',
    discomId: '1',
    feederId: '1',
    capacity: '250',
    serialNumber: 'SN-2024-002',
    modelNumber: 'MOD-A250',
    health: 88,
    warrantyExpiry: '2025-06-15',
    ratedCapacity: '250 KVA',
    primaryVoltage: '11 KV',
    secondaryVoltage: '415 V',
    frequency: '50 Hz',
    coolingType: 'ONAN',
    insulationClass: 'B',
    vectorGroup: 'Dyn11',
    blockchainId: 'BC002',
    warehouseId: '1',
    status: 'operational',
    isActive: true,
    createdAt: dayjs().subtract(1, 'month').toISOString(),
    updatedAt: dayjs().toISOString(),
  },
  {
    id: 'tf-003',
    name: 'Transformer T-003',
    code: 'T003',
    systemCode: 'TRANS003',
    discomId: '1',
    feederId: '2',
    capacity: '500',
    serialNumber: 'SN-2024-003',
    modelNumber: 'MOD-A500',
    health: 45,
    warrantyExpiry: '2025-03-20',
    ratedCapacity: '500 KVA',
    primaryVoltage: '33 KV',
    secondaryVoltage: '11 KV',
    frequency: '50 Hz',
    coolingType: 'ONAF',
    insulationClass: 'F',
    vectorGroup: 'YNd11',
    blockchainId: 'BC003',
    warehouseId: "",
    status: 'maintenance',
    isActive: true,
    createdAt: dayjs().subtract(2, 'month').toISOString(),
    updatedAt: dayjs().toISOString(),
  },
];

// Mock Detail Data
const mockIndents: TransformerIndent[] = [
  {
    id: 'ind-001',
    transformerId: 'tf-001',
    indentNumber: 'IND-2024-001',
    type: 'repair',
    priority: 'high',
    status: 'completed',
    requestedBy: 'user-001',
    requestedByName: 'Rajesh Kumar',
    requestedDate: dayjs().subtract(5, 'day').toISOString(),
    approvedBy: 'user-002',
    approvedByName: 'Amit Singh',
    approvedDate: dayjs().subtract(4, 'day').toISOString(),
    description: 'Oil leakage detected near bushing',
    estimatedCost: 25000,
    actualCost: 22500,
    completedDate: dayjs().toISOString(),
    remarks: 'Replaced gasket and sealed properly',
  },
];

const mockSparePartUsages: SparePartUsage[] = [
  {
    id: 'spu-001',
    transformerId: 'tf-001',
    sparePartId: 'sp-001',
    sparePartName: 'Bushing Gasket',
    sparePartCode: 'BG-110',
    action: 'replaced',
    quantity: 2,
    unitCost: 2500,
    totalCost: 5000,
    reason: 'Oil leakage from bushing',
    replacedDate: dayjs().toISOString(),
    replacedBy: 'user-005',
    replacedByName: 'Suresh Yadav',
    oldPartCondition: 'Worn out',
    newPartSerialNumber: 'BG-110-2024-001',
    warrantyApplicable: false,
    indentId: 'ind-001',
    indentNumber: 'IND-2024-001',
  },
];

const mockFailureReports: FailureReport[] = [
  {
    id: 'fr-001',
    transformerId: 'tf-001',
    failureNumber: 'FR-2023-001',
    failureDate: dayjs().subtract(6, 'month').toISOString(),
    failureType: 'overload',
    severity: 'major',
    cause: 'Excessive load during peak hours',
    description: 'Transformer tripped at 14:30 due to overload',
    downtime: 72,
    impactedConsumers: 450,
    reportedBy: 'user-004',
    reportedByName: 'Vikram Patel',
    rootCauseAnalysis: 'Load exceeded rated capacity by 35%',
    correctiveAction: 'Replaced fuses, balanced load distribution',
    status: 'closed',
    repairCost: 48000,
  },
];

const mockEnergyReadings: EnergyReading[] = Array.from({ length: 30 }, (_, i) => ({
  id: `er-${i}`,
  transformerId: 'tf-001',
  readingDate: dayjs().subtract(29 - i, 'day').format('YYYY-MM-DD'),
  readingTime: '10:00',
  inputVoltageR: 10800,
  inputVoltageY: 10850,
  inputVoltageB: 10900,
  inputCurrentR: 4.5,
  inputCurrentY: 4.6,
  inputCurrentB: 4.4,
  inputPowerFactor: 0.9,
  inputKW: 60 + Math.random() * 20,
  inputKVA: 70,
  inputKWH: 1440,
  outputVoltageR: 410,
  outputVoltageY: 412,
  outputVoltageB: 408,
  outputCurrentR: 110,
  outputCurrentY: 115,
  outputCurrentB: 108,
  outputPowerFactor: 0.88,
  outputKW: 58 + Math.random() * 18,
  outputKVA: 65,
  outputKWH: 1392,
  efficiency: 96 + Math.random() * 2,
  loadPercentage: 60 + Math.random() * 25,
  losses: 2 + Math.random(),
  ambientTemperature: 30,
  oilTemperature: 50,
  windingTemperature: 60,
  recordedBy: 'auto',
  recordedByName: 'Auto Logger',
}));

const mockMaintenanceRecords: MaintenanceRecord[] = [
  {
    id: 'mr-001',
    transformerId: 'tf-001',
    maintenanceNumber: 'MR-2024-001',
    type: 'preventive',
    scheduledDate: dayjs().add(5, 'day').toISOString(),
    performedBy: 'user-005',
    performedByName: 'Suresh Yadav',
    description: 'Quarterly preventive maintenance',
    actionsPerformed: ['Oil level check', 'Bushing inspection'],
    status: 'scheduled',
    healthBefore: 78,
  },
];

const mockScrapAnalysis: ScrapAnalysis = {
  transformerId: 'tf-001',
  currentAge: 4,
  expectedLifespan: 25,
  remainingLife: 21,
  estimatedScrapDate: dayjs().add(21, 'year').toISOString(),
  currentHealth: 78,
  healthDeclineRate: 2.5,
  totalFailures: 4,
  totalRepairCost: 267500,
  currentMarketValue: 450000,
  scrapValue: 85000,
  recommendedAction: 'continue',
  recommendation: 'Transformer is in good operational condition.',
  factors: [
    { factor: 'Age', impact: 'positive', score: 85, description: 'Relatively young at 4 years' },
    { factor: 'Health', impact: 'positive', score: 78, description: 'Good health above 70%' },
  ],
};

const mockAnalytics: TransformerAnalytics = {
  transformerId: 'tf-001',
  totalFailures: 4,
  failuresByType: [{ type: 'Overload', count: 2 }, { type: 'Oil Leakage', count: 2 }],
  failuresByMonth: [{ month: 'Jan', count: 1 }],
  averageDowntime: 68,
  mtbf: 8760,
  mttr: 48,
  totalRepairs: 6,
  repairsByType: [{ type: 'Emergency', count: 2 }],
  totalRepairCost: 267500,
  averageRepairCost: 44583,
  repairCostByMonth: [{ month: 'Jan', cost: 22500 }],
  totalSparePartsUsed: 57,
  sparePartsCost: 21600,
  topSparePartsUsed: [{ partName: 'Bushing Gasket', count: 2, cost: 5000 }],
  averageEfficiency: 96.5,
  averageLoadPercentage: 72,
  peakLoad: 95,
  averageLosses: 2.8,
  energyTrend: [],
  healthTrend: [{ date: dayjs().format('YYYY-MM'), health: 78 }],
  healthDeclineRate: 2.5,
  totalOperatingCost: 350000,
  costPerKWH: 0.15,
};

const mockInsights: TransformerInsight[] = [
  {
    id: 'ins-001',
    type: 'warning',
    category: 'health',
    title: 'Health Declining',
    description: 'Health score has dropped from 82% to 78%',
    value: '-4%',
    trend: 'down',
    actionRequired: true,
    recommendedAction: 'Schedule detailed inspection',
    priority: 1,
  },
];

/**
 * Mock Transformer Service
 */
export const mockTransformerService = {
  async getTransformers(page = 1, limit = 10): Promise<ApiResponse<PaginationatedData<Transformer>>> {
    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      data: {
        data: mockTransformers.slice(start, end),
        pagination: {
          total_pages: mockTransformers.length,
          page,
          items_per_page:limit,
        }
      },
      code: 200,
      success: true,
      message: 'Transformers fetched successfully',
    };
  },

  async getTransformerById(id: string): Promise<ApiResponse<Transformer>> {
    const transformer = mockTransformers.find(t => t.id === id);

    if (!transformer) {
      return {
        data: null as any,
        success: false,
        code: 404,
        message: 'Transformer not found',
      };
    }

    return {
      data: transformer,
      success: true,
      code: 200,
      message: 'Transformer fetched successfully',
    };
  },

  async getTransformerDetails(id: string): Promise<ApiResponse<TransformerDetailsResponse>> {
    const transformer = mockTransformers.find(t => t.id === id);

    if (!transformer) {
      return {
        data: null as any,
        code: 404,
        success: false,
        message: 'Transformer not found',
      };
    }

    return {
      data: {
        transformer,
        indents: mockIndents,
        sparePartUsages: mockSparePartUsages,
        failureReports: mockFailureReports,
        energyReadings: mockEnergyReadings,
        maintenanceRecords: mockMaintenanceRecords,
        scrapAnalysis: mockScrapAnalysis,
        analytics: mockAnalytics,
        insights: mockInsights,
      },
      success: true,
      code: 200,
      message: 'Transformer details fetched successfully',
    };
  },

  async createTransformer(data: TransformerFormData): Promise<ApiResponse<Transformer>> {
    const newTransformer: Transformer = {
      id: `tf-${Date.now()}`,
      ...data,
      health: data.health || 100,
      status: 'operational',
      isActive: true,
      createdAt: dayjs().toISOString(),
      updatedAt: dayjs().toISOString(),
    };

    mockTransformers.push(newTransformer);

    return {
      data: newTransformer,
      success: true,
      code: 200,
      message: 'Transformer created successfully',
    };
  },

  async updateTransformer(id: string, data: Partial<TransformerFormData>): Promise<ApiResponse<Transformer>> {
    const index = mockTransformers.findIndex(t => t.id === id);

    if (index === -1) {
      return {
        data: null as any,
        success: false,
        code: 404,
        message: 'Transformer not found',
      };
    }

    mockTransformers[index] = {
      ...mockTransformers[index],
      ...data,
      updatedAt: dayjs().toISOString(),
    };

    return {
      data: mockTransformers[index],
      success: true,
      code: 200,
      message: 'Transformer updated successfully',
    };
  },

  async deleteTransformer(id: string): Promise<ApiResponse<null>> {
    const index = mockTransformers.findIndex(t => t.id === id);

    if (index === -1) {
      return {
        data: null,
        success: false,
        code: 404,
        message: 'Transformer not found',
      };
    }

    mockTransformers.splice(index, 1);

    return {
      data: null,
      success: true,
      code: 200,
      message: 'Transformer deleted successfully',
    };
  },
};