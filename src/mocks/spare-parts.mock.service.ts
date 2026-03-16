// mocks/spare-parts.mock.service.ts

import { SparePart, SparePartFormData, SparePartStats, SparePartCategory, StockMovement } from '@/types/spare-parts.types';
import { ApiResponse } from '@/api';

export const mockSpareParts: SparePart[] = [
  {
    id: 'sp-001',
    part_name: 'Copper Winding Wire (10mm)',
    part_code: 'SP-CWW-10',
    category: 'electrical',
    unit: 'meters',
    unit_price: 250.00,
    min_stock_level: 100,
    current_stock: 450,
    description: 'High-quality copper winding wire for transformer coils, 10mm diameter',
    is_active: true,
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-20T14:30:00Z',
    warehouse_name: 'Central Warehouse',
    supplier_name: 'Hindustan Copper Ltd',
    supplier_contact: '+91 9876543210',
  },
  {
    id: 'sp-002',
    part_name: 'Transformer Oil (Grade A)',
    part_code: 'SP-TOL-A',
    category: 'cooling',
    unit: 'liters',
    unit_price: 120.00,
    min_stock_level: 500,
    current_stock: 1200,
    description: 'Premium grade transformer oil for cooling and insulation',
    is_active: true,
    created_at: '2024-01-10T09:00:00Z',
    updated_at: '2024-01-25T11:00:00Z',
    warehouse_name: 'Central Warehouse',
    supplier_name: 'Indian Oil Corporation',
    supplier_contact: '+91 9876543211',
  },
  {
    id: 'sp-003',
    part_name: 'Silicon Steel Lamination Sheets',
    part_code: 'SP-SSL-01',
    category: 'electrical',
    unit: 'pieces',
    unit_price: 85.00,
    min_stock_level: 200,
    current_stock: 150,
    description: 'Cold-rolled grain-oriented silicon steel sheets for transformer core',
    is_active: true,
    created_at: '2024-01-05T08:00:00Z',
    updated_at: '2024-01-22T16:00:00Z',
    warehouse_name: 'North Zone Store',
    supplier_name: 'Tata Steel',
    supplier_contact: '+91 9876543212',
  },
  {
    id: 'sp-004',
    part_name: 'Porcelain Bushing (11kV)',
    part_code: 'SP-PB-11KV',
    category: 'insulation',
    unit: 'pieces',
    unit_price: 4500.00,
    min_stock_level: 20,
    current_stock: 35,
    description: 'High-voltage porcelain bushing for 11kV transformer connections',
    is_active: true,
    created_at: '2024-01-08T10:30:00Z',
    updated_at: '2024-01-18T09:00:00Z',
    warehouse_name: 'Central Warehouse',
    supplier_name: 'Crompton Greaves',
    supplier_contact: '+91 9876543213',
  },
  {
    id: 'sp-005',
    part_name: 'Buchholz Relay',
    part_code: 'SP-BR-01',
    category: 'protection',
    unit: 'pieces',
    unit_price: 8500.00,
    min_stock_level: 10,
    current_stock: 12,
    description: 'Gas-operated relay for transformer protection',
    is_active: true,
    created_at: '2024-01-12T11:00:00Z',
    updated_at: '2024-01-26T10:00:00Z',
    warehouse_name: 'South Zone Store',
    supplier_name: 'ABB India',
    supplier_contact: '+91 9876543214',
  },
  {
    id: 'sp-006',
    part_name: 'Gasket Set (Large Transformer)',
    part_code: 'SP-GS-LT',
    category: 'mechanical',
    unit: 'sets',
    unit_price: 1200.00,
    min_stock_level: 30,
    current_stock: 45,
    description: 'Complete gasket set for large power transformers',
    is_active: true,
    created_at: '2024-01-14T09:30:00Z',
    updated_at: '2024-01-24T13:00:00Z',
    warehouse_name: 'Central Warehouse',
    supplier_name: 'Seal Industries',
    supplier_contact: '+91 9876543215',
  },
  {
    id: 'sp-007',
    part_name: 'Temperature Indicator',
    part_code: 'SP-TI-01',
    category: 'metering',
    unit: 'pieces',
    unit_price: 3200.00,
    min_stock_level: 15,
    current_stock: 8,
    description: 'Oil temperature indicator with alarm contacts',
    is_active: true,
    created_at: '2024-01-16T14:00:00Z',
    updated_at: '2024-01-27T15:00:00Z',
    warehouse_name: 'North Zone Store',
    supplier_name: 'Siemens India',
    supplier_contact: '+91 9876543216',
  },
  {
    id: 'sp-008',
    part_name: 'Radiator Fins Assembly',
    part_code: 'SP-RFA-01',
    category: 'cooling',
    unit: 'sets',
    unit_price: 15000.00,
    min_stock_level: 5,
    current_stock: 7,
    description: 'Pressed steel radiator assembly for ONAN/ONAF cooling',
    is_active: true,
    created_at: '2024-01-18T10:00:00Z',
    updated_at: '2024-01-28T11:00:00Z',
    warehouse_name: 'Central Warehouse',
    supplier_name: 'Bharat Heavy Electricals',
    supplier_contact: '+91 9876543217',
  },
  {
    id: 'sp-009',
    part_name: 'Silica Gel (Blue)',
    part_code: 'SP-SG-B',
    category: 'consumable',
    unit: 'kilograms',
    unit_price: 180.00,
    min_stock_level: 50,
    current_stock: 0,
    description: 'Moisture absorbing silica gel for breather units',
    is_active: true,
    created_at: '2024-01-20T08:00:00Z',
    updated_at: '2024-01-29T09:00:00Z',
    warehouse_name: 'South Zone Store',
    supplier_name: 'Chemical Solutions',
    supplier_contact: '+91 9876543218',
  },
  {
    id: 'sp-010',
    part_name: 'Tap Changer (OLTC)',
    part_code: 'SP-TC-OLTC',
    category: 'electrical',
    unit: 'pieces',
    unit_price: 125000.00,
    min_stock_level: 3,
    current_stock: 4,
    description: 'On-load tap changer for voltage regulation',
    is_active: true,
    created_at: '2024-01-22T12:00:00Z',
    updated_at: '2024-01-30T14:00:00Z',
    warehouse_name: 'Central Warehouse',
    supplier_name: 'MR Reinhausen',
    supplier_contact: '+91 9876543219',
  },
];

export const mockStockHistory: StockMovement[] = [
  { id: 1, date: '2024-01-30', type: 'in', quantity: 50, balance: 450, reference: 'PO-2024-001', by: 'Admin User' },
  { id: 2, date: '2024-01-28', type: 'out', quantity: 20, balance: 400, reference: 'WO-2024-015', by: 'Field Engineer' },
  { id: 3, date: '2024-01-25', type: 'out', quantity: 30, balance: 420, reference: 'WO-2024-012', by: 'Field Engineer' },
  { id: 4, date: '2024-01-20', type: 'in', quantity: 100, balance: 450, reference: 'PO-2024-002', by: 'Admin User' },
  { id: 5, date: '2024-01-15', type: 'out', quantity: 50, balance: 350, reference: 'WO-2024-008', by: 'Technician' },
];

export const calculateSparePartStats = (parts: SparePart[]): SparePartStats => {
  const activeParts = parts.filter(p => p.is_active);
  const lowStockParts = parts.filter(p => (p.current_stock || 0) > 0 && (p.current_stock || 0) <= p.min_stock_level);
  const outOfStockParts = parts.filter(p => (p.current_stock || 0) === 0);
  
  const totalValue = parts.reduce((sum, p) => sum + ((p.current_stock || 0) * (p.unit_price || 0)), 0);
  
  const categoriesCount = parts.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {} as Record<SparePartCategory, number>);

  return {
    total_parts: parts.length,
    active_parts: activeParts.length,
    low_stock_parts: lowStockParts.length,
    out_of_stock_parts: outOfStockParts.length,
    total_value: totalValue,
    categories_count: categoriesCount,
  };
};

/**
 * Mock Spare Parts Service
 */
export const mockSparePartsService = {
  async getSpareParts(page = 1, limit = 10, filters?: any): Promise<ApiResponse<any>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filtered = [...mockSpareParts];
    
    if (filters?.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.part_name.toLowerCase().includes(query) ||
        p.part_code.toLowerCase().includes(query) ||
        p.supplier_name?.toLowerCase().includes(query)
      );
    }
    
    if (filters?.category && filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    
    if (filters?.stock_filter && filters.stock_filter !== 'all') {
      filtered = filtered.filter(p => {
        const current = p.current_stock || 0;
        const min = p.min_stock_level;
        
        switch (filters.stock_filter) {
          case 'in_stock': return current > min;
          case 'low_stock': return current > 0 && current <= min;
          case 'out_of_stock': return current === 0;
          default: return true;
        }
      });
    }
    
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginated = filtered.slice(start, end);
    
    return {
      data: {
        spare_parts: paginated,
        total: filtered.length,
        page,
        limit,
      },
      success: true,
      message: 'Spare parts fetched successfully',
    };
  },

  async getSparePartById(id: string): Promise<ApiResponse<SparePart>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const part = mockSpareParts.find(p => p.id === id);
    
    if (!part) {
      return {
        data: null as any,
        success: false,
        message: 'Spare part not found',
      };
    }
    
    return {
      data: part,
      success: true,
      message: 'Spare part fetched successfully',
    };
  },

  async createSparePart(data: SparePartFormData): Promise<ApiResponse<SparePart>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newPart: SparePart = {
      id: `sp-${Date.now()}`,
      ...data,
      current_stock: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    mockSpareParts.unshift(newPart);
    
    return {
      data: newPart,
      success: true,
      message: 'Spare part created successfully',
    };
  },

  async updateSparePart(id: string, data: SparePartFormData): Promise<ApiResponse<SparePart>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockSpareParts.findIndex(p => p.id === id);
    if (index === -1) {
      return {
        data: null as any,
        success: false,
        message: 'Spare part not found',
      };
    }
    
    const updatedPart = {
      ...mockSpareParts[index],
      ...data,
      updated_at: new Date().toISOString(),
    };
    
    mockSpareParts[index] = updatedPart;
    
    return {
      data: updatedPart,
      success: true,
      message: 'Spare part updated successfully',
    };
  },

  async deleteSparePart(id: string): Promise<ApiResponse<null>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockSpareParts.findIndex(p => p.id === id);
    if (index === -1) {
      return {
        data: null,
        success: false,
        message: 'Spare part not found',
      };
    }
    
    mockSpareParts.splice(index, 1);
    
    return {
      data: null,
      success: true,
      message: 'Spare part deleted successfully',
    };
  },

  async getSparePartStats(): Promise<ApiResponse<SparePartStats>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      data: calculateSparePartStats(mockSpareParts),
      success: true,
      message: 'Stats fetched successfully',
    };
  },

  async getStockHistory(partId: string): Promise<ApiResponse<StockMovement[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      data: mockStockHistory,
      success: true,
      message: 'Stock history fetched successfully',
    };
  },
};