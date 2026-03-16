// Asset types
export interface Asset {
  _id: string;
  assetCode: string;
  name: string;
  assetType: string;
  capacity: string;
  manufacturerId: string;
  manufacturerName: string;
  serialNumber: string;
  modelNumber: string;
  primaryVoltage: number;
  secondaryVoltage: number;
  frequency: number;
  coolingType: string;
  insulationClass: string;
  vectorGroup: string;
  status: 'active' | 'inactive' | 'faulty';
  lifecycleStatus: 'in_store' | 'installed' | 'under_maintenance' | 'decommissioned';
  healthScore: number;
  latitude: number;
  longitude: number;
  locationAddress: string;
  zoneId: string;
  zoneName: string;
  circleId: string;
  circleName: string;
  divisionId: string;
  divisionName: string;
  subStationId: string;
  subStationName: string;
  feederId: string;
  feederName: string;
  warehouseId: string | null;
  warehouseName: string | null;
  qrCodeId: string;
  bleTagId: string;
  installationDate: string;
  warrantyPeriodYears: number;
  warrantyExpiryDate: string;
  lastServiceDate: string;
  nextServiceDueDate: string;
  createdAt: string;
  documents: AssetDocument[];
}

export interface AssetDocument {
  _id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface MaintenanceHistoryItem {
  _id: string;
  taskId: string;
  taskCode: string;
  taskType: string;
  date: string;
  engineerName: string;
  engineerCode: string;
  healthBefore: number;
  healthAfter: number;
  status: string;
}

export interface LifecycleEvent {
  _id: string;
  stage: string;
  date: string;
  performedBy: string;
  notes: string;
}

export interface HealthTrendPoint {
  date: string;
  healthScore: number;
}

// Manufacturers
export const manufacturers = [
  { _id: 'mfr_001', name: 'ABB', country: 'Sweden' },
  { _id: 'mfr_002', name: 'Siemens', country: 'Germany' },
  { _id: 'mfr_003', name: 'GE', country: 'USA' },
  { _id: 'mfr_004', name: 'Schneider Electric', country: 'France' },
  { _id: 'mfr_005', name: 'Toshiba', country: 'Japan' },
  { _id: 'mfr_006', name: 'Crompton Greaves', country: 'India' },
  { _id: 'mfr_007', name: 'BHEL', country: 'India' },
  { _id: 'mfr_008', name: 'Kirloskar', country: 'India' },
];

// Zones
export const zones = [
  { _id: 'zone_001', name: 'North Zone', code: 'NZ' },
  { _id: 'zone_002', name: 'South Zone', code: 'SZ' },
  { _id: 'zone_003', name: 'East Zone', code: 'EZ' },
  { _id: 'zone_004', name: 'West Zone', code: 'WZ' },
  { _id: 'zone_005', name: 'Central Zone', code: 'CZ' },
];

// Circles
export const circles = [
  { _id: 'circle_001', name: 'Noida', code: 'NOI', zoneId: 'zone_001' },
  { _id: 'circle_002', name: 'Ghaziabad', code: 'GZB', zoneId: 'zone_001' },
  { _id: 'circle_003', name: 'Meerut', code: 'MRT', zoneId: 'zone_001' },
  { _id: 'circle_004', name: 'Lucknow', code: 'LKO', zoneId: 'zone_002' },
  { _id: 'circle_005', name: 'Kanpur', code: 'KNP', zoneId: 'zone_002' },
];

// Divisions
export const divisions = [
  { _id: 'div_001', name: 'Sector 15', circleId: 'circle_001' },
  { _id: 'div_002', name: 'Sector 18', circleId: 'circle_001' },
  { _id: 'div_003', name: 'Sector 22', circleId: 'circle_001' },
  { _id: 'div_004', name: 'Indirapuram', circleId: 'circle_002' },
  { _id: 'div_005', name: 'Vaishali', circleId: 'circle_002' },
];

// Sub Stations
export const subStations = [
  { _id: 'ss_001', name: 'SS-Sector15', divisionId: 'div_001' },
  { _id: 'ss_002', name: 'SS-Sector18', divisionId: 'div_002' },
  { _id: 'ss_003', name: 'SS-Sector22', divisionId: 'div_003' },
  { _id: 'ss_004', name: 'SS-Indirapuram', divisionId: 'div_004' },
  { _id: 'ss_005', name: 'SS-Vaishali', divisionId: 'div_005' },
];

// Feeders
export const feeders = [
  { _id: 'feeder_001', name: 'Feeder-15A', subStationId: 'ss_001' },
  { _id: 'feeder_002', name: 'Feeder-15B', subStationId: 'ss_001' },
  { _id: 'feeder_003', name: 'Feeder-18A', subStationId: 'ss_002' },
  { _id: 'feeder_004', name: 'Feeder-22A', subStationId: 'ss_003' },
  { _id: 'feeder_005', name: 'Feeder-IND-A', subStationId: 'ss_004' },
];

// Warehouses
export const warehouses = [
  { _id: 'wh_001', name: 'Central Warehouse Noida', location: 'Noida' },
  { _id: 'wh_002', name: 'Regional Warehouse GZB', location: 'Ghaziabad' },
  { _id: 'wh_003', name: 'District Store Meerut', location: 'Meerut' },
];

// Capacity options
export const capacityOptions = ['25', '63', '100', '250', '500', '1000'];

// Cooling types
export const coolingTypes = ['ONAN', 'ONAF', 'OFAF', 'ODAF'];

// Insulation classes
export const insulationClasses = ['Class A', 'Class B', 'Class F', 'Class H'];

// Generate comprehensive asset list
export const assetsList: Asset[] = [
  {
    _id: 'asset_001',
    assetCode: 'DT-001',
    name: '25 kVA Distribution Transformer - Sector 15',
    assetType: 'distribution_transformer',
    capacity: '25',
    manufacturerId: 'mfr_001',
    manufacturerName: 'ABB',
    serialNumber: 'ABB-2024-0001',
    modelNumber: 'DT-25-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAN',
    insulationClass: 'Class A',
    vectorGroup: 'Dyn11',
    status: 'active',
    lifecycleStatus: 'installed',
    healthScore: 91,
    latitude: 28.5355,
    longitude: 77.3910,
    locationAddress: 'Sector 15, Noida, UP',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_001',
    circleName: 'Noida',
    divisionId: 'div_001',
    divisionName: 'Sector 15',
    subStationId: 'ss_001',
    subStationName: 'SS-Sector15',
    feederId: 'feeder_001',
    feederName: 'Feeder-15A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-001',
    bleTagId: 'BLE-DT-001',
    installationDate: '2024-03-15',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2029-03-15',
    lastServiceDate: '2025-01-08',
    nextServiceDueDate: '2025-02-08',
    createdAt: '2024-03-10T10:00:00Z',
    documents: [
      { _id: 'doc_001', name: 'Installation Photo', type: 'image', url: '/docs/dt001-install.jpg', uploadedAt: '2024-03-15', uploadedBy: 'Admin' },
      { _id: 'doc_002', name: 'Test Certificate', type: 'pdf', url: '/docs/dt001-cert.pdf', uploadedAt: '2024-03-15', uploadedBy: 'Admin' },
    ],
  },
  {
    _id: 'asset_002',
    assetCode: 'DT-002',
    name: '63 kVA Distribution Transformer - Sector 18',
    assetType: 'distribution_transformer',
    capacity: '63',
    manufacturerId: 'mfr_002',
    manufacturerName: 'Siemens',
    serialNumber: 'SIE-2024-0045',
    modelNumber: 'DT-63-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAN',
    insulationClass: 'Class B',
    vectorGroup: 'Dyn11',
    status: 'active',
    lifecycleStatus: 'installed',
    healthScore: 85,
    latitude: 28.5700,
    longitude: 77.3200,
    locationAddress: 'Sector 18, Noida, UP',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_001',
    circleName: 'Noida',
    divisionId: 'div_002',
    divisionName: 'Sector 18',
    subStationId: 'ss_002',
    subStationName: 'SS-Sector18',
    feederId: 'feeder_003',
    feederName: 'Feeder-18A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-002',
    bleTagId: 'BLE-DT-002',
    installationDate: '2024-02-20',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2029-02-20',
    lastServiceDate: '2025-01-05',
    nextServiceDueDate: '2025-02-05',
    createdAt: '2024-02-15T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_003',
    assetCode: 'DT-003',
    name: '100 kVA Distribution Transformer - Civil Lines',
    assetType: 'distribution_transformer',
    capacity: '100',
    manufacturerId: 'mfr_003',
    manufacturerName: 'GE',
    serialNumber: 'GE-2023-0089',
    modelNumber: 'DT-100-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAF',
    insulationClass: 'Class F',
    vectorGroup: 'Dyn11',
    status: 'faulty',
    lifecycleStatus: 'under_maintenance',
    healthScore: 38,
    latitude: 28.6500,
    longitude: 77.2200,
    locationAddress: 'Civil Lines, Ghaziabad, UP',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_002',
    circleName: 'Ghaziabad',
    divisionId: 'div_004',
    divisionName: 'Indirapuram',
    subStationId: 'ss_004',
    subStationName: 'SS-Indirapuram',
    feederId: 'feeder_005',
    feederName: 'Feeder-IND-A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-003',
    bleTagId: 'BLE-DT-003',
    installationDate: '2023-08-10',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2028-08-10',
    lastServiceDate: '2024-12-20',
    nextServiceDueDate: '2025-01-20',
    createdAt: '2023-08-05T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_004',
    assetCode: 'DT-004',
    name: '250 kVA Distribution Transformer - Sector 22',
    assetType: 'distribution_transformer',
    capacity: '250',
    manufacturerId: 'mfr_004',
    manufacturerName: 'Schneider Electric',
    serialNumber: 'SCH-2024-0012',
    modelNumber: 'DT-250-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAN',
    insulationClass: 'Class A',
    vectorGroup: 'Dyn11',
    status: 'active',
    lifecycleStatus: 'installed',
    healthScore: 76,
    latitude: 28.5455,
    longitude: 77.4010,
    locationAddress: 'Sector 22, Noida, UP',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_001',
    circleName: 'Noida',
    divisionId: 'div_003',
    divisionName: 'Sector 22',
    subStationId: 'ss_003',
    subStationName: 'SS-Sector22',
    feederId: 'feeder_004',
    feederName: 'Feeder-22A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-004',
    bleTagId: 'BLE-DT-004',
    installationDate: '2024-01-10',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2029-01-10',
    lastServiceDate: '2024-12-28',
    nextServiceDueDate: '2025-01-28',
    createdAt: '2024-01-05T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_005',
    assetCode: 'DT-005',
    name: '63 kVA Distribution Transformer - Vaishali',
    assetType: 'distribution_transformer',
    capacity: '63',
    manufacturerId: 'mfr_006',
    manufacturerName: 'Crompton Greaves',
    serialNumber: 'CG-2024-0078',
    modelNumber: 'DT-63-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAN',
    insulationClass: 'Class A',
    vectorGroup: 'Dyn11',
    status: 'active',
    lifecycleStatus: 'installed',
    healthScore: 65,
    latitude: 28.6400,
    longitude: 77.3400,
    locationAddress: 'Vaishali, Ghaziabad, UP',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_002',
    circleName: 'Ghaziabad',
    divisionId: 'div_005',
    divisionName: 'Vaishali',
    subStationId: 'ss_005',
    subStationName: 'SS-Vaishali',
    feederId: 'feeder_005',
    feederName: 'Feeder-IND-A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-005',
    bleTagId: 'BLE-DT-005',
    installationDate: '2024-04-15',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2029-04-15',
    lastServiceDate: '2024-12-15',
    nextServiceDueDate: '2025-01-15',
    createdAt: '2024-04-10T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_006',
    assetCode: 'DT-006',
    name: '500 kVA Distribution Transformer - Industrial Area',
    assetType: 'distribution_transformer',
    capacity: '500',
    manufacturerId: 'mfr_007',
    manufacturerName: 'BHEL',
    serialNumber: 'BHEL-2023-0156',
    modelNumber: 'DT-500-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAF',
    insulationClass: 'Class F',
    vectorGroup: 'Dyn11',
    status: 'active',
    lifecycleStatus: 'installed',
    healthScore: 88,
    latitude: 28.5200,
    longitude: 77.4100,
    locationAddress: 'Industrial Area, Noida, UP',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_001',
    circleName: 'Noida',
    divisionId: 'div_001',
    divisionName: 'Sector 15',
    subStationId: 'ss_001',
    subStationName: 'SS-Sector15',
    feederId: 'feeder_002',
    feederName: 'Feeder-15B',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-006',
    bleTagId: 'BLE-DT-006',
    installationDate: '2023-06-20',
    warrantyPeriodYears: 7,
    warrantyExpiryDate: '2030-06-20',
    lastServiceDate: '2025-01-02',
    nextServiceDueDate: '2025-02-02',
    createdAt: '2023-06-15T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_007',
    assetCode: 'DT-007',
    name: '100 kVA Distribution Transformer - Store',
    assetType: 'distribution_transformer',
    capacity: '100',
    manufacturerId: 'mfr_008',
    manufacturerName: 'Kirloskar',
    serialNumber: 'KIR-2024-0234',
    modelNumber: 'DT-100-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAN',
    insulationClass: 'Class A',
    vectorGroup: 'Dyn11',
    status: 'inactive',
    lifecycleStatus: 'in_store',
    healthScore: 100,
    latitude: 28.5300,
    longitude: 77.3800,
    locationAddress: 'Central Warehouse, Noida',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_001',
    circleName: 'Noida',
    divisionId: 'div_001',
    divisionName: 'Sector 15',
    subStationId: '',
    subStationName: '',
    feederId: '',
    feederName: '',
    warehouseId: 'wh_001',
    warehouseName: 'Central Warehouse Noida',
    qrCodeId: 'QR-DT-007',
    bleTagId: 'BLE-DT-007',
    installationDate: '',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2029-12-01',
    lastServiceDate: '',
    nextServiceDueDate: '',
    createdAt: '2024-12-01T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_008',
    assetCode: 'DT-008',
    name: '25 kVA Distribution Transformer - Decommissioned',
    assetType: 'distribution_transformer',
    capacity: '25',
    manufacturerId: 'mfr_001',
    manufacturerName: 'ABB',
    serialNumber: 'ABB-2018-0089',
    modelNumber: 'DT-25-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAN',
    insulationClass: 'Class A',
    vectorGroup: 'Dyn11',
    status: 'inactive',
    lifecycleStatus: 'decommissioned',
    healthScore: 15,
    latitude: 28.6000,
    longitude: 77.3500,
    locationAddress: 'Old Location, Ghaziabad',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_002',
    circleName: 'Ghaziabad',
    divisionId: 'div_004',
    divisionName: 'Indirapuram',
    subStationId: 'ss_004',
    subStationName: 'SS-Indirapuram',
    feederId: 'feeder_005',
    feederName: 'Feeder-IND-A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-008',
    bleTagId: 'BLE-DT-008',
    installationDate: '2018-05-10',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2023-05-10',
    lastServiceDate: '2024-06-15',
    nextServiceDueDate: '',
    createdAt: '2018-05-05T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_009',
    assetCode: 'DT-009',
    name: '63 kVA Distribution Transformer - Meerut',
    assetType: 'distribution_transformer',
    capacity: '63',
    manufacturerId: 'mfr_002',
    manufacturerName: 'Siemens',
    serialNumber: 'SIE-2024-0098',
    modelNumber: 'DT-63-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'ONAN',
    insulationClass: 'Class B',
    vectorGroup: 'Dyn11',
    status: 'active',
    lifecycleStatus: 'installed',
    healthScore: 72,
    latitude: 28.9845,
    longitude: 77.7064,
    locationAddress: 'Civil Lines, Meerut, UP',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_003',
    circleName: 'Meerut',
    divisionId: 'div_001',
    divisionName: 'Sector 15',
    subStationId: 'ss_001',
    subStationName: 'SS-Sector15',
    feederId: 'feeder_001',
    feederName: 'Feeder-15A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-009',
    bleTagId: 'BLE-DT-009',
    installationDate: '2024-05-20',
    warrantyPeriodYears: 5,
    warrantyExpiryDate: '2029-05-20',
    lastServiceDate: '2024-12-10',
    nextServiceDueDate: '2025-01-10',
    createdAt: '2024-05-15T10:00:00Z',
    documents: [],
  },
  {
    _id: 'asset_010',
    assetCode: 'DT-010',
    name: '1000 kVA Distribution Transformer - IT Park',
    assetType: 'distribution_transformer',
    capacity: '1000',
    manufacturerId: 'mfr_001',
    manufacturerName: 'ABB',
    serialNumber: 'ABB-2023-0567',
    modelNumber: 'DT-1000-11/0.4',
    primaryVoltage: 11.0,
    secondaryVoltage: 0.4,
    frequency: 50,
    coolingType: 'OFAF',
    insulationClass: 'Class H',
    vectorGroup: 'Dyn11',
    status: 'active',
    lifecycleStatus: 'installed',
    healthScore: 95,
    latitude: 28.5100,
    longitude: 77.4200,
    locationAddress: 'IT Park, Sector 62, Noida',
    zoneId: 'zone_001',
    zoneName: 'North Zone',
    circleId: 'circle_001',
    circleName: 'Noida',
    divisionId: 'div_001',
    divisionName: 'Sector 15',
    subStationId: 'ss_001',
    subStationName: 'SS-Sector15',
    feederId: 'feeder_001',
    feederName: 'Feeder-15A',
    warehouseId: null,
    warehouseName: null,
    qrCodeId: 'QR-DT-010',
    bleTagId: 'BLE-DT-010',
    installationDate: '2023-09-01',
    warrantyPeriodYears: 10,
    warrantyExpiryDate: '2033-09-01',
    lastServiceDate: '2025-01-10',
    nextServiceDueDate: '2025-02-10',
    createdAt: '2023-08-25T10:00:00Z',
    documents: [],
  },
];

// Maintenance history for asset_001
export const maintenanceHistory: MaintenanceHistoryItem[] = [
  {
    _id: 'mh_001',
    taskId: 'task_001',
    taskCode: 'TSK-0890',
    taskType: 'routine_inspection',
    date: '2025-01-13',
    engineerName: 'Amit Kumar',
    engineerCode: 'FE-0045',
    healthBefore: 78,
    healthAfter: 91,
    status: 'completed',
  },
  {
    _id: 'mh_002',
    taskId: 'task_002',
    taskCode: 'TSK-0756',
    taskType: 'oil_topup',
    date: '2024-12-08',
    engineerName: 'Ravi Singh',
    engineerCode: 'FE-0046',
    healthBefore: 65,
    healthAfter: 78,
    status: 'completed',
  },
  {
    _id: 'mh_003',
    taskId: 'task_003',
    taskCode: 'TSK-0612',
    taskType: 'maintenance',
    date: '2024-11-05',
    engineerName: 'Amit Kumar',
    engineerCode: 'FE-0045',
    healthBefore: 58,
    healthAfter: 65,
    status: 'completed',
  },
  {
    _id: 'mh_004',
    taskId: 'task_004',
    taskCode: 'TSK-0498',
    taskType: 'routine_inspection',
    date: '2024-10-01',
    engineerName: 'Suresh Patel',
    engineerCode: 'FE-0047',
    healthBefore: 60,
    healthAfter: 58,
    status: 'completed',
  },
];

// Lifecycle events for asset_001
export const lifecycleEvents: LifecycleEvent[] = [
  {
    _id: 'lc_001',
    stage: 'Procurement',
    date: '2024-01-10',
    performedBy: 'Procurement Manager',
    notes: 'Purchased from ABB via tender #TND-2024-001',
  },
  {
    _id: 'lc_002',
    stage: 'Store Receipt',
    date: '2024-03-01',
    performedBy: 'Store Manager',
    notes: 'Received at Central Warehouse Noida',
  },
  {
    _id: 'lc_003',
    stage: 'Installation',
    date: '2024-03-15',
    performedBy: 'Installation Team Lead',
    notes: 'Installed at Sector 15, Noida',
  },
  {
    _id: 'lc_004',
    stage: 'O&M',
    date: '2024-03-15',
    performedBy: 'System',
    notes: 'Ongoing operation and maintenance',
  },
];

// Health trend data
export const healthTrendData: HealthTrendPoint[] = [
  { date: '2024-03', healthScore: 95 },
  { date: '2024-04', healthScore: 92 },
  { date: '2024-05', healthScore: 88 },
  { date: '2024-06', healthScore: 82 },
  { date: '2024-07', healthScore: 78 },
  { date: '2024-08', healthScore: 72 },
  { date: '2024-09', healthScore: 68 },
  { date: '2024-10', healthScore: 60 },
  { date: '2024-11', healthScore: 65 },
  { date: '2024-12', healthScore: 78 },
  { date: '2025-01', healthScore: 91 },
];

// Asset statistics
export const assetStats = {
  total: 2340,
  installed: 1650,
  inStore: 450,
  underMaintenance: 180,
  decommissioned: 60,
  avgHealthScore: 78,
  critical: 45,
  healthy: 1420,
  warning: 520,
};

// Lifecycle count
export const lifecycleCount = {
  all: 2340,
  in_store: 450,
  installed: 1650,
  under_maintenance: 180,
  decommissioned: 60,
};
