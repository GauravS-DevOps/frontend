import dayjs from 'dayjs';
import { Store, StoreFormData, Manager, SubStation, STORE_TYPES } from '@/types/store.types';

// Mock Data
export const mockStores: Store[] = [
  {
    id: '1',
    name: 'Main Warehouse',
    code: 'WH-001',
    location: '123 Industrial Avenue, New York, NY',
    latitude: 40.7128,
    longitude: -74.006,
    manager_id: '1',
    manager_name: 'John Smith',
    zone_id: '1',
    zone_name: 'Zone East',
    circle_id: '1',
    circle_name: 'Circle Alpha',
    division_id: '1',
    division_name: 'Division 1',
    sub_division_id: '1',
    sub_division_name: 'Sub Division A',
    sub_station_id: '1',
    sub_station_name: 'Sub-Station North',
    store_type: 'central',
    capacity_units: 500,
    is_active: true,
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    name: 'East Regional Store',
    code: 'WH-002',
    location: '456 Commerce Road, Boston, MA',
    latitude: 42.3601,
    longitude: -71.0589,
    manager_id: '2',
    manager_name: 'Sarah Johnson',
    zone_id: '2',
    zone_name: 'Zone West',
    circle_id: '2',
    circle_name: 'Circle Beta',
    division_id: '2',
    division_name: 'Division 2',
    sub_division_id: '2',
    sub_division_name: 'Sub Division B',
    sub_station_id: '2',
    sub_station_name: 'Sub-Station South',
    store_type: 'regional',
    capacity_units: 300,
    is_active: true,
    created_at: '2024-02-20T14:45:00Z',
    updated_at: '2024-02-20T14:45:00Z',
  },
  {
    id: '3',
    name: 'West Distribution Center',
    code: 'WH-003',
    location: '789 Logistics Blvd, Los Angeles, CA',
    latitude: 34.0522,
    longitude: -118.2437,
    manager_id: '3',
    manager_name: 'Michael Chen',
    zone_id: '1',
    zone_name: 'Zone East',
    circle_id: '3',
    circle_name: 'Circle Gamma',
    division_id: '3',
    division_name: 'Division 3',
    sub_division_id: '3',
    sub_division_name: 'Sub Division C',
    sub_station_id: '3',
    sub_station_name: 'Sub-Station East',
    store_type: 'distribution',
    capacity_units: 750,
    is_active: true,
    created_at: '2024-03-10T09:00:00Z',
    updated_at: '2024-03-10T09:00:00Z',
  },
  {
    id: '4',
    name: 'North Backup Facility',
    code: 'WH-004',
    location: '321 Storage Way, Chicago, IL',
    latitude: 41.8781,
    longitude: -87.6298,
    manager_id: '1',
    manager_name: 'John Smith',
    zone_id: '3',
    zone_name: 'Zone North',
    circle_id: '1',
    circle_name: 'Circle Alpha',
    division_id: '1',
    division_name: 'Division 1',
    sub_division_id: '1',
    sub_division_name: 'Sub Division A',
    sub_station_id: '4',
    sub_station_name: 'Sub-Station West',
    store_type: 'backup',
    capacity_units: 200,
    is_active: false,
    created_at: '2024-01-05T08:15:00Z',
    updated_at: '2024-04-01T11:30:00Z',
  },
];

export const mockManagers: Manager[] = [
  { id: '1', name: 'John Smith' },
  { id: '2', name: 'Sarah Johnson' },
  { id: '3', name: 'Michael Chen' },
  { id: '4', name: 'Emily Davis' },
];

export const mockSubStations: SubStation[] = [
  { id: '1', name: 'Sub-Station North' },
  { id: '2', name: 'Sub-Station South' },
  { id: '3', name: 'Sub-Station East' },
  { id: '4', name: 'Sub-Station West' },
];

// Re-export store types
export { STORE_TYPES };

// Mock Service
const delay = (ms: number = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockStoreService = {
  async getStores(): Promise<Store[]> {
    await delay();
    return [...mockStores];
  },

  async getStoreById(id: string): Promise<Store | null> {
    await delay();
    return mockStores.find((s) => s.id === id) || null;
  },

  async createStore(data: StoreFormData): Promise<Store> {
    await delay(500);
    const manager = mockManagers.find((m) => m.id === data.manager_id);
    
    const newStore: Store = {
      id: crypto.randomUUID(),
      ...data,
      manager_name: manager?.name,
      created_at: dayjs().toISOString(),
      updated_at: dayjs().toISOString(),
    };
    mockStores.push(newStore);
    return newStore;
  },

  async updateStore(id: string, data: StoreFormData): Promise<Store> {
    await delay(500);
    const index = mockStores.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Store not found');

    const manager = mockManagers.find((m) => m.id === data.manager_id);
    
    mockStores[index] = {
      ...mockStores[index],
      ...data,
      manager_name: manager?.name,
      updated_at: dayjs().toISOString(),
    };
    return mockStores[index];
  },

  async deleteStore(id: string): Promise<void> {
    await delay(500);
    const index = mockStores.findIndex((s) => s.id === id);
    if (index !== -1) {
      mockStores.splice(index, 1);
    }
  },

  async getManagers(): Promise<Manager[]> {
    await delay();
    return [...mockManagers];
  },

  async getSubStations(): Promise<SubStation[]> {
    await delay();
    return [...mockSubStations];
  },
};