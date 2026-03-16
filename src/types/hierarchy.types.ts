import dayjs from 'dayjs';

export interface Discom {
  id: string;
  name: string;
  code: string | null;
  systemCode: string;
  address: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Zone {
  id: string;
  name: string | null;
  code: string | null;
  systemCode: string;
  discomId: string;
  discom?: Discom;
  createdAt: Date;
  updatedAt: Date;
}

export interface Circle {
  id: string;
  name: string | null;
  code: string | null;
  systemCode: string;
  discomId: string;
  zoneId: string;
  discom?: Discom;
  zone?: Zone;
  createdAt: Date;
  updatedAt: Date;
}

export interface Division {
  id: string;
  name: string | null;
  code: string | null;
  systemCode: string;
  discomId: string;
  circleId: string;
  discom?: Discom;
  circle?: Circle;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubDivision {
  id: string;
  name: string | null;
  code: string | null;
  systemCode: string;
  discomId: string;
  divisionId: string;
  discom?: Discom;
  division?: Division;
  createdAt: Date;
  updatedAt: Date;
}

export interface Feeder {
  id: string;
  name: string | null;
  code: string | null;
  voltageLevel: string | null;
  systemCode: string;
  discomId: string;
  subDivisionId: string;
  discom?: Discom;
  subDivision?: SubDivision;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transformer {
  id: string;
  name: string | null;
  code: string | null;
  systemCode: string;
  discomId: string;
  feederId: string;
  capacity: string | null;
  serialNumber: string | null;
  modelNumber: string | null;
  health: number | null;
  warrantyExpiry: Date | null;
  ratedCapacity: string | null;
  primaryVoltage: string | null;
  secondaryVoltage: string | null;
  frequency: string | null;
  coolingType: string | null;
  insulationClass: string | null;
  vectorGroup: string | null;
  blockchainId: string | null;
  warehouseId?: string | null;
  discom?: Discom;
  feeder?: Feeder;
  createdAt: Date;
  updatedAt: Date;
}

export type HierarchyTabType = 'discom' | 'zone' | 'circle' | 'division' | 'subdivision' | 'feeder' | 'transformer';

// Form Data Types (from schemas)
export interface DiscomFormData {
  name: string;
  code?: string | null;
  systemCode: string;
  address?: string | null;
  isActive: boolean;
}

export interface ZoneFormData {
  name: string;
  code?: string | null;
  systemCode: string;
  discomId: string;
}

export interface CircleFormData {
  name: string;
  code?: string | null;
  systemCode: string;
  discomId: string;
  zoneId: string;
}

export interface DivisionFormData {
  name: string;
  code?: string | null;
  systemCode: string;
  discomId: string;
  circleId: string;
}

export interface SubDivisionFormData {
  name: string;
  code?: string | null;
  systemCode: string;
  discomId: string;
  divisionId: string;
}

export interface FeederFormData {
  name: string;
  code?: string | null;
  voltageLevel?: string | null;
  systemCode: string;
  discomId: string;
  subDivisionId: string;
}

export interface TransformerFormData {
  name: string;
  code?: string | null;
  systemCode: string;
  discomId: string;
  feederId: string;
  capacity?: string | null;
  serialNumber?: string | null;
  modelNumber?: string | null;
  health?: number | null;
  warrantyExpiry?: string | null;
  ratedCapacity?: string | null;
  primaryVoltage?: string | null;
  secondaryVoltage?: string | null;
  frequency?: string | null;
  coolingType?: string | null;
  insulationClass?: string | null;
  vectorGroup?: string | null;
  blockchainId?: string | null;
  warehouseId?: string | null;
}

// Helper: Format date using dayjs
export const formatHierarchyDate = (date: Date | string): string => {
  return dayjs(date).format('MMM DD, YYYY');
};

// Helper: Format datetime using dayjs
export const formatHierarchyDateTime = (date: Date | string): string => {
  return dayjs(date).format('MMM DD, YYYY HH:mm');
};