// cypress/support/constants.ts

// ============================================================================
// ROUTES
// ============================================================================

export const ROUTES = {
  // Users
  USERS: '/admin/users',
  USER_DETAIL: (id: string) => `/admin/users/${id}`,
  
  // Staff
  STAFF: '/staff',
  STAFF_DETAIL: (id: string) => `/staff/${id}`,
  STAFF_PERFORMANCE: '/staff/performance',
} as const;

// ============================================================================
// API ENDPOINTS
// ============================================================================

export const API_ENDPOINTS = {
  // Users
  USERS_LIST: '/api/v1/admin/users*',
  USERS_STATS: '/api/v1/admin/users/stats*',
  USER_BY_ID: '/api/v1/admin/users/*',
  USER_CREATE: '/api/v1/admin/users',
  USER_UPDATE: '/api/v1/admin/users/*',
  USER_DELETE: '/api/v1/admin/users/*',
  USER_STATUS: '/api/v1/admin/users/*/status',
  USER_RESET_PASSWORD: '/api/v1/admin/users/*/reset-password',
  
  // Staff
  STAFF_LIST: '/api/v1/admin/staff*',
  STAFF_STATS: '/api/v1/admin/staff/stats*',
  STAFF_ZONES: '/api/v1/admin/staff/zones*',
  STAFF_BY_ID: '/api/v1/admin/staff/*',
  STAFF_OVERVIEW: '/api/v1/admin/staff/*/overview*',
  STAFF_AREAS: '/api/v1/admin/staff/*/assigned-areas*',
  STAFF_HISTORY: '/api/v1/admin/staff/*/task-history*',
  STAFF_ACHIEVEMENTS: '/api/v1/admin/staff/*/achievements*',
  STAFF_ACTIVITY: '/api/v1/admin/staff/*/activity-log*',
  STAFF_PERFORMANCE: '/api/v1/admin/staff/performance*',
} as const;

// ============================================================================
// TEST IDS - USERS PAGE
// ============================================================================

export const USERS_PAGE = {
  // Page
  PAGE: 'users-page',
  HEADER: 'users-header',
  TITLE: 'users-page-title',
  SUBTITLE: 'users-page-subtitle',
  
  // Buttons
  EXPORT_BTN: 'export-users-btn',
  CREATE_BTN: 'create-user-btn',
  EMPTY_CREATE_BTN: 'empty-state-create-user-btn',
  
  // Stats
  STATS_CARDS: 'user-stats-cards',
  STATS_SKELETON: 'user-stats-skeleton',
  STAT_TOTAL: 'stat-total-users',
  STAT_TOTAL_VALUE: 'stat-total-users-value',
  STAT_ACTIVE: 'stat-active-users',
  STAT_ACTIVE_VALUE: 'stat-active-users-value',
  STAT_INACTIVE: 'stat-inactive-users',
  STAT_INACTIVE_VALUE: 'stat-inactive-users-value',
  STAT_SUSPENDED: 'stat-suspended-users',
  STAT_SUSPENDED_VALUE: 'stat-suspended-users-value',
  
  // Filters
  FILTERS: 'user-filters',
  SEARCH_INPUT: 'user-search-input',
  ROLE_FILTER: 'user-role-filter',
  STATUS_FILTER: 'user-status-filter',
  FILTERS_RESET: 'user-filters-reset',
  
  // Empty State
  EMPTY_STATE: 'users-empty-state',
} as const;

// ============================================================================
// TEST IDS - USERS TABLE
// ============================================================================

export const USERS_TABLE = {
  // Table
  TABLE: 'user-management-table',
  SKELETON: 'user-management-skeleton',
  HEADER_ROW: 'user-management-header-row',
  BODY: 'user-management-body',
  EMPTY: 'user-management-empty',
  
  // Cells (dynamic - use functions)
  ROW: (id: string) => `user-management-row-${id}`,
  NAME_CELL: (id: string) => `user-name-cell-${id}`,
  FULLNAME: (id: string) => `user-fullname-${id}`,
  CODE: (id: string) => `user-code-${id}`,
  CONTACT_CELL: (id: string) => `user-contact-cell-${id}`,
  ROLE: (id: string) => `user-role-${id}`,
  LOCATION_CELL: (id: string) => `user-location-cell-${id}`,
  STATUS: (id: string) => `user-status-${id}`,
  LAST_LOGIN: (id: string) => `user-last-login-${id}`,
  ACTIONS: (id: string) => `user-actions-${id}`,
  
  // Action Buttons
  VIEW_BTN: (id: string) => `user-view-btn-${id}`,
  EDIT_BTN: (id: string) => `user-edit-btn-${id}`,
  TOGGLE_STATUS_BTN: (id: string) => `user-toggle-status-btn-${id}`,
  RESET_PASSWORD_BTN: (id: string) => `user-reset-password-btn-${id}`,
  DELETE_BTN: (id: string) => `user-delete-btn-${id}`,
  
  // Avatar
  AVATAR: (id: string) => `user-avatar-${id}`,
  
  // Pagination
  PAGINATION: 'user-management-pagination',
  PAGE_SIZE: 'user-management-page-size',
  PAGE_INFO: 'user-management-page-info',
  PREV_BTN: 'user-management-prev-btn',
  NEXT_BTN: 'user-management-next-btn',
  
  // Select All
  SELECT_ALL: 'user-management-select-all',
  SELECT_ROW: (id: string) => `user-management-select-${id}`,
} as const;

// ============================================================================
// TEST IDS - USER MODALS
// ============================================================================

export const USER_MODALS = {
  // Create/Edit Modal
  CREATE_EDIT_MODAL: 'create-edit-user-modal',
  MODAL_TITLE: 'modal-title',
  NAME_INPUT: 'user-name-input',
  EMAIL_INPUT: 'user-email-input',
  PHONE_INPUT: 'user-phone-input',
  PASSWORD_INPUT: 'user-password-input',
  TOGGLE_PASSWORD: 'toggle-password-visibility',
  ROLE_SELECT: 'user-role-select',
  STATUS_SELECT: 'user-status-select',
  CANCEL_BTN: 'cancel-user-btn',
  SAVE_BTN: 'save-user-btn',
  
  // Role Select Options
  ROLE_OPTION: (role: string) => `role-select-${role}`,
  
  // Status Select Options
  STATUS_OPTION: (status: string) => `status-select-${status}`,
  
  // Errors
  NAME_ERROR: 'name-error',
  EMAIL_ERROR: 'email-error',
  PHONE_ERROR: 'phone-error',
  PASSWORD_ERROR: 'password-error',
  
  // Delete Modal
  DELETE_MODAL: 'delete-user-modal',
  DELETE_TITLE: 'delete-modal-title',
  DELETE_DESCRIPTION: 'delete-modal-description',
  CANCEL_DELETE_BTN: 'cancel-delete-btn',
  CONFIRM_DELETE_BTN: 'confirm-delete-btn',
  
  // Reset Password Modal
  RESET_PASSWORD_MODAL: 'reset-password-modal',
  RESET_TITLE: 'reset-password-modal-title',
  RESET_DESCRIPTION: 'reset-password-modal-description',
  CANCEL_RESET_BTN: 'cancel-reset-password-btn',
  CONFIRM_RESET_BTN: 'confirm-reset-password-btn',
  RESET_RESULT: 'reset-password-result',
  CLOSE_RESET_BTN: 'close-reset-password-btn',
} as const;

// ============================================================================
// TEST IDS - STAFF PAGE
// ============================================================================

export const STAFF_PAGE = {
  // Page
  PAGE: 'staff-page',
  HEADER: 'staff-header',
  
  // Stats
  STATS_CARDS: 'staff-stats-cards',
  STATS_SKELETON: 'staff-stats-skeleton',
  STAT_TOTAL: 'stat-total-staff',
  STAT_TOTAL_VALUE: 'stat-total-staff-value',
  STAT_ONLINE: 'stat-online-staff',
  STAT_ONLINE_VALUE: 'stat-online-staff-value',
  STAT_ON_TASK: 'stat-on-task-staff',
  STAT_ON_TASK_VALUE: 'stat-on-task-staff-value',
  STAT_OFFLINE: 'stat-offline-staff',
  STAT_OFFLINE_VALUE: 'stat-offline-staff-value',
  
  // Filters
  FILTERS: 'staff-filters',
  SEARCH_INPUT: 'staff-search-input',
  ZONE_FILTER: 'staff-zone-filter',
  STATUS_FILTER: 'staff-status-filter',
  FILTERS_RESET: 'staff-filters-reset',
  VIEW_MODE_TABLE: 'view-mode-table',
  VIEW_MODE_CARD: 'view-mode-card',
  
  // Empty State
  EMPTY_STATE: 'staff-empty-state',
  
  // Card Grid
  CARDS_GRID: 'staff-cards-grid',
} as const;

// ============================================================================
// TEST IDS - STAFF TABLE
// ============================================================================

export const STAFF_TABLE = {
  // Table
  TABLE: 'staff-management-table',
  SKELETON: 'staff-management-skeleton',
  HEADER_ROW: 'staff-management-header-row',
  BODY: 'staff-management-body',
  EMPTY: 'staff-management-empty',
  
  // Cells (dynamic)
  ROW: (id: string) => `staff-management-row-${id}`,
  NAME_CELL: (id: string) => `staff-name-cell-${id}`,
  FULLNAME: (id: string) => `staff-fullname-${id}`,
  CODE: (id: string) => `staff-code-${id}`,
  ZONE_CELL: (id: string) => `staff-zone-cell-${id}`,
  STATUS: (id: string) => `staff-status-${id}`,
  RATING: (id: string) => `staff-rating-${id}`,
  TASKS: (id: string) => `staff-tasks-${id}`,
  POINTS_CELL: (id: string) => `staff-points-cell-${id}`,
  ACTIONS: (id: string) => `staff-actions-${id}`,
  
  // Action Buttons
  VIEW_BTN: (id: string) => `staff-view-btn-${id}`,
  ASSIGN_BTN: (id: string) => `staff-assign-btn-${id}`,
  CONTACT_BTN: (id: string) => `staff-contact-btn-${id}`,
} as const;

// ============================================================================
// TEST IDS - STAFF CARD
// ============================================================================

export const STAFF_CARD = {
  CARD: (id: string) => `staff-card-${id}`,
  NAME: (id: string) => `staff-card-name-${id}`,
  CODE: (id: string) => `staff-card-code-${id}`,
  STATUS: (id: string) => `staff-card-status-${id}`,
  ZONE: (id: string) => `staff-card-zone-${id}`,
  RATING: (id: string) => `staff-card-rating-${id}`,
  LEVEL: (id: string) => `staff-card-level-${id}`,
  TASKS_MONTH: (id: string) => `staff-card-tasks-month-${id}`,
  TASKS_TOTAL: (id: string) => `staff-card-tasks-total-${id}`,
  POINTS: (id: string) => `staff-card-points-${id}`,
  ASSIGN_BTN: (id: string) => `staff-card-assign-btn-${id}`,
  CONTACT_BTN: (id: string) => `staff-card-contact-btn-${id}`,
} as const;

// ============================================================================
// TEST IDS - STAFF DETAIL PAGE
// ============================================================================

export const STAFF_DETAIL = {
  // Page
  PAGE: 'staff-detail-page',
  LOADING: 'staff-detail-loading',
  ERROR: 'staff-detail-error',
  BACK_BTN: 'back-to-staff-btn',
  
  // Header
  HEADER: 'staff-detail-header',
  HEADER_SKELETON: 'staff-detail-header-skeleton',
  AVATAR: 'staff-detail-avatar',
  NAME: 'staff-detail-name',
  CODE: 'staff-detail-code',
  STATUS: 'staff-detail-status',
  META: 'staff-detail-meta',
  LOCATION: 'staff-detail-location',
  STATS: 'staff-detail-stats',
  ASSIGN_BTN: 'staff-detail-assign-btn',
  CONTACT_BTN: 'staff-detail-contact-btn',
  
  // Tabs
  TABS: 'staff-detail-tabs',
  TABS_LIST: 'staff-tabs-list',
  TAB_OVERVIEW: 'tab-overview',
  TAB_AREAS: 'tab-areas',
  TAB_HISTORY: 'tab-history',
  TAB_ACHIEVEMENTS: 'tab-achievements',
  TAB_ACTIVITY: 'tab-activity',
  
  // Overview Tab
  OVERVIEW_CONTENT: 'staff-overview-content',
  OVERVIEW_SKELETON: 'staff-overview-skeleton',
  OVERVIEW_EMPTY: 'staff-overview-empty',
  KPI_TASKS_MONTH: 'kpi-tasks-month',
  KPI_AVG_TIME: 'kpi-avg-time',
  KPI_OVERDUE_RATE: 'kpi-overdue-rate',
  KPI_INCIDENTS: 'kpi-incidents',
  
  // Areas Tab
  AREAS_CONTENT: 'staff-areas-content',
  AREAS_SKELETON: 'staff-areas-skeleton',
  AREAS_EMPTY: 'staff-areas-empty',
  ASSIGNED_AREA: (idx: number) => `assigned-area-${idx}`,
  AREA_TYPE: (idx: number) => `area-type-${idx}`,
  AREA_NAME: (idx: number) => `area-name-${idx}`,
  AREA_STATUS: (idx: number) => `area-status-${idx}`,
  
  // History Tab
  HISTORY_CONTENT: 'staff-history-content',
  HISTORY_SKELETON: 'staff-history-skeleton',
  HISTORY_EMPTY: 'staff-history-empty',
  TASK_HISTORY: (id: string) => `task-history-${id}`,
  TASK_TITLE: (id: string) => `task-title-${id}`,
  TASK_ASSET: (id: string) => `task-asset-${id}`,
  TASK_TYPE: (id: string) => `task-type-${id}`,
  TASK_STATUS: (id: string) => `task-status-${id}`,
  TASK_DATE: (id: string) => `task-date-${id}`,
  
  // Achievements Tab
  ACHIEVEMENTS_CONTENT: 'staff-achievements-content',
  ACHIEVEMENTS_SKELETON: 'staff-achievements-skeleton',
  ACHIEVEMENT: (id: string) => `achievement-${id}`,
  ACHIEVEMENT_ICON: (id: string) => `achievement-icon-${id}`,
  ACHIEVEMENT_NAME: (id: string) => `achievement-name-${id}`,
  ACHIEVEMENT_DESC: (id: string) => `achievement-desc-${id}`,
  ACHIEVEMENT_STATUS: (id: string) => `achievement-status-${id}`,
  ACHIEVEMENT_POINTS: (id: string) => `achievement-points-${id}`,
  ACHIEVEMENTS_SUMMARY: 'achievements-summary',
  SUMMARY_POINTS: 'summary-points',
  SUMMARY_LEVEL: 'summary-level',
  SUMMARY_RANK: 'summary-rank',
  
  // Activity Tab
  ACTIVITY_CONTENT: 'staff-activity-content',
  ACTIVITY_SKELETON: 'staff-activity-skeleton',
  ACTIVITY_EMPTY: 'staff-activity-empty',
  ACTIVITY_LOG: (id: string) => `activity-log-${id}`,
  LOG_ACTION: (id: string) => `log-action-${id}`,
  LOG_MODULE: (id: string) => `log-module-${id}`,
  LOG_DETAILS: (id: string) => `log-details-${id}`,
  LOG_TIMESTAMP: (id: string) => `log-timestamp-${id}`,
} as const;

// ============================================================================
// TEST IDS - STAFF PERFORMANCE PAGE
// ============================================================================

export const STAFF_PERFORMANCE = {
  PAGE: 'staff-performance-page',
  HEADER: 'performance-header',
  FILTERS: 'performance-filters',
  PERIOD_FILTER: 'period-filter',
  ZONE_FILTER: 'zone-filter',
  CHARTS: 'performance-charts',
  CHARTS_SKELETON: 'performance-charts-skeleton',
  UTILIZATION_CHART: 'utilization-chart',
  COMPLETION_RATE_CHART: 'completion-rate-chart',
  COMPLETION_RATE: (idx: number) => `completion-rate-${idx}`,
  COMPARISON_TABLE: 'comparison-table',
  COMPARISON_SKELETON: 'comparison-table-skeleton',
  COMPARISON_ROW: (id: string) => `comparison-row-${id}`,
  COMPARISON_NAME: (id: string) => `comparison-name-${id}`,
  COMPARISON_TASKS: (id: string) => `comparison-tasks-${id}`,
  COMPARISON_AVG_TIME: (id: string) => `comparison-avg-time-${id}`,
  COMPARISON_OVERDUE: (id: string) => `comparison-overdue-${id}`,
  COMPARISON_RATING: (id: string) => `comparison-rating-${id}`,
  COMPARISON_POINTS: (id: string) => `comparison-points-${id}`,
  EMPTY_STATE: 'performance-empty-state',
} as const;

// ============================================================================
// FILTER OPTIONS
// ============================================================================

export const FILTER_OPTIONS = {
  ZONES: {
    ALL: 'zone-option-all',
    OPTION: (id: string) => `zone-option-${id}`,
  },
  STATUS: {
    ALL: 'status-option-all',
    ACTIVE: 'status-option-active',
    INACTIVE: 'status-option-inactive',
    SUSPENDED: 'status-option-suspended',
    ONLINE: 'status-option-online',
    ON_TASK: 'status-option-on_task',
    OFFLINE: 'status-option-offline',
  },
  ROLE: {
    ALL: 'role-option-all',
    OPTION: (role: string) => `role-option-${role}`,
  },
  PERIOD: {
    WEEK: 'period-option-week',
    MONTH: 'period-option-month',
    QUARTER: 'period-option-quarter',
  },
} as const;

// ============================================================================
// TEST DATA
// ============================================================================

export const TEST_DATA = {
  USERS: {
    VALID_USER: {
      name: 'Test User',
      email: 'test.user@example.com',
      phone: '9876543210',
      password: 'Test@123456',
      role: 'field_engineer',
      status: 'active',
    },
    INVALID_EMAIL: 'invalid-email',
    INVALID_PHONE: '12345',
    SHORT_PASSWORD: '123',
    SEARCH_TERM: 'Amit',
    USER_ID: '1',
  },
  STAFF: {
    STAFF_ID: '1',
    SEARCH_TERM: 'Amit',
    ZONE_ID: 'zone-1',
  },
} as const;

// ============================================================================
// TIMEOUTS
// ============================================================================

export const TIMEOUTS = {
  SHORT: 1000,
  MEDIUM: 3000,
  LONG: 5000,
  API: 10000,
} as const;

// ============================================================================
// MESSAGES
// ============================================================================

export const MESSAGES = {
  // Success
  USER_CREATED: 'User created successfully',
  USER_UPDATED: 'User updated successfully',
  USER_DELETED: 'User deleted successfully',
  PASSWORD_RESET_SENT: 'Password reset email sent',
  
  // Empty States
  NO_USERS_FOUND: 'No users found',
  NO_STAFF_FOUND: 'No staff found',
  NO_DATA_AVAILABLE: 'No data available',
  
  // Errors
  FETCH_FAILED: 'Failed to load',
  NETWORK_ERROR: 'Network error',
} as const;