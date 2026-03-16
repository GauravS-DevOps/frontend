import { useState, useCallback, useMemo } from 'react';
import { PaginationData, SortConfig } from '../types/table.types';

// ============================================================================
// TYPES
// ============================================================================

// Gamification Types
export interface PointsConfig {
  taskType: string;
  points: number;
  description: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: string;
  pointsRequired: number;
  color: string;
  isActive: boolean;
}

// Performance Types
export interface StaffPerformance {
  id: string;
  name: string;
  avatar?: string;
  division: string;
  rating: number;
  tasksCompleted: number;
  tasksOverdue: number;
  status: 'active' | 'on-break' | 'offline';
  lastActive: string;
}

// Inventory Types
export interface InventoryItem {
  id: string;
  itemName: string;
  skuCode: string;
  currentStock: number;
  reorderLevel: number;
  unitCost: number;
  category: string;
  location: string;
  lastRestocked: string;
}

export interface ConsumptionLog {
  id: string;
  itemId: string;
  itemName: string;
  quantity: number;
  usedBy: string;
  assetId: string;
  assetName: string;
  date: string;
  reason: string;
}

// Asset Types
export interface Asset {
  id: string;
  assetId: string;
  serialNumber: string;
  location: string;
  make: string;
  model: string;
  healthScore: number;
  status: 'active' | 'inactive' | 'maintenance' | 'decommissioned';
  lastServiceDate: string;
  warrantyExpiry: string;
  installationDate: string;
  latitude?: number;
  longitude?: number;
}

// Staff Types
export interface StaffMember {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  division: string;
  status: 'on-job' | 'idle' | 'offline';
  isVerified: boolean;
  skills: string[];
  certifications: string[];
  currentLat?: number;
  currentLong?: number;
  lastLocationUpdate?: string;
  tasksCompletedMonth: number;
  rejectionsMonth: number;
  rating: number;
  avatar?: string;
}

// Task Types
export interface TaskAssignment {
  id: string;
  title: string;
  assetId: string;
  assetName: string;
  taskType: 'installation' | 'inspection' | 'maintenance' | 'emergency';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assigneeId?: string;
  assigneeName?: string;
  dueDate: string;
  estimatedDuration: number;
  templateId?: string;
  status: 'unassigned' | 'assigned' | 'in-progress' | 'completed';
}

// ============================================================================
// MOCK DATA GENERATORS
// ============================================================================

const generateMockPointsConfig = (): PointsConfig[] => [
  { taskType: 'Routine Inspection', points: 50, description: 'Standard visual and basic inspection' },
  { taskType: 'Deep Inspection', points: 100, description: 'Comprehensive inspection with testing' },
  { taskType: 'Preventive Maintenance', points: 75, description: 'Scheduled maintenance tasks' },
  { taskType: 'Emergency Repair', points: 150, description: 'Urgent repair work' },
  { taskType: 'Installation', points: 200, description: 'New equipment installation' },
  { taskType: 'Oil Analysis', points: 60, description: 'Oil sampling and testing' },
];

const generateMockBadges = (): Badge[] => [
  { id: 'b1', name: 'Speed Demon', description: 'Complete 10 tasks before deadline', icon: '⚡', criteria: 'tasks_early >= 10', pointsRequired: 500, color: '#f59e0b', isActive: true },
  { id: 'b2', name: 'Night Owl', description: 'Complete 5 tasks after 8 PM', icon: '🦉', criteria: 'tasks_night >= 5', pointsRequired: 300, color: '#6366f1', isActive: true },
  { id: 'b3', name: 'Perfect Score', description: 'Maintain 5-star rating for a month', icon: '⭐', criteria: 'rating >= 5 for 30 days', pointsRequired: 1000, color: '#22c55e', isActive: true },
  { id: 'b4', name: 'Team Player', description: 'Help 10 colleagues with their tasks', icon: '🤝', criteria: 'assists >= 10', pointsRequired: 400, color: '#3b82f6', isActive: true },
  { id: 'b5', name: 'Safety First', description: 'Zero incidents for 6 months', icon: '🛡️', criteria: 'incidents == 0 for 180 days', pointsRequired: 800, color: '#10b981', isActive: true },
];

const generateMockStaffPerformance = (count: number): StaffPerformance[] => {
  const names = [
  'Rajesh Patel',
  'Priya Shah',
  'Amit Desai',
  'Kavita Mehta',
  'Hitesh Joshi',
  'Neha Trivedi',
  'Vikram Bhatt',
  'Anjali Parikh'
];
  const divisions = ['North', 'South', 'East', 'West', 'Central'];
  const statuses: StaffPerformance['status'][] = ['active', 'on-break', 'offline'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `staff-${i + 1}`,
    name: names[i % names.length],
    avatar: `https://images.unsplash.com/photo-150${7003211169 + i}?w=100&h=100&fit=crop`,
    division: divisions[i % divisions.length],
    rating: 3.5 + Math.random() * 1.5,
    tasksCompleted: 20 + Math.floor(Math.random() * 50),
    tasksOverdue: Math.floor(Math.random() * 5),
    status: statuses[i % statuses.length],
    lastActive: new Date(Date.now() - Math.random() * 3600000).toISOString(),
  }));
};

const generateMockInventory = (count: number): InventoryItem[] => {
  const items = [
    { name: 'Silica Gel Breather', category: 'Consumables' },
    { name: 'Transformer Oil', category: 'Fluids' },
    { name: 'Bushing Gasket', category: 'Gaskets' },
    { name: 'Terminal Connector', category: 'Electrical' },
    { name: 'Pressure Relief Valve', category: 'Valves' },
    { name: 'Oil Level Gauge', category: 'Gauges' },
    { name: 'Cooling Fan Motor', category: 'Motors' },
    { name: 'Tap Changer Contact', category: 'Contacts' },
  ];
  const locations = ['Warehouse A', 'Warehouse B', 'Site Storage', 'Main Depot'];
  
  return Array.from({ length: count }, (_, i) => {
    const item = items[i % items.length];
    const currentStock = Math.floor(Math.random() * 100);
    const reorderLevel = 20 + Math.floor(Math.random() * 30);
    return {
      id: `inv-${i + 1}`,
      itemName: item.name,
      skuCode: `SKU-${String(i + 1).padStart(5, '0')}`,
      currentStock,
      reorderLevel,
      unitCost: 10 + Math.random() * 500,
      category: item.category,
      location: locations[i % locations.length],
      lastRestocked: new Date(Date.now() - Math.random() * 30 * 24 * 3600000).toISOString(),
    };
  });
};

const generateMockAssets = (count: number): Asset[] => {
  const makes = ['GE', 'Siemens', 'ABB', 'Schneider', 'Hitachi'];
  const models = ['DT-25-11/0.4', 'PT-100-33/11', 'AT-50-66/33', 'ST-15-11/0.4'];
  const statuses: Asset['status'][] = ['active', 'inactive', 'maintenance', 'decommissioned'];
  const locations = ['IT Park, Ghaziabad', 'Industrial Area, Noida', 'Sector 62, Gurugram', 'Okhla Phase 2, Delhi'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `asset-${i + 1}`,
    assetId: `DT-${String(i + 1).padStart(3, '0')}`,
    serialNumber: `${makes[i % makes.length]}2024-${String(i + 1).padStart(3, '0')}`,
    location: locations[i % locations.length],
    make: makes[i % makes.length],
    model: models[i % models.length],
    healthScore: 40 + Math.floor(Math.random() * 60),
    status: statuses[i % statuses.length],
    lastServiceDate: new Date(Date.now() - Math.random() * 90 * 24 * 3600000).toISOString(),
    warrantyExpiry: new Date(Date.now() + Math.random() * 365 * 24 * 3600000).toISOString(),
    installationDate: new Date(Date.now() - Math.random() * 1000 * 24 * 3600000).toISOString(),
    latitude: 28.5 + Math.random() * 0.5,
    longitude: 77.0 + Math.random() * 0.5,
  }));
};

const generateMockStaffMembers = (count: number): StaffMember[] => {
const names = [
  'Rajesh Patel',
  'Priya Shah',
  'Amit Desai',
  'Kavita Mehta',
  'Hitesh Joshi',
  'Neha Trivedi',
  'Vikram Bhatt',
  'Anjali Parikh'
];
  const roles = ['Senior Technician', 'Junior Technician', 'Field Inspector', 'Maintenance Engineer', 'Site Supervisor'];
  const divisions = ['North', 'South', 'East', 'West', 'Central'];
  const skillSets = [
    ['High Voltage', 'Oil Analysis', 'Safety'],
    ['Electrical Testing', 'PLC', 'SCADA'],
    ['Transformer Maintenance', 'Cooling Systems'],
    ['Installation', 'Commissioning', 'Testing'],
  ];
  const certifications = [
    ['HV Certified', 'Safety Officer'],
    ['Electrical License', 'First Aid'],
    ['NEBOSH', 'ISO Auditor'],
  ];
  const statuses: StaffMember['status'][] = ['on-job', 'idle', 'offline'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `staff-${i + 1}`,
    employeeId: `EMP${String(i + 1).padStart(4, '0')}`,
    name: names[i % names.length],
    email: `${names[i % names.length].toLowerCase().replace(' ', '.')}@company.com`,
    phone: `+1 (555) ${String(100 + i).padStart(3, '0')}-${String(1000 + i).padStart(4, '0')}`,
    role: roles[i % roles.length],
    division: divisions[i % divisions.length],
    status: statuses[i % statuses.length],
    isVerified: Math.random() > 0.2,
    skills: skillSets[i % skillSets.length],
    certifications: certifications[i % certifications.length],
    currentLat: 28.5 + Math.random() * 0.5,
    currentLong: 77.0 + Math.random() * 0.5,
    lastLocationUpdate: new Date(Date.now() - Math.random() * 3600000).toISOString(),
    tasksCompletedMonth: 10 + Math.floor(Math.random() * 40),
    rejectionsMonth: Math.floor(Math.random() * 5),
    rating: 3.5 + Math.random() * 1.5,
    avatar: `https://images.unsplash.com/photo-150${7003211169 + i}?w=100&h=100&fit=crop`,
  }));
};

// ============================================================================
// GAMIFICATION CONTROLLER
// ============================================================================

export const useGamificationController = () => {
  const [pointsConfig, setPointsConfig] = useState<PointsConfig[]>(generateMockPointsConfig());
  const [badges, setBadges] = useState<Badge[]>(generateMockBadges());
  const [isLoading, setIsLoading] = useState(false);

  const updatePointsConfig = useCallback(async (taskType: string, points: number) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    setPointsConfig(prev => prev.map(p => p.taskType === taskType ? { ...p, points } : p));
    setIsLoading(false);
  }, []);

  const createBadge = useCallback(async (badge: Omit<Badge, 'id'>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const newBadge: Badge = { ...badge, id: `b${badges.length + 1}` };
    setBadges(prev => [...prev, newBadge]);
    setIsLoading(false);
    return newBadge;
  }, [badges.length]);

  const updateBadge = useCallback(async (id: string, updates: Partial<Badge>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setBadges(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
    setIsLoading(false);
  }, []);

  const deleteBadge = useCallback(async (id: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setBadges(prev => prev.filter(b => b.id !== id));
    setIsLoading(false);
  }, []);

  return {
    pointsConfig,
    badges,
    isLoading,
    updatePointsConfig,
    createBadge,
    updateBadge,
    deleteBadge,
  };
};

// ============================================================================
// PERFORMANCE CONTROLLER
// ============================================================================

export const usePerformanceController = () => {
  const [allStaff] = useState<StaffPerformance[]>(generateMockStaffPerformance(50));
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: 50,
    total_pages: 5,
  });
  const [sortConfig, setSortConfig] = useState<SortConfig | null>({
    sort: 'rating',
    order: 'desc',
  });

  const filteredStaff = useMemo(() => {
    let result = [...allStaff];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.division.toLowerCase().includes(query)
      );
    }
    
    if (divisionFilter !== 'all') {
      result = result.filter(s => s.division === divisionFilter);
    }
    
    if (sortConfig) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.sort as keyof StaffPerformance];
        const bVal = b[sortConfig.sort as keyof StaffPerformance];
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortConfig.order === 'asc' ? aVal - bVal : bVal - aVal;
        }
        return 0;
      });
    }
    
    return result;
  }, [allStaff, searchQuery, divisionFilter, sortConfig]);

  const paginatedStaff = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    return filteredStaff.slice(start, start + pagination.items_per_page);
  }, [filteredStaff, pagination]);

  const handlePageChange = useCallback((page: number, items_per_page: number) => {
    setPagination(prev => ({
      ...prev,
      page,
      items_per_page,
      total_pages: Math.ceil(filteredStaff.length / items_per_page),
    }));
  }, [filteredStaff.length]);

  const drillDown = useCallback(async (staffId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    // Return work history for the staff member
    setIsLoading(false);
    return allStaff.find(s => s.id === staffId);
  }, [allStaff]);

  return {
    staff: paginatedStaff,
    allStaff: filteredStaff,
    isLoading,
    searchQuery,
    setSearchQuery,
    divisionFilter,
    setDivisionFilter,
    pagination,
    handlePageChange,
    sortConfig,
    setSortConfig,
    drillDown,
  };
};

// ============================================================================
// INVENTORY CONTROLLER
// ============================================================================

export const useInventoryController = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>(generateMockInventory(30));
  const [consumptionLog] = useState<ConsumptionLog[]>([
    { id: 'c1', itemId: 'inv-1', itemName: 'Silica Gel Breather', quantity: 2, usedBy: 'John Smith', assetId: 'DT-001', assetName: 'Transformer Unit 1', date: new Date().toISOString(), reason: 'Replacement' },
    { id: 'c2', itemId: 'inv-2', itemName: 'Transformer Oil', quantity: 50, usedBy: 'Sarah Johnson', assetId: 'DT-005', assetName: 'Transformer Unit 5', date: new Date().toISOString(), reason: 'Top-up' },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: 30,
    total_pages: 3,
  });

  const lowStockItems = useMemo(() => 
    inventory.filter(i => i.currentStock <= i.reorderLevel),
  [inventory]);

  const filteredInventory = useMemo(() => {
    let result = [...inventory];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(i => 
        i.itemName.toLowerCase().includes(query) || 
        i.skuCode.toLowerCase().includes(query)
      );
    }
    
    if (categoryFilter !== 'all') {
      result = result.filter(i => i.category === categoryFilter);
    }
    
    if (stockFilter === 'low') {
      result = result.filter(i => i.currentStock <= i.reorderLevel);
    } else if (stockFilter === 'out') {
      result = result.filter(i => i.currentStock === 0);
    }
    
    return result;
  }, [inventory, searchQuery, categoryFilter, stockFilter]);

  const paginatedInventory = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    return filteredInventory.slice(start, start + pagination.items_per_page);
  }, [filteredInventory, pagination]);

  const addStock = useCallback(async (itemId: string, quantity: number) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setInventory(prev => prev.map(i => 
      i.id === itemId ? { ...i, currentStock: i.currentStock + quantity, lastRestocked: new Date().toISOString() } : i
    ));
    setIsLoading(false);
  }, []);

  const deductStock = useCallback(async (itemId: string, quantity: number, usedBy: string, assetId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setInventory(prev => prev.map(i => 
      i.id === itemId ? { ...i, currentStock: Math.max(0, i.currentStock - quantity) } : i
    ));
    setIsLoading(false);
  }, []);

  const addPart = useCallback(async (part: Omit<InventoryItem, 'id'>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const newPart: InventoryItem = { ...part, id: `inv-${inventory.length + 1}` };
    setInventory(prev => [...prev, newPart]);
    setIsLoading(false);
    return newPart;
  }, [inventory.length]);

  const handlePageChange = useCallback((page: number, items_per_page: number) => {
    setPagination(prev => ({
      ...prev,
      page,
      items_per_page,
      total_pages: Math.ceil(filteredInventory.length / items_per_page),
    }));
  }, [filteredInventory.length]);

  return {
    inventory: paginatedInventory,
    allInventory: filteredInventory,
    lowStockItems,
    consumptionLog,
    isLoading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockFilter,
    setStockFilter,
    pagination,
    handlePageChange,
    addStock,
    deductStock,
    addPart,
  };
};

// ============================================================================
// ASSET MASTER CONTROLLER
// ============================================================================

export const useAssetMasterController = () => {
  const [assets, setAssets] = useState<Asset[]>(generateMockAssets(40));
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [healthFilter, setHealthFilter] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: 40,
    total_pages: 4,
  });
  const [sortConfig, setSortConfig] = useState<SortConfig | null>({
    sort: 'healthScore',
    order: 'asc',
  });

  const filteredAssets = useMemo(() => {
    let result = [...assets];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(a => 
        a.assetId.toLowerCase().includes(query) || 
        a.serialNumber.toLowerCase().includes(query) ||
        a.location.toLowerCase().includes(query)
      );
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(a => a.status === statusFilter);
    }
    
    if (healthFilter !== null) {
      result = result.filter(a => a.healthScore < healthFilter);
    }
    
    if (sortConfig) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.sort as keyof Asset];
        const bVal = b[sortConfig.sort as keyof Asset];
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortConfig.order === 'asc' ? aVal - bVal : bVal - aVal;
        }
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortConfig.order === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        return 0;
      });
    }
    
    return result;
  }, [assets, searchQuery, statusFilter, healthFilter, sortConfig]);

  const paginatedAssets = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    return filteredAssets.slice(start, start + pagination.items_per_page);
  }, [filteredAssets, pagination]);

  const generateQRCode = useCallback(async (assetId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    // Return QR code data URL
    setIsLoading(false);
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${assetId}`;
  }, []);

  const updateAsset = useCallback(async (assetId: string, updates: Partial<Asset>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setAssets(prev => prev.map(a => a.id === assetId ? { ...a, ...updates } : a));
    setIsLoading(false);
  }, []);

  const getAssetHistory = useCallback(async (assetId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsLoading(false);
    // Return mock history
    return [
      { date: '2024-01-15', action: 'Inspection', technician: 'John Smith', status: 'Completed' },
      { date: '2024-02-10', action: 'Maintenance', technician: 'Sarah Johnson', status: 'Completed' },
      { date: '2024-03-05', action: 'Oil Analysis', technician: 'Mike Chen', status: 'Completed' },
    ];
  }, []);

  const handlePageChange = useCallback((page: number, items_per_page: number) => {
    setPagination(prev => ({
      ...prev,
      page,
      items_per_page,
      total_pages: Math.ceil(filteredAssets.length / items_per_page),
    }));
  }, [filteredAssets.length]);

  return {
    assets: paginatedAssets,
    allAssets: filteredAssets,
    isLoading,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    healthFilter,
    setHealthFilter,
    viewMode,
    setViewMode,
    pagination,
    handlePageChange,
    sortConfig,
    setSortConfig,
    generateQRCode,
    updateAsset,
    getAssetHistory,
  };
};

// ============================================================================
// STAFF MANAGEMENT CONTROLLER
// ============================================================================

export const useStaffManagementController = () => {
  const [staff, setStaff] = useState<StaffMember[]>(generateMockStaffMembers(30));
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    items_per_page: 10,
    total_records: 30,
    total_pages: 3,
  });

  const filteredStaff = useMemo(() => {
    let result = [...staff];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.email.toLowerCase().includes(query) ||
        s.employeeId.toLowerCase().includes(query)
      );
    }
    
    if (roleFilter !== 'all') {
      result = result.filter(s => s.role === roleFilter);
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(s => s.status === statusFilter);
    }
    
    if (divisionFilter !== 'all') {
      result = result.filter(s => s.division === divisionFilter);
    }
    
    return result;
  }, [staff, searchQuery, roleFilter, statusFilter, divisionFilter]);

  const paginatedStaff = useMemo(() => {
    const start = (pagination.page - 1) * pagination.items_per_page;
    return filteredStaff.slice(start, start + pagination.items_per_page);
  }, [filteredStaff, pagination]);

  const addStaff = useCallback(async (newStaff: Omit<StaffMember, 'id'>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const member: StaffMember = { ...newStaff, id: `staff-${staff.length + 1}` };
    setStaff(prev => [...prev, member]);
    setIsLoading(false);
    return member;
  }, [staff.length]);

  const updateStaff = useCallback(async (id: string, updates: Partial<StaffMember>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    setIsLoading(false);
  }, []);

  const inviteUser = useCallback(async (email: string, phone: string, role: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    // Send invitation
    setIsLoading(false);
    return { success: true, message: 'Invitation sent successfully' };
  }, []);

  const assignTask = useCallback(async (staffId: string, taskId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsLoading(false);
    return { success: true };
  }, []);

  const handlePageChange = useCallback((page: number, items_per_page: number) => {
    setPagination(prev => ({
      ...prev,
      page,
      items_per_page,
      total_pages: Math.ceil(filteredStaff.length / items_per_page),
    }));
  }, [filteredStaff.length]);

  return {
    staff: paginatedStaff,
    allStaff: filteredStaff,
    isLoading,
    searchQuery,
    setSearchQuery,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,
    divisionFilter,
    setDivisionFilter,
    pagination,
    handlePageChange,
    addStaff,
    updateStaff,
    inviteUser,
    assignTask,
  };
};

// ============================================================================
// TASK DISPATCHER CONTROLLER
// ============================================================================

export const useTaskDispatcherController = () => {
  const [tasks, setTasks] = useState<TaskAssignment[]>([
    { id: 't1', title: 'Routine Inspection - DT-001', assetId: 'DT-001', assetName: 'Transformer 1', taskType: 'inspection', priority: 'medium', dueDate: new Date().toISOString(), estimatedDuration: 120, status: 'unassigned' },
    { id: 't2', title: 'Emergency Repair - DT-005', assetId: 'DT-005', assetName: 'Transformer 5', taskType: 'emergency', priority: 'critical', dueDate: new Date().toISOString(), estimatedDuration: 180, status: 'unassigned' },
    { id: 't3', title: 'Oil Analysis - DT-003', assetId: 'DT-003', assetName: 'Transformer 3', taskType: 'maintenance', priority: 'low', dueDate: new Date(Date.now() + 86400000).toISOString(), estimatedDuration: 90, status: 'assigned', assigneeId: 'staff-1', assigneeName: 'John Smith' },
  ]);
  const [engineers] = useState(generateMockStaffMembers(10));
  const [isLoading, setIsLoading] = useState(false);

  const unassignedTasks = useMemo(() => 
    tasks.filter(t => t.status === 'unassigned'),
  [tasks]);

  const scheduleTask = useCallback(async (taskId: string, engineerId: string, dueDate: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const engineer = engineers.find(e => e.id === engineerId);
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, assigneeId: engineerId, assigneeName: engineer?.name, dueDate, status: 'assigned' as const } : t
    ));
    setIsLoading(false);
  }, [engineers]);

  const reassignTask = useCallback(async (taskId: string, newEngineerId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const engineer = engineers.find(e => e.id === newEngineerId);
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, assigneeId: newEngineerId, assigneeName: engineer?.name } : t
    ));
    setIsLoading(false);
  }, [engineers]);

  const getSuggestedEngineers = useCallback((assetLat: number, assetLong: number) => {
    // Sort engineers by distance from asset
    return engineers
      .filter(e => e.currentLat && e.currentLong && e.status !== 'offline')
      .map(e => {
        const distance = Math.sqrt(
          Math.pow((e.currentLat! - assetLat), 2) + 
          Math.pow((e.currentLong! - assetLong), 2)
        ) * 111; // Rough conversion to km
        return { ...e, distance };
      })
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 5);
  }, [engineers]);

  return {
    tasks,
    unassignedTasks,
    engineers,
    isLoading,
    scheduleTask,
    reassignTask,
    getSuggestedEngineers,
  };
};
