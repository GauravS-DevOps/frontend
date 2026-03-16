// api/endpoints.ts

import { API_V1 } from "./constants.api";



export const API_ENDPOINTS = {
  // ============================================
  // Authentication
  // ============================================
  AUTH: {
    LOGIN: `${API_V1}/auth/login`,
    LOGOUT: `${API_V1}/auth/logout`,
    REFRESH: `${API_V1}/auth/refresh-tokens`,
    REGISTER: `${API_V1}/auth/register`,
    ME: `${API_V1}/auth/me`,
    FORGOT_PASSWORD: `${API_V1}/auth/forgot-password`,
    RESET_PASSWORD: `${API_V1}/auth/reset-password`,
    VERIFY_EMAIL: `${API_V1}/auth/verify-email`,
    CHANGE_PASSWORD: `${API_V1}/auth/change-password`,
  },

  // ============================================
  // Users
  // ============================================
  USERS: {
    LIST: `${API_V1}/users`,
    GET: (id: string) => `${API_V1}/users/${id}`,
    CREATE: `${API_V1}/users`,
    UPDATE: (id: string) => `${API_V1}/users/${id}`,
    DELETE: (id: string) => `${API_V1}/users/${id}`,
    PROFILE: `${API_V1}/users/profile`,
    UPDATE_PROFILE: `${API_V1}/users/profile`,
    CHANGE_STATUS: (id: string) => `${API_V1}/users/${id}/status`,
  },

  // ============================================
  // Transformers
  // ============================================
  TRANSFORMERS: {
    // Basic CRUD
    LIST: `${API_V1}/admin/transformers`,
    GET: (id: string) => `${API_V1}/admin/transformers/${id}`,
    DETAILS: (id: string) => `${API_V1}/admin/transformers/${id}/details`,
    CREATE: `${API_V1}/admin/transformers`,
    UPDATE: (id: string) => `${API_V1}/admin/transformers/${id}`,
    DELETE: (id: string) => `${API_V1}/admin/transformers/${id}`,

    // Status & Health
    UPDATE_STATUS: (id: string) => `${API_V1}/admin/transformers/${id}/status`,
    UPDATE_HEALTH: (id: string) => `${API_V1}/admin/transformers/${id}/health`,

    // Stats & Analytics
    STATS: `${API_V1}/admin/transformers/stats`,
    ANALYTICS: (id: string) => `${API_V1}/admin/transformers/${id}/analytics`,
    INSIGHTS: (id: string) => `${API_V1}/admin/transformers/${id}/insights`,

    // Assignment
    ASSIGN_WAREHOUSE: (id: string) => `${API_V1}/admin/transformers/${id}/assign-warehouse`,
    ASSIGN_FEEDER: (id: string) => `${API_V1}/admin/transformers/${id}/assign-feeder`,
    UNASSIGN: (id: string) => `${API_V1}/admin/transformers/${id}/unassign`,

    // Bulk Operations
    // IMPORT: `${API_V1}/admin/transformers/import`,
    // EXPORT: `${API_V1}/admin/transformers/export`,
    // BULK_UPDATE_STATUS: `${API_V1}/admin/transformers/bulk/status`,
    // BULK_DELETE: `${API_V1}/admin/transformers/bulk/delete`,
    // BULK_ASSIGN_WAREHOUSE: `${API_V1}/admin/transformers/bulk/assign-warehouse`,

    // Maintenance
    MAINTENANCE_RECORDS: (id: string) => `${API_V1}/admin/transformers/${id}/maintenance`,
    CREATE_MAINTENANCE: (id: string) => `${API_V1}/admin/transformers/${id}/maintenance`,
    UPDATE_MAINTENANCE: (id: string, recordId: string) => `${API_V1}/admin/transformers/${id}/maintenance/${recordId}`,
    DELETE_MAINTENANCE: (id: string, recordId: string) => `${API_V1}/admin/transformers/${id}/maintenance/${recordId}`,

    // Energy Readings
    ENERGY_READINGS: (id: string) => `${API_V1}/admin/transformers/${id}/energy-readings`,
    ADD_ENERGY_READING: (id: string) => `${API_V1}/admin/transformers/${id}/energy-readings`,
    DELETE_ENERGY_READING: (id: string, readingId: string) => `${API_V1}/admin/transformers/${id}/energy-readings/${readingId}`,

    // Failure Reports
    FAILURE_REPORTS: (id: string) => `${API_V1}/admin/transformers/${id}/failure-reports`,
    CREATE_FAILURE_REPORT: (id: string) => `${API_V1}/admin/transformers/${id}/failure-reports`,
    UPDATE_FAILURE_REPORT: (id: string, reportId: string) => `${API_V1}/admin/transformers/${id}/failure-reports/${reportId}`,
    DELETE_FAILURE_REPORT: (id: string, reportId: string) => `${API_V1}/admin/transformers/${id}/failure-reports/${reportId}`,

    // Spare Parts
    SPARE_PARTS: (id: string) => `${API_V1}/admin/transformers/${id}/spare-parts`,
    ADD_SPARE_PART: (id: string) => `${API_V1}/admin/transformers/${id}/spare-parts`,
    UPDATE_SPARE_PART: (id: string, partId: string) => `${API_V1}/admin/transformers/${id}/spare-parts/${partId}`,
    DELETE_SPARE_PART: (id: string, partId: string) => `${API_V1}/admin/transformers/${id}/spare-parts/${partId}`,

    // Indents
    INDENTS: (id: string) => `${API_V1}/admin/transformers/${id}/indents`,
    CREATE_INDENT: (id: string) => `${API_V1}/admin/transformers/${id}/indents`,
    UPDATE_INDENT: (id: string, indentId: string) => `${API_V1}/admin/transformers/${id}/indents/${indentId}`,
    DELETE_INDENT: (id: string, indentId: string) => `${API_V1}/admin/transformers/${id}/indents/${indentId}`,
    APPROVE_INDENT: (id: string, indentId: string) => `${API_V1}/admin/transformers/${id}/indents/${indentId}/approve`,
    REJECT_INDENT: (id: string, indentId: string) => `${API_V1}/admin/transformers/${id}/indents/${indentId}/reject`,

    // Scrap
    SCRAP_ANALYSIS: (id: string) => `${API_V1}/admin/transformers/${id}/scrap-analysis`,
    MARK_SCRAP: (id: string) => `${API_V1}/admin/transformers/${id}/mark-scrap`,

    // History & Timeline
    HISTORY: (id: string) => `${API_V1}/admin/transformers/${id}/history`,
    TIMELINE: (id: string) => `${API_V1}/admin/transformers/${id}/timeline`,

    // Documents & Attachments
    DOCUMENTS: (id: string) => `${API_V1}/admin/transformers/${id}/documents`,
    UPLOAD_DOCUMENT: (id: string) => `${API_V1}/admin/transformers/${id}/documents`,
    DELETE_DOCUMENT: (id: string, docId: string) => `${API_V1}/admin/transformers/${id}/documents/${docId}`,

    TASKS_BY_TRANSFOMARCE: (id: string) => `${API_V1}/admin/transformers/${id}/tasks`,
    TASKS_STATS_BY_TRANSFOMARCE: (id: string) => `${API_V1}/admin/transformers/${id}/tasks/stats`
  },

  // ============================================
  // Feeders
  // ============================================
  FEEDERS: {
    LIST: `${API_V1}/feeders`,
    ALL: `${API_V1}/feeders/all`,
    GET: (id: string) => `${API_V1}/feeders/${id}`,
    CREATE: `${API_V1}/feeders`,
    UPDATE: (id: string) => `${API_V1}/feeders/${id}`,
    DELETE: (id: string) => `${API_V1}/feeders/${id}`,
    STATS: `${API_V1}/feeders/stats`,
    BY_DISCOM: (discomId: string) => `${API_V1}/feeders/by-discom/${discomId}`,
    TRANSFORMERS: (id: string) => `${API_V1}/feeders/${id}/transformers`,
  },

  // ============================================
  // Discoms
  // ============================================
  DISCOMS: {
    LIST: `${API_V1}/discoms`,
    ALL: `${API_V1}/discoms/all`,
    GET: (id: string) => `${API_V1}/discoms/${id}`,
    CREATE: `${API_V1}/discoms`,
    UPDATE: (id: string) => `${API_V1}/discoms/${id}`,
    DELETE: (id: string) => `${API_V1}/discoms/${id}`,
    STATS: `${API_V1}/discoms/stats`,
    FEEDERS: (id: string) => `${API_V1}/discoms/${id}/feeders`,
    TRANSFORMERS: (id: string) => `${API_V1}/discoms/${id}/transformers`,
  },

  // ============================================
  // Warehouses / Stores
  // ============================================
  WAREHOUSES: {
    LIST: `${API_V1}/warehouses`,
    ALL: `${API_V1}/warehouses/all`,
    GET: (id: string) => `${API_V1}/warehouses/${id}`,
    CREATE: `${API_V1}/warehouses`,
    UPDATE: (id: string) => `${API_V1}/warehouses/${id}`,
    DELETE: (id: string) => `${API_V1}/warehouses/${id}`,
    STATS: `${API_V1}/warehouses/stats`,
    INVENTORY: (id: string) => `${API_V1}/warehouses/${id}/inventory`,
    TRANSFORMERS: (id: string) => `${API_V1}/warehouses/${id}/transformers`,
  },

  // ============================================
  // Tasks
  // ============================================
  TASKS: {
    LIST: `${API_V1}/tasks`,
    GET: (id: string) => `${API_V1}/tasks/${id}`,
    CREATE: `${API_V1}/tasks`,
    UPDATE: (id: string) => `${API_V1}/tasks/${id}`,
    DELETE: (id: string) => `${API_V1}/tasks/${id}`,
    UPDATE_STATUS: (id: string) => `${API_V1}/tasks/${id}/status`,
    STATS: `${API_V1}/tasks/stats`,
    HEALTH_REPORT: (id: string) => `${API_V1}/tasks/${id}/health-report`,
    ASSIGN: (id: string) => `${API_V1}/tasks/${id}/assign`,
    MY_TASKS: `${API_V1}/tasks/my-tasks`,
  },

  // ============================================
  // Spare Parts / Inventory
  // ============================================
  SPARE_PARTS: {
    LIST: `${API_V1}/spare-parts`,
    ALL: `${API_V1}/spare-parts/all`,
    GET: (id: string) => `${API_V1}/spare-parts/${id}`,
    CREATE: `${API_V1}/spare-parts`,
    UPDATE: (id: string) => `${API_V1}/spare-parts/${id}`,
    DELETE: (id: string) => `${API_V1}/spare-parts/${id}`,
    STATS: `${API_V1}/spare-parts/stats`,
    LOW_STOCK: `${API_V1}/spare-parts/low-stock`,
    CATEGORIES: `${API_V1}/spare-parts/categories`,
  },

  // ============================================
  // Reports
  // ============================================
  REPORTS: {
    DASHBOARD: `${API_V1}/reports/dashboard`,
    TRANSFORMERS: `${API_V1}/reports/transformers`,
    MAINTENANCE: `${API_V1}/reports/maintenance`,
    FAILURES: `${API_V1}/reports/failures`,
    ENERGY: `${API_V1}/reports/energy`,
    INVENTORY: `${API_V1}/reports/inventory`,
    EXPORT: (type: string) => `${API_V1}/reports/${type}/export`,
  },

  // ============================================
  // Notifications
  // ============================================
  NOTIFICATIONS: {
    LIST: `${API_V1}/notifications`,
    GET: (id: string) => `${API_V1}/notifications/${id}`,
    MARK_READ: (id: string) => `${API_V1}/notifications/${id}/read`,
    MARK_ALL_READ: `${API_V1}/notifications/read-all`,
    DELETE: (id: string) => `${API_V1}/notifications/${id}`,
    SETTINGS: `${API_V1}/notifications/settings`,
    UPDATE_SETTINGS: `${API_V1}/notifications/settings`,
  },

  // ============================================
  // Settings
  // ============================================
  SETTINGS: {
    GET: `${API_V1}/settings`,
    UPDATE: `${API_V1}/settings`,
    GENERAL: `${API_V1}/settings/general`,
    NOTIFICATIONS: `${API_V1}/settings/notifications`,
    SECURITY: `${API_V1}/settings/security`,
  },

  // ============================================
  // Audit Logs
  // ============================================
  AUDIT_LOGS: {
    LIST: `${API_V1}/audit-logs`,
    GET: (id: string) => `${API_V1}/audit-logs/${id}`,
    BY_ENTITY: (entityType: string, entityId: string) => `${API_V1}/audit-logs/${entityType}/${entityId}`,
    EXPORT: `${API_V1}/audit-logs/export`,
  },

  // ============================================
  // File Uploads
  // ============================================
  UPLOADS: {
    SINGLE: `${API_V1}/uploads`,
    MULTIPLE: `${API_V1}/uploads/multiple`,
    DELETE: (id: string) => `${API_V1}/uploads/${id}`,
    GET: (id: string) => `${API_V1}/uploads/${id}`,
  },

  // ============================================
  // Dashboard
  // ============================================
  DASHBOARD: {
    STATS: `${API_V1}/dashboard/stats`,
    RECENT_ACTIVITIES: `${API_V1}/dashboard/recent-activities`,
    ALERTS: `${API_V1}/dashboard/alerts`,
    CHARTS: `${API_V1}/dashboard/charts`,
    WIDGETS: `${API_V1}/dashboard/widgets`,
  },

  DROPDOWNS: {
    USERS: API_V1 + "/admin/hierarchy/zones/dd",
    DISOCMS: API_V1 + "/admin/hierarchy/zones/dd",
    ZONES: API_V1 + "/admin/hierarchy/zones/dd",
    CIRCLES: API_V1 + "/admin/hierarchy/circles/dd",
    DIVISIONS: API_V1 + "/admin/hierarchy/divisions/dd",
    SUB_DIVISIONS: API_V1 + "/admin/hierarchy/subdivisions/dd",
    FEEDERS: API_V1 + "/admin/hierarchy/feeders/dd",
  }

} as const;

// ============================================
// Public Endpoints (No Auth Required)
// ============================================
export const PUBLIC_ENDPOINTS = [
  API_ENDPOINTS.AUTH.LOGIN,
  API_ENDPOINTS.AUTH.REGISTER,
  API_ENDPOINTS.AUTH.REFRESH,
  API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
  API_ENDPOINTS.AUTH.RESET_PASSWORD,
  API_ENDPOINTS.AUTH.VERIFY_EMAIL,
];

// ============================================
// Endpoint Type Helpers
// ============================================
export type ApiEndpoints = typeof API_ENDPOINTS;
export type AuthEndpoints = typeof API_ENDPOINTS.AUTH;
export type TransformerEndpoints = typeof API_ENDPOINTS.TRANSFORMERS;
export type FeederEndpoints = typeof API_ENDPOINTS.FEEDERS;
export type DiscomEndpoints = typeof API_ENDPOINTS.DISCOMS;
export type WarehouseEndpoints = typeof API_ENDPOINTS.WAREHOUSES;

// ============================================
// Helper function to check if endpoint is public
// ============================================
export const isPublicEndpoint = (url: string): boolean => {
  return PUBLIC_ENDPOINTS.some(endpoint => url.includes(endpoint));
};

// ============================================
// Helper to build URL with query params
// ============================================
export const buildUrl = (
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>
): string => {
  if (!params) return endpoint;

  const filteredParams = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');

  return filteredParams ? `${endpoint}?${filteredParams}` : endpoint;
};

export default API_ENDPOINTS;