// cypress/support/commands.ts

import {
  USERS_PAGE,
  USERS_TABLE,
  USER_MODALS,
  STAFF_PAGE,
  STAFF_TABLE,
  STAFF_CARD,
  STAFF_DETAIL,
  API_ENDPOINTS,
  ROUTES,
  TIMEOUTS,
} from './constants';
import * as helpers from './helpers';

// ============================================================================
// EXTEND CYPRESS CHAINABLE
// ============================================================================

declare global {
  namespace Cypress {
    interface Chainable {
      // Generic helpers
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      getByTestIdWithTimeout(testId: string, timeout?: number): Chainable<JQuery<HTMLElement>>;
      clickTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      typeInTestId(testId: string, text: string): Chainable<JQuery<HTMLElement>>;
      assertTestIdVisible(testId: string): Chainable<JQuery<HTMLElement>>;
      assertTestIdContains(testId: string, text: string): Chainable<JQuery<HTMLElement>>;
      
      // Navigation
      visitUsersPage(): Chainable<void>;
      visitStaffPage(): Chainable<void>;
      visitStaffDetailPage(staffId: string): Chainable<void>;
      visitStaffPerformancePage(): Chainable<void>;
      
      // API Mocking
      mockUsersApi(users?: any[], stats?: any): Chainable<void>;
      mockStaffApi(staff?: any[], stats?: any): Chainable<void>;
      mockStaffDetailApi(staffId: string): Chainable<void>;
      
      // User Actions
      openCreateUserModal(): Chainable<void>;
      openEditUserModal(userId: string): Chainable<void>;
      openDeleteUserModal(userId: string): Chainable<void>;
      openResetPasswordModal(userId: string): Chainable<void>;
      fillUserForm(data: {
        name?: string;
        email?: string;
        phone?: string;
        password?: string;
        role?: string;
        status?: string;
      }): Chainable<void>;
      submitUserForm(): Chainable<void>;
      
      // Staff Actions
      switchToCardView(): Chainable<void>;
      switchToTableView(): Chainable<void>;
      clickStaffTab(tab: 'overview' | 'areas' | 'history' | 'achievements' | 'activity'): Chainable<void>;
      
      // Filters
      searchUsers(query: string): Chainable<void>;
      filterByRole(role: string): Chainable<void>;
      filterByStatus(status: string): Chainable<void>;
      searchStaff(query: string): Chainable<void>;
      filterByZone(zone: string): Chainable<void>;
      filterByOnlineStatus(status: string): Chainable<void>;
      resetFilters(): Chainable<void>;
      
      // Assertions
      assertUserInTable(userId: string, name: string): Chainable<void>;
      assertStaffInTable(staffId: string, name: string): Chainable<void>;
      assertStaffCard(staffId: string, name: string): Chainable<void>;
      assertStatsValues(stats: { total?: number; active?: number; inactive?: number; suspended?: number }): Chainable<void>;
      assertEmptyState(testId: string): Chainable<void>;
      assertModalOpen(modalTestId: string): Chainable<void>;
      assertModalClosed(modalTestId: string): Chainable<void>;
    }
  }
}

// ============================================================================
// GENERIC HELPERS
// ============================================================================

Cypress.Commands.add('getByTestId', (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`);
});

Cypress.Commands.add('getByTestIdWithTimeout', (testId: string, timeout = TIMEOUTS.MEDIUM) => {
  return cy.get(`[data-testid="${testId}"]`, { timeout });
});

Cypress.Commands.add('clickTestId', (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).click();
});

Cypress.Commands.add('typeInTestId', (testId: string, text: string) => {
  return cy.get(`[data-testid="${testId}"]`).clear().type(text);
});

Cypress.Commands.add('assertTestIdVisible', (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('be.visible');
});

Cypress.Commands.add('assertTestIdContains', (testId: string, text: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('contain', text);
});

// ============================================================================
// NAVIGATION
// ============================================================================

Cypress.Commands.add('visitUsersPage', () => {
  cy.visit(ROUTES.USERS);
  cy.getByTestId(USERS_PAGE.PAGE).should('be.visible');
});

Cypress.Commands.add('visitStaffPage', () => {
  cy.visit(ROUTES.STAFF);
  cy.getByTestId(STAFF_PAGE.PAGE).should('be.visible');
});

Cypress.Commands.add('visitStaffDetailPage', (staffId: string) => {
  cy.visit(ROUTES.STAFF_DETAIL(staffId));
  cy.getByTestIdWithTimeout(STAFF_DETAIL.PAGE, TIMEOUTS.LONG).should('be.visible');
});

Cypress.Commands.add('visitStaffPerformancePage', () => {
  cy.visit(ROUTES.STAFF_PERFORMANCE);
});

// ============================================================================
// API MOCKING
// ============================================================================

Cypress.Commands.add('mockUsersApi', (users = [], stats = null) => {
  // Mock users list
  cy.intercept('GET', API_ENDPOINTS.USERS_LIST, {
    statusCode: 200,
    body: {
      success: true,
      data: {
        data: users,
        pagination: {
          page: 1,
          items_per_page: 10,
          total_records: users.length,
          total_pages: Math.ceil(users.length / 10),
        },
      },
      message: 'Users fetched successfully',
    },
  }).as('getUsers');

  // Mock stats
  cy.intercept('GET', API_ENDPOINTS.USERS_STATS, {
    statusCode: 200,
    body: {
      success: true,
      data: stats || {
        total: users.length,
        active: users.filter((u: any) => u.status === 'active').length,
        inactive: users.filter((u: any) => u.status === 'inactive').length,
        suspended: users.filter((u: any) => u.status === 'suspended').length,
      },
      message: 'Stats fetched successfully',
    },
  }).as('getUserStats');
});

Cypress.Commands.add('mockStaffApi', (staff = [], stats = null) => {
  // Mock staff list
  cy.intercept('GET', API_ENDPOINTS.STAFF_LIST, {
    statusCode: 200,
    body: {
      success: true,
      data: {
        data: staff,
        pagination: {
          page: 1,
          items_per_page: 10,
          total_records: staff.length,
          total_pages: Math.ceil(staff.length / 10),
        },
      },
      message: 'Staff fetched successfully',
    },
  }).as('getStaff');

  // Mock stats
  cy.intercept('GET', API_ENDPOINTS.STAFF_STATS, {
    statusCode: 200,
    body: {
      success: true,
      data: stats || {
        total: staff.length,
        online: staff.filter((s: any) => s.onlineStatus === 'online').length,
        onTask: staff.filter((s: any) => s.onlineStatus === 'on_task').length,
        offline: staff.filter((s: any) => s.onlineStatus === 'offline').length,
      },
      message: 'Stats fetched successfully',
    },
  }).as('getStaffStats');

  // Mock zones
  cy.intercept('GET', API_ENDPOINTS.STAFF_ZONES, {
    statusCode: 200,
    body: {
      success: true,
      data: [
        { id: 'zone-1', name: 'North Zone' },
        { id: 'zone-2', name: 'South Zone' },
        { id: 'zone-3', name: 'East Zone' },
        { id: 'zone-4', name: 'West Zone' },
      ],
      message: 'Zones fetched successfully',
    },
  }).as('getZones');
});

Cypress.Commands.add('mockStaffDetailApi', (staffId: string) => {
  // Mock staff detail
  cy.intercept('GET', `${API_ENDPOINTS.STAFF_BY_ID.replace('*', staffId)}`, {
    statusCode: 200,
    body: {
      success: true,
      data: {
        _id: staffId,
        name: 'Test Staff',
        employeeCode: 'ENG-001',
        phone: '9876543210',
        role: 'Field Engineer',
        zoneId: 'zone-1',
        zoneName: 'North Zone',
        circleName: 'Test Circle',
        onlineStatus: 'online',
        rating: 4.8,
        points: 2450,
        tasksDoneLifetime: 156,
        tasksDoneThisMonth: 12,
        rank: 3,
      },
      message: 'Staff fetched successfully',
    },
  }).as('getStaffDetail');

  // Mock overview
  cy.intercept('GET', API_ENDPOINTS.STAFF_OVERVIEW.replace('*', staffId), {
    statusCode: 200,
    body: {
      success: true,
      data: {
        tasksThisMonth: 12,
        avgCompletionTime: 3.2,
        overdueRate: 4.5,
        incidentReports: 2,
      },
    },
  }).as('getStaffOverview');

  // Mock areas
  cy.intercept('GET', API_ENDPOINTS.STAFF_AREAS.replace('*', staffId), {
    statusCode: 200,
    body: {
      success: true,
      data: [
        { type: 'Zone', name: 'North Zone', status: 'Active' },
        { type: 'Circle', name: 'Test Circle', status: 'Active' },
      ],
    },
  }).as('getStaffAreas');

  // Mock history
  cy.intercept('GET', API_ENDPOINTS.STAFF_HISTORY.replace('*', staffId), {
    statusCode: 200,
    body: {
      success: true,
      data: {
        data: [
          { id: '1', title: 'TSK-001', asset: 'TR-001', type: 'Inspection', status: 'completed', date: 'Jan 15, 2024' },
        ],
        pagination: { page: 1, items_per_page: 10, total_records: 1, total_pages: 1 },
      },
    },
  }).as('getStaffHistory');

  // Mock achievements
  cy.intercept('GET', API_ENDPOINTS.STAFF_ACHIEVEMENTS.replace('*', staffId), {
    statusCode: 200,
    body: {
      success: true,
      data: [
        { id: '1', name: 'Speed Demon', description: 'Complete 5 tasks quickly', icon: '⚡', status: 'unlocked', points: 50 },
        { id: '2', name: 'Perfect Week', description: 'Complete all tasks on time', icon: '🏆', status: 'locked' },
      ],
    },
  }).as('getStaffAchievements');

  // Mock activity
  cy.intercept('GET', API_ENDPOINTS.STAFF_ACTIVITY.replace('*', staffId), {
    statusCode: 200,
    body: {
      success: true,
      data: {
        data: [
          { id: '1', action: 'Task Completed', module: 'Tasks', details: 'Completed inspection', timestamp: new Date().toISOString() },
        ],
        pagination: { page: 1, items_per_page: 10, total_records: 1, total_pages: 1 },
      },
    },
  }).as('getStaffActivity');
});

// ============================================================================
// USER ACTIONS
// ============================================================================

Cypress.Commands.add('openCreateUserModal', () => {
  cy.getByTestId(USERS_PAGE.CREATE_BTN).click();
  cy.getByTestId(USER_MODALS.CREATE_EDIT_MODAL).should('be.visible');
});

Cypress.Commands.add('openEditUserModal', (userId: string) => {
  cy.getByTestId(USERS_TABLE.EDIT_BTN(userId)).click();
  cy.getByTestId(USER_MODALS.CREATE_EDIT_MODAL).should('be.visible');
});

Cypress.Commands.add('openDeleteUserModal', (userId: string) => {
  cy.getByTestId(USERS_TABLE.DELETE_BTN(userId)).click();
  cy.getByTestId(USER_MODALS.DELETE_MODAL).should('be.visible');
});

Cypress.Commands.add('openResetPasswordModal', (userId: string) => {
  cy.getByTestId(USERS_TABLE.RESET_PASSWORD_BTN(userId)).click();
  cy.getByTestId(USER_MODALS.RESET_PASSWORD_MODAL).should('be.visible');
});

Cypress.Commands.add('fillUserForm', (data) => {
  if (data.name) {
    cy.getByTestId(USER_MODALS.NAME_INPUT).clear().type(data.name);
  }
  if (data.email) {
    cy.getByTestId(USER_MODALS.EMAIL_INPUT).clear().type(data.email);
  }
  if (data.phone) {
    cy.getByTestId(USER_MODALS.PHONE_INPUT).clear().type(data.phone);
  }
  if (data.password) {
    cy.getByTestId(USER_MODALS.PASSWORD_INPUT).clear().type(data.password);
  }
  if (data.role) {
    cy.getByTestId(USER_MODALS.ROLE_SELECT).click();
    cy.getByTestId(USER_MODALS.ROLE_OPTION(data.role)).click();
  }
  if (data.status) {
    cy.getByTestId(USER_MODALS.STATUS_SELECT).click();
    cy.getByTestId(USER_MODALS.STATUS_OPTION(data.status)).click();
  }
});

Cypress.Commands.add('submitUserForm', () => {
  cy.getByTestId(USER_MODALS.SAVE_BTN).click();
});

// ============================================================================
// STAFF ACTIONS
// ============================================================================

Cypress.Commands.add('switchToCardView', () => {
  cy.getByTestId(STAFF_PAGE.VIEW_MODE_CARD).click();
  cy.getByTestId(STAFF_PAGE.CARDS_GRID).should('be.visible');
});

Cypress.Commands.add('switchToTableView', () => {
  cy.getByTestId(STAFF_PAGE.VIEW_MODE_TABLE).click();
  cy.getByTestId(STAFF_TABLE.TABLE).should('be.visible');
});

Cypress.Commands.add('clickStaffTab', (tab) => {
  const tabTestIds = {
    overview: STAFF_DETAIL.TAB_OVERVIEW,
    areas: STAFF_DETAIL.TAB_AREAS,
    history: STAFF_DETAIL.TAB_HISTORY,
    achievements: STAFF_DETAIL.TAB_ACHIEVEMENTS,
    activity: STAFF_DETAIL.TAB_ACTIVITY,
  };
  cy.getByTestId(tabTestIds[tab]).click();
});

// ============================================================================
// FILTERS
// ============================================================================

Cypress.Commands.add('searchUsers', (query: string) => {
  cy.getByTestId(USERS_PAGE.SEARCH_INPUT).clear().type(query);
});

Cypress.Commands.add('filterByRole', (role: string) => {
  cy.getByTestId(USERS_PAGE.ROLE_FILTER).click();
  cy.get(`[data-testid="role-option-${role}"]`).click();
});

Cypress.Commands.add('filterByStatus', (status: string) => {
  cy.getByTestId(USERS_PAGE.STATUS_FILTER).click();
  cy.get(`[data-testid="status-option-${status}"]`).click();
});

Cypress.Commands.add('searchStaff', (query: string) => {
  cy.getByTestId(STAFF_PAGE.SEARCH_INPUT).clear().type(query);
});

Cypress.Commands.add('filterByZone', (zone: string) => {
  cy.getByTestId(STAFF_PAGE.ZONE_FILTER).click();
  cy.get(`[data-testid="zone-option-${zone}"]`).click();
});

Cypress.Commands.add('filterByOnlineStatus', (status: string) => {
  cy.getByTestId(STAFF_PAGE.STATUS_FILTER).click();
  cy.get(`[data-testid="status-option-${status}"]`).click();
});

Cypress.Commands.add('resetFilters', () => {
  // Try users reset first
  cy.get('body').then(($body) => {
    if ($body.find(`[data-testid="${USERS_PAGE.FILTERS_RESET}"]`).length) {
      cy.getByTestId(USERS_PAGE.FILTERS_RESET).click();
    } else if ($body.find(`[data-testid="${STAFF_PAGE.FILTERS_RESET}"]`).length) {
      cy.getByTestId(STAFF_PAGE.FILTERS_RESET).click();
    }
  });
});

// ============================================================================
// ASSERTIONS
// ============================================================================

Cypress.Commands.add('assertUserInTable', (userId: string, name: string) => {
  cy.getByTestId(USERS_TABLE.ROW(userId)).should('be.visible');
  cy.getByTestId(USERS_TABLE.FULLNAME(userId)).should('contain', name);
});

Cypress.Commands.add('assertStaffInTable', (staffId: string, name: string) => {
  cy.getByTestId(STAFF_TABLE.ROW(staffId)).should('be.visible');
  cy.getByTestId(STAFF_TABLE.FULLNAME(staffId)).should('contain', name);
});

Cypress.Commands.add('assertStaffCard', (staffId: string, name: string) => {
  cy.getByTestId(STAFF_CARD.CARD(staffId)).should('be.visible');
  cy.getByTestId(STAFF_CARD.NAME(staffId)).should('contain', name);
});

Cypress.Commands.add('assertStatsValues', (stats) => {
  if (stats.total !== undefined) {
    cy.getByTestId(USERS_PAGE.STAT_TOTAL_VALUE).should('contain', stats.total);
  }
  if (stats.active !== undefined) {
    cy.getByTestId(USERS_PAGE.STAT_ACTIVE_VALUE).should('contain', stats.active);
  }
  if (stats.inactive !== undefined) {
    cy.getByTestId(USERS_PAGE.STAT_INACTIVE_VALUE).should('contain', stats.inactive);
  }
  if (stats.suspended !== undefined) {
    cy.getByTestId(USERS_PAGE.STAT_SUSPENDED_VALUE).should('contain', stats.suspended);
  }
});

Cypress.Commands.add('assertEmptyState', (testId: string) => {
  cy.getByTestId(testId).should('be.visible');
});

Cypress.Commands.add('assertModalOpen', (modalTestId: string) => {
  cy.getByTestId(modalTestId).should('be.visible');
});

Cypress.Commands.add('assertModalClosed', (modalTestId: string) => {
  cy.getByTestId(modalTestId).should('not.exist');
});