// types/spare-parts.types.ts

export type SparePartCategory = 
  | 'electrical'
  | 'mechanical'
  | 'insulation'
  | 'cooling'
  | 'protection'
  | 'metering'
  | 'structural'
  | 'consumable'
  | 'other';

export type SparePartUnit = 
  | 'pieces'
  | 'sets'
  | 'meters'
  | 'liters'
  | 'kilograms'
  | 'rolls'
  | 'pairs'
  | 'boxes'
  | 'units';

export interface SparePart {
  id: string;
  part_name: string;
  part_code: string;
  category: SparePartCategory;
  unit: SparePartUnit;
  unit_price?: number;
  min_stock_level: number;
  current_stock?: number;
  description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  warehouse_id?: string;
  warehouse_name?: string;
  last_restocked_at?: string;
  supplier_name?: string;
  supplier_contact?: string;
}

export interface SparePartFormData {
  part_name: string;
  part_code: string;
  category: SparePartCategory;
  unit: SparePartUnit;
  unit_price?: number;
  min_stock_level: number;
  description?: string;
  is_active: boolean;
  supplier_name?: string;
  supplier_contact?: string;
}

export interface SparePartStats {
  total_parts: number;
  active_parts: number;
  low_stock_parts: number;
  out_of_stock_parts: number;
  total_value: number;
  categories_count: Record<SparePartCategory, number>;
}

export interface StockMovement {
  id: number;
  date: string;
  type: 'in' | 'out';
  quantity: number;
  balance: number;
  reference: string;
  by: string;
}

export type StockFilter = 'all' | 'in_stock' | 'low_stock' | 'out_of_stock';

export const SPARE_PART_CATEGORIES: { value: SparePartCategory; label: string }[] = [
  { value: 'electrical', label: 'Electrical' },
  { value: 'mechanical', label: 'Mechanical' },
  { value: 'insulation', label: 'Insulation' },
  { value: 'cooling', label: 'Cooling' },
  { value: 'protection', label: 'Protection' },
  { value: 'metering', label: 'Metering' },
  { value: 'structural', label: 'Structural' },
  { value: 'consumable', label: 'Consumable' },
  { value: 'other', label: 'Other' },
];

export const SPARE_PART_UNITS: { value: SparePartUnit; label: string }[] = [
  { value: 'pieces', label: 'Pieces' },
  { value: 'sets', label: 'Sets' },
  { value: 'meters', label: 'Meters' },
  { value: 'liters', label: 'Liters' },
  { value: 'kilograms', label: 'Kilograms' },
  { value: 'rolls', label: 'Rolls' },
  { value: 'pairs', label: 'Pairs' },
  { value: 'boxes', label: 'Boxes' },
  { value: 'units', label: 'Units' },
];