import dayjs from 'dayjs';
import {
  Discom,
  Zone,
  Circle,
  Division,
  SubDivision,
  Feeder,
  Transformer,
  DiscomFormData,
  ZoneFormData,
  CircleFormData,
  DivisionFormData,
  SubDivisionFormData,
  FeederFormData,
  TransformerFormData,
} from '@/types/hierarchy.types';

// ============================================
// MOCK DATA
// ============================================
export const mockDiscoms: Discom[] = [
  {
    id: '1',
    name: 'UPPCL',
    code: 'UPPCL',
    systemCode: 'DISC001',
    address: 'Lucknow, Uttar Pradesh',
    isActive: true,
    createdAt: dayjs('2024-01-01').toDate(),
    updatedAt: dayjs('2024-01-01').toDate(),
  },
  {
    id: '2',
    name: 'DVVNL',
    code: 'DVVNL',
    systemCode: 'DISC002',
    address: 'Agra, Uttar Pradesh',
    isActive: true,
    createdAt: dayjs('2024-01-15').toDate(),
    updatedAt: dayjs('2024-01-15').toDate(),
  },
  {
    id: '3',
    name: 'PVVNL',
    code: 'PVVNL',
    systemCode: 'DISC003',
    address: 'Meerut, Uttar Pradesh',
    isActive: false,
    createdAt: dayjs('2024-02-01').toDate(),
    updatedAt: dayjs('2024-02-01').toDate(),
  },
];

export const mockZones: Zone[] = [
  {
    id: '1',
    name: 'Zone East',
    code: 'ZE',
    systemCode: 'ZONE001',
    discomId: '1',
    createdAt: dayjs('2024-01-05').toDate(),
    updatedAt: dayjs('2024-01-05').toDate(),
  },
  {
    id: '2',
    name: 'Zone West',
    code: 'ZW',
    systemCode: 'ZONE002',
    discomId: '1',
    createdAt: dayjs('2024-01-10').toDate(),
    updatedAt: dayjs('2024-01-10').toDate(),
  },
  {
    id: '3',
    name: 'Zone North',
    code: 'ZN',
    systemCode: 'ZONE003',
    discomId: '2',
    createdAt: dayjs('2024-01-20').toDate(),
    updatedAt: dayjs('2024-01-20').toDate(),
  },
];

export const mockCircles: Circle[] = [
  {
    id: '1',
    name: 'Circle Alpha',
    code: 'CA',
    systemCode: 'CIRC001',
    discomId: '1',
    zoneId: '1',
    createdAt: dayjs('2024-01-06').toDate(),
    updatedAt: dayjs('2024-01-06').toDate(),
  },
  {
    id: '2',
    name: 'Circle Beta',
    code: 'CB',
    systemCode: 'CIRC002',
    discomId: '1',
    zoneId: '1',
    createdAt: dayjs('2024-01-08').toDate(),
    updatedAt: dayjs('2024-01-08').toDate(),
  },
  {
    id: '3',
    name: 'Circle Gamma',
    code: 'CG',
    systemCode: 'CIRC003',
    discomId: '2',
    zoneId: '3',
    createdAt: dayjs('2024-01-25').toDate(),
    updatedAt: dayjs('2024-01-25').toDate(),
  },
];

export const mockDivisions: Division[] = [
  {
    id: '1',
    name: 'Division 1',
    code: 'D1',
    systemCode: 'DIV001',
    discomId: '1',
    circleId: '1',
    createdAt: dayjs('2024-01-07').toDate(),
    updatedAt: dayjs('2024-01-07').toDate(),
  },
  {
    id: '2',
    name: 'Division 2',
    code: 'D2',
    systemCode: 'DIV002',
    discomId: '1',
    circleId: '2',
    createdAt: dayjs('2024-01-09').toDate(),
    updatedAt: dayjs('2024-01-09').toDate(),
  },
  {
    id: '3',
    name: 'Division 3',
    code: 'D3',
    systemCode: 'DIV003',
    discomId: '2',
    circleId: '3',
    createdAt: dayjs('2024-01-26').toDate(),
    updatedAt: dayjs('2024-01-26').toDate(),
  },
];

export const mockSubDivisions: SubDivision[] = [
  {
    id: '1',
    name: 'Sub Division A',
    code: 'SDA',
    systemCode: 'SDIV001',
    discomId: '1',
    divisionId: '1',
    createdAt: dayjs('2024-01-08').toDate(),
    updatedAt: dayjs('2024-01-08').toDate(),
  },
  {
    id: '2',
    name: 'Sub Division B',
    code: 'SDB',
    systemCode: 'SDIV002',
    discomId: '1',
    divisionId: '1',
    createdAt: dayjs('2024-01-09').toDate(),
    updatedAt: dayjs('2024-01-09').toDate(),
  },
  {
    id: '3',
    name: 'Sub Division C',
    code: 'SDC',
    systemCode: 'SDIV003',
    discomId: '2',
    divisionId: '3',
    createdAt: dayjs('2024-01-27').toDate(),
    updatedAt: dayjs('2024-01-27').toDate(),
  },
];

export const mockFeeders: Feeder[] = [
  {
    id: '1',
    name: 'Feeder 11KV-01',
    code: 'F11KV01',
    voltageLevel: '11KV',
    systemCode: 'FEED001',
    discomId: '1',
    subDivisionId: '1',
    createdAt: dayjs('2024-01-09').toDate(),
    updatedAt: dayjs('2024-01-09').toDate(),
  },
  {
    id: '2',
    name: 'Feeder 33KV-01',
    code: 'F33KV01',
    voltageLevel: '33KV',
    systemCode: 'FEED002',
    discomId: '1',
    subDivisionId: '2',
    createdAt: dayjs('2024-01-10').toDate(),
    updatedAt: dayjs('2024-01-10').toDate(),
  },
  {
    id: '3',
    name: 'Feeder 11KV-02',
    code: 'F11KV02',
    voltageLevel: '11KV',
    systemCode: 'FEED003',
    discomId: '2',
    subDivisionId: '3',
    createdAt: dayjs('2024-01-28').toDate(),
    updatedAt: dayjs('2024-01-28').toDate(),
  },
];

export const mockTransformers: Transformer[] = [
  {
    id: '1',
    name: 'Transformer T-001',
    code: 'T001',
    systemCode: 'TRANS001',
    discomId: '1',
    feederId: '1',
    capacity: '100KVA',
    serialNumber: 'SN-2024-001',
    modelNumber: 'MOD-A100',
    health: 95,
    warrantyExpiry: dayjs('2026-01-01').toDate(),
    ratedCapacity: '100KVA',
    primaryVoltage: '11KV',
    secondaryVoltage: '415V',
    frequency: '50Hz',
    coolingType: 'ONAN',
    insulationClass: 'A',
    vectorGroup: 'Dyn11',
    blockchainId: 'BC001',
    warehouseId: '1',
    createdAt: dayjs('2024-01-10').toDate(),
    updatedAt: dayjs('2024-01-10').toDate(),
  },
  {
    id: '2',
    name: 'Transformer T-002',
    code: 'T002',
    systemCode: 'TRANS002',
    discomId: '1',
    feederId: '1',
    capacity: '250KVA',
    serialNumber: 'SN-2024-002',
    modelNumber: 'MOD-A250',
    health: 88,
    warrantyExpiry: dayjs('2025-06-15').toDate(),
    ratedCapacity: '250KVA',
    primaryVoltage: '11KV',
    secondaryVoltage: '415V',
    frequency: '50Hz',
    coolingType: 'ONAN',
    insulationClass: 'B',
    vectorGroup: 'Dyn11',
    blockchainId: 'BC002',
    warehouseId: '1',
    createdAt: dayjs('2024-01-12').toDate(),
    updatedAt: dayjs('2024-01-12').toDate(),
  },
  {
    id: '3',
    name: 'Transformer T-003',
    code: 'T003',
    systemCode: 'TRANS003',
    discomId: '1',
    feederId: '2',
    capacity: '500KVA',
    serialNumber: 'SN-2024-003',
    modelNumber: 'MOD-A500',
    health: 72,
    warrantyExpiry: dayjs('2025-03-20').toDate(),
    ratedCapacity: '500KVA',
    primaryVoltage: '33KV',
    secondaryVoltage: '11KV',
    frequency: '50Hz',
    coolingType: 'ONAF',
    insulationClass: 'F',
    vectorGroup: 'YNd11',
    blockchainId: 'BC003',
    warehouseId: '2',
    createdAt: dayjs('2024-01-15').toDate(),
    updatedAt: dayjs('2024-01-15').toDate(),
  },
  {
    id: '4',
    name: 'Transformer T-004',
    code: 'T004',
    systemCode: 'TRANS004',
    discomId: '2',
    feederId: '3',
    capacity: '100KVA',
    serialNumber: 'SN-2024-004',
    modelNumber: 'MOD-B100',
    health: 100,
    warrantyExpiry: dayjs('2027-01-01').toDate(),
    ratedCapacity: '100KVA',
    primaryVoltage: '11KV',
    secondaryVoltage: '415V',
    frequency: '50Hz',
    coolingType: 'ONAN',
    insulationClass: 'A',
    vectorGroup: 'Dyn11',
    blockchainId: 'BC004',
    warehouseId: null,
    createdAt: dayjs('2024-02-01').toDate(),
    updatedAt: dayjs('2024-02-01').toDate(),
  },
  {
    id: '5',
    name: 'Transformer T-005',
    code: 'T005',
    systemCode: 'TRANS005',
    discomId: '1',
    feederId: '1',
    capacity: '63KVA',
    serialNumber: 'SN-2024-005',
    modelNumber: 'MOD-A63',
    health: 45,
    warrantyExpiry: dayjs('2024-06-01').toDate(),
    ratedCapacity: '63KVA',
    primaryVoltage: '11KV',
    secondaryVoltage: '415V',
    frequency: '50Hz',
    coolingType: 'ONAN',
    insulationClass: 'A',
    vectorGroup: 'Dyn11',
    blockchainId: 'BC005',
    warehouseId: '1',
    createdAt: dayjs('2024-02-05').toDate(),
    updatedAt: dayjs('2024-02-05').toDate(),
  },
  {
    id: '6',
    name: 'Transformer T-006',
    code: 'T006',
    systemCode: 'TRANS006',
    discomId: '1',
    feederId: '2',
    capacity: '1000KVA',
    serialNumber: 'SN-2024-006',
    modelNumber: 'MOD-A1000',
    health: 30,
    warrantyExpiry: dayjs('2023-12-01').toDate(),
    ratedCapacity: '1000KVA',
    primaryVoltage: '33KV',
    secondaryVoltage: '11KV',
    frequency: '50Hz',
    coolingType: 'ONAF',
    insulationClass: 'F',
    vectorGroup: 'YNd11',
    blockchainId: 'BC006',
    warehouseId: null,
    createdAt: dayjs('2024-02-10').toDate(),
    updatedAt: dayjs('2024-02-10').toDate(),
  },
];

// Constants
export const voltageLevels = ['11KV', '33KV', '66KV', '132KV', '220KV'];
export const coolingTypes = ['ONAN', 'ONAF', 'OFAF', 'OFWF'];
export const insulationClasses = ['A', 'B', 'F', 'H'];
export const vectorGroups = ['Dyn11', 'Dyn1', 'YNd11', 'YNd1', 'Dd0', 'Yy0'];

// Mock Warehouses
export interface MockWarehouse {
  id: string;
  name: string;
  code: string;
}

export const mockWarehouses: MockWarehouse[] = [
  { id: '1', name: 'Central Warehouse', code: 'CW001' },
  { id: '2', name: 'East Zone Warehouse', code: 'EZW001' },
  { id: '3', name: 'West Zone Warehouse', code: 'WZW001' },
  { id: '4', name: 'North District Warehouse', code: 'NDW001' },
];

// ============================================
// MOCK SERVICE
// ============================================
const delay = (ms: number = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockHierarchyService = {
  // ============================================
  // DISCOMS
  // ============================================
  async getDiscoms(): Promise<Discom[]> {
    await delay();
    return [...mockDiscoms];
  },

  async getDiscomById(id: string): Promise<Discom | null> {
    await delay();
    return mockDiscoms.find((d) => d.id === id) || null;
  },

  async createDiscom(data: DiscomFormData): Promise<Discom> {
    await delay(500);
    const newDiscom: Discom = {
      id: `d-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      systemCode: data.systemCode,
      address: data.address || null,
      isActive: data.isActive ?? true,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    mockDiscoms.push(newDiscom);
    return newDiscom;
  },

  async updateDiscom(id: string, data: DiscomFormData): Promise<Discom> {
    await delay(500);
    const index = mockDiscoms.findIndex((d) => d.id === id);
    if (index === -1) throw new Error('Discom not found');
    
    mockDiscoms[index] = {
      ...mockDiscoms[index],
      ...data,
      code: data.code || null,
      address: data.address || null,
      updatedAt: dayjs().toDate(),
    };
    return mockDiscoms[index];
  },

  async deleteDiscom(id: string): Promise<void> {
    await delay(500);
    const index = mockDiscoms.findIndex((d) => d.id === id);
    if (index !== -1) {
      mockDiscoms.splice(index, 1);
    }
  },

  // ============================================
  // ZONES
  // ============================================
  async getZones(): Promise<Zone[]> {
    await delay();
    return [...mockZones];
  },

  async createZone(data: ZoneFormData): Promise<Zone> {
    await delay(500);
    const newZone: Zone = {
      id: `z-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      systemCode: data.systemCode,
      discomId: data.discomId,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    mockZones.push(newZone);
    return newZone;
  },

  async updateZone(id: string, data: ZoneFormData): Promise<Zone> {
    await delay(500);
    const index = mockZones.findIndex((z) => z.id === id);
    if (index === -1) throw new Error('Zone not found');
    
    mockZones[index] = {
      ...mockZones[index],
      ...data,
      code: data.code || null,
      updatedAt: dayjs().toDate(),
    };
    return mockZones[index];
  },

  async deleteZone(id: string): Promise<void> {
    await delay(500);
    const index = mockZones.findIndex((z) => z.id === id);
    if (index !== -1) {
      mockZones.splice(index, 1);
    }
  },

  // ============================================
  // CIRCLES
  // ============================================
  async getCircles(): Promise<Circle[]> {
    await delay();
    return [...mockCircles];
  },

  async createCircle(data: CircleFormData): Promise<Circle> {
    await delay(500);
    const newCircle: Circle = {
      id: `c-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      systemCode: data.systemCode,
      discomId: data.discomId,
      zoneId: data.zoneId,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    mockCircles.push(newCircle);
    return newCircle;
  },

  async updateCircle(id: string, data: CircleFormData): Promise<Circle> {
    await delay(500);
    const index = mockCircles.findIndex((c) => c.id === id);
    if (index === -1) throw new Error('Circle not found');
    
    mockCircles[index] = {
      ...mockCircles[index],
      ...data,
      code: data.code || null,
      updatedAt: dayjs().toDate(),
    };
    return mockCircles[index];
  },

  async deleteCircle(id: string): Promise<void> {
    await delay(500);
    const index = mockCircles.findIndex((c) => c.id === id);
    if (index !== -1) {
      mockCircles.splice(index, 1);
    }
  },

  // ============================================
  // DIVISIONS
  // ============================================
  async getDivisions(): Promise<Division[]> {
    await delay();
    return [...mockDivisions];
  },

  async createDivision(data: DivisionFormData): Promise<Division> {
    await delay(500);
    const newDivision: Division = {
      id: `div-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      systemCode: data.systemCode,
      discomId: data.discomId,
      circleId: data.circleId,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    mockDivisions.push(newDivision);
    return newDivision;
  },

  async updateDivision(id: string, data: DivisionFormData): Promise<Division> {
    await delay(500);
    const index = mockDivisions.findIndex((d) => d.id === id);
    if (index === -1) throw new Error('Division not found');
    
    mockDivisions[index] = {
      ...mockDivisions[index],
      ...data,
      code: data.code || null,
      updatedAt: dayjs().toDate(),
    };
    return mockDivisions[index];
  },

  async deleteDivision(id: string): Promise<void> {
    await delay(500);
    const index = mockDivisions.findIndex((d) => d.id === id);
    if (index !== -1) {
      mockDivisions.splice(index, 1);
    }
  },

  // ============================================
  // SUB-DIVISIONS
  // ============================================
  async getSubDivisions(): Promise<SubDivision[]> {
    await delay();
    return [...mockSubDivisions];
  },

  async createSubDivision(data: SubDivisionFormData): Promise<SubDivision> {
    await delay(500);
    const newSubDivision: SubDivision = {
      id: `sd-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      systemCode: data.systemCode,
      discomId: data.discomId,
      divisionId: data.divisionId,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    mockSubDivisions.push(newSubDivision);
    return newSubDivision;
  },

  async updateSubDivision(id: string, data: SubDivisionFormData): Promise<SubDivision> {
    await delay(500);
    const index = mockSubDivisions.findIndex((sd) => sd.id === id);
    if (index === -1) throw new Error('SubDivision not found');
    
    mockSubDivisions[index] = {
      ...mockSubDivisions[index],
      ...data,
      code: data.code || null,
      updatedAt: dayjs().toDate(),
    };
    return mockSubDivisions[index];
  },

  async deleteSubDivision(id: string): Promise<void> {
    await delay(500);
    const index = mockSubDivisions.findIndex((sd) => sd.id === id);
    if (index !== -1) {
      mockSubDivisions.splice(index, 1);
    }
  },

  // ============================================
  // FEEDERS
  // ============================================
  async getFeeders(): Promise<Feeder[]> {
    await delay();
    return [...mockFeeders];
  },

  async createFeeder(data: FeederFormData): Promise<Feeder> {
    await delay(500);
    const newFeeder: Feeder = {
      id: `f-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      voltageLevel: data.voltageLevel || null,
      systemCode: data.systemCode,
      discomId: data.discomId,
      subDivisionId: data.subDivisionId,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    mockFeeders.push(newFeeder);
    return newFeeder;
  },

  async updateFeeder(id: string, data: FeederFormData): Promise<Feeder> {
    await delay(500);
    const index = mockFeeders.findIndex((f) => f.id === id);
    if (index === -1) throw new Error('Feeder not found');
    
    mockFeeders[index] = {
      ...mockFeeders[index],
      ...data,
      code: data.code || null,
      voltageLevel: data.voltageLevel || null,
      updatedAt: dayjs().toDate(),
    };
    return mockFeeders[index];
  },

  async deleteFeeder(id: string): Promise<void> {
    await delay(500);
    const index = mockFeeders.findIndex((f) => f.id === id);
    if (index !== -1) {
      mockFeeders.splice(index, 1);
    }
  },

  // ============================================
  // TRANSFORMERS
  // ============================================
  async getTransformers(): Promise<Transformer[]> {
    await delay();
    return [...mockTransformers];
  },

  async getTransformerById(id: string): Promise<Transformer | null> {
    await delay();
    return mockTransformers.find((t) => t.id === id) || null;
  },

  async createTransformer(data: TransformerFormData): Promise<Transformer> {
    await delay(500);
    const newTransformer: Transformer = {
      id: `t-${dayjs().valueOf()}`,
      name: data.name,
      code: data.code || null,
      systemCode: data.systemCode,
      discomId: data.discomId,
      feederId: data.feederId,
      capacity: data.capacity || null,
      serialNumber: data.serialNumber || null,
      modelNumber: data.modelNumber || null,
      health: data.health || null,
      warrantyExpiry: data.warrantyExpiry ? dayjs(data.warrantyExpiry).toDate() : null,
      ratedCapacity: data.ratedCapacity || null,
      primaryVoltage: data.primaryVoltage || null,
      secondaryVoltage: data.secondaryVoltage || null,
      frequency: data.frequency || null,
      coolingType: data.coolingType || null,
      insulationClass: data.insulationClass || null,
      vectorGroup: data.vectorGroup || null,
      blockchainId: data.blockchainId || null,
      warehouseId: data.warehouseId || null,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    };
    mockTransformers.push(newTransformer);
    return newTransformer;
  },

  async updateTransformer(id: string, data: TransformerFormData): Promise<Transformer> {
    await delay(500);
    const index = mockTransformers.findIndex((t) => t.id === id);
    if (index === -1) throw new Error('Transformer not found');
    
    mockTransformers[index] = {
      ...mockTransformers[index],
      ...data,
      code: data.code || null,
      warrantyExpiry: data.warrantyExpiry ? dayjs(data.warrantyExpiry).toDate() : null,
      updatedAt: dayjs().toDate(),
    };
    return mockTransformers[index];
  },

  async deleteTransformer(id: string): Promise<void> {
    await delay(500);
    const index = mockTransformers.findIndex((t) => t.id === id);
    if (index !== -1) {
      mockTransformers.splice(index, 1);
    }
  },
};