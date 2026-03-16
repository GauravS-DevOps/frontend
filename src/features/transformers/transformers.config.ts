// features/transformers/transformers.config.ts

import { TransformerStatsResponse, TransformerFilters, CapacityDistribution, HealthDistributionRange, DashboardStatsResponse } from '@/types/transformers.types';

export const DEFAULT_TRANSFORMER_STATS: TransformerStatsResponse = {
    total: 0,
    operational: 0,
    maintenance: 0,
    faulty: 0,
    decommissioned: 0,
    inWarehouse: 0,
    inField: 0,
    healthyCount: 0,
    warningCount: 0,
    criticalCount: 0,
    averageHealth: 0,
};

export const DEFAULT_TRANSFORMER_FILTERS: TransformerFilters = {
    searchQuery: '',
    healthFilter: 'all',
    locationFilter: 'all',
    capacityFilter: 'all',
    statusFilter: 'all',
};

export const TRANSFORMERS_ERROR_MESSAGES = {
    default: 'Something went wrong while loading transformers',
    network: 'Network error. Please check your connection and try again.',
    notFound: 'Transformer not found',
    unauthorized: 'You are not authorized to perform this action',
    validation: 'Please check your input and try again',
    delete: 'Failed to delete transformer',
    create: 'Failed to create transformer',
    update: 'Failed to update transformer',
};

export const TRANSFORMER_STATUS_OPTIONS = [
    { value: 'operational', label: 'Operational', color: 'green' },
    { value: 'maintenance', label: 'Maintenance', color: 'yellow' },
    { value: 'faulty', label: 'Faulty', color: 'red' },
    { value: 'decommissioned', label: 'Decommissioned', color: 'gray' },
    { value: 'in_transit', label: 'In Transit', color: 'blue' },
];

export const HEALTH_THRESHOLDS = {
    healthy: 80,
    warning: 50,
};


// Default Capacity Distribution
export const DEFAULT_CAPACITY_DISTRIBUTION: CapacityDistribution[] = [
    { capacity: '50', count: 0 },
    { capacity: '100', count: 0 },
    { capacity: '250', count: 0 },
    { capacity: '500', count: 0 },
    { capacity: '1000', count: 0 },
    { capacity: '2000', count: 0 },
];

// Default Health Distribution
export const DEFAULT_HEALTH_DISTRIBUTION: HealthDistributionRange[] = [
    { label: '90-100%', min: 90, max: 100, count: 0, color: 'bg-green-500' },
    { label: '70-89%', min: 70, max: 89, count: 0, color: 'bg-lime-500' },
    { label: '50-69%', min: 50, max: 69, count: 0, color: 'bg-yellow-500' },
    { label: '30-49%', min: 30, max: 49, count: 0, color: 'bg-orange-500' },
    { label: '0-29%', min: 0, max: 29, count: 0, color: 'bg-red-500' },
];

// Full Default Dashboard Stats
export const DEFAULT_DASHBOARD_STATS: DashboardStatsResponse = {
    stats: DEFAULT_TRANSFORMER_STATS,
    capacityDistribution: DEFAULT_CAPACITY_DISTRIBUTION,
    healthDistribution: DEFAULT_HEALTH_DISTRIBUTION,
};