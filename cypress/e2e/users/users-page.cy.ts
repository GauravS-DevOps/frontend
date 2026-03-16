// cypress/e2e/users/users-page.cy.ts

import {
  USERS_PAGE,
  USERS_TABLE,
  FILTER_OPTIONS,
  TEST_DATA,
  ROUTES,
} from '../../support/constants';

describe('Users Page', () => {
  beforeEach(() => {
    // Load fixtures
    cy.fixture('users.json').as('usersData');

    // Setup API mocks
    cy.get('@usersData').then((data: any) => {
      cy.mockUsersApi(data.users, data.stats);
    });
  });

  describe('Page Load', () => {
    it('should load users page successfully', () => {
      cy.visitUsersPage();
      
      // Verify page elements
      cy.getByTestId(USERS_PAGE.TITLE).should('contain', 'User Management');
      cy.getByTestId(USERS_PAGE.SUBTITLE).should('be.visible');
    });

    it('should display page header with action buttons', () => {
      cy.visitUsersPage();

      cy.getByTestId(USERS_PAGE.EXPORT_BTN).should('be.visible');
      cy.getByTestId(USERS_PAGE.CREATE_BTN).should('be.visible');
    });

    it('should wait for data to load and hide skeleton', () => {
      cy.visitUsersPage();
      
      // Wait for API calls
      cy.wait('@getUsers');
      cy.wait('@getUserStats');

      // Skeleton should be gone
      cy.getByTestId(USERS_PAGE.STATS_SKELETON).should('not.exist');
    });
  });

  describe('Stats Cards', () => {
    it('should display correct stats values', () => {
      cy.visitUsersPage();
      cy.wait('@getUserStats');

      cy.get('@usersData').then((data: any) => {
        cy.assertStatsValues({
          total: data.stats.total,
          active: data.stats.active,
          inactive: data.stats.inactive,
          suspended: data.stats.suspended,
        });
      });
    });

    it('should display all 4 stat cards', () => {
      cy.visitUsersPage();
      cy.wait('@getUserStats');

      cy.getByTestId(USERS_PAGE.STAT_TOTAL).should('be.visible');
      cy.getByTestId(USERS_PAGE.STAT_ACTIVE).should('be.visible');
      cy.getByTestId(USERS_PAGE.STAT_INACTIVE).should('be.visible');
      cy.getByTestId(USERS_PAGE.STAT_SUSPENDED).should('be.visible');
    });
  });

  describe('Users Table', () => {
    beforeEach(() => {
      cy.visitUsersPage();
      cy.wait('@getUsers');
    });

    it('should display users in table', () => {
      cy.get('@usersData').then((data: any) => {
        data.users.forEach((user: any) => {
          cy.assertUserInTable(user._id, user.name);
        });
      });
    });

    it('should display user details correctly', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.getByTestId(USERS_TABLE.FULLNAME(user._id)).should('contain', user.name);
        cy.getByTestId(USERS_TABLE.CODE(user._id)).should('contain', user.code);
        cy.getByTestId(USERS_TABLE.ROLE(user._id)).should('contain', user.roleLabel);
        cy.getByTestId(USERS_TABLE.STATUS(user._id)).should('be.visible');
      });
    });

    it('should display action buttons for each user', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.getByTestId(USERS_TABLE.VIEW_BTN(user._id)).should('be.visible');
        cy.getByTestId(USERS_TABLE.EDIT_BTN(user._id)).should('be.visible');
        cy.getByTestId(USERS_TABLE.TOGGLE_STATUS_BTN(user._id)).should('be.visible');
        cy.getByTestId(USERS_TABLE.RESET_PASSWORD_BTN(user._id)).should('be.visible');
        cy.getByTestId(USERS_TABLE.DELETE_BTN(user._id)).should('be.visible');
      });
    });

    it('should navigate to user detail on view click', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.getByTestId(USERS_TABLE.VIEW_BTN(user._id)).click();
        cy.url().should('include', `/admin/users/${user._id}`);
      });
    });
  });

  describe('Filters', () => {
    beforeEach(() => {
      cy.visitUsersPage();
      cy.wait('@getUsers');
    });

    it('should display filter controls', () => {
      cy.getByTestId(USERS_PAGE.FILTERS).should('be.visible');
      cy.getByTestId(USERS_PAGE.SEARCH_INPUT).should('be.visible');
      cy.getByTestId(USERS_PAGE.ROLE_FILTER).should('be.visible');
      cy.getByTestId(USERS_PAGE.STATUS_FILTER).should('be.visible');
      cy.getByTestId(USERS_PAGE.FILTERS_RESET).should('be.visible');
    });

    it('should filter users by search', () => {
      cy.searchUsers(TEST_DATA.USERS.SEARCH_TERM);
      
      // Should trigger new API call
      cy.wait('@getUsers');
    });

    it('should filter users by role', () => {
      cy.filterByRole('field_engineer');
      
      // Should trigger new API call
      cy.wait('@getUsers');
    });

    it('should filter users by status', () => {
      cy.filterByStatus('active');
      
      // Should trigger new API call
      cy.wait('@getUsers');
    });

    it('should reset filters when reset button clicked', () => {
      // Apply filters first
      cy.searchUsers('test');
      cy.wait('@getUsers');

      // Reset
      cy.resetFilters();
      cy.wait('@getUsers');

      // Search input should be cleared
      cy.getByTestId(USERS_PAGE.SEARCH_INPUT).should('have.value', '');
    });

    it('should disable reset button when no filters applied', () => {
      cy.getByTestId(USERS_PAGE.FILTERS_RESET).should('be.disabled');
    });

    it('should enable reset button when filters applied', () => {
      cy.searchUsers('test');
      cy.getByTestId(USERS_PAGE.FILTERS_RESET).should('not.be.disabled');
    });
  });

  describe('Empty State', () => {
    it('should display empty state when no users', () => {
      cy.mockUsersApi([], { total: 0, active: 0, inactive: 0, suspended: 0 });
      cy.visitUsersPage();
      cy.wait('@getUsers');

      cy.assertEmptyState(USERS_PAGE.EMPTY_STATE);
      cy.getByTestId(USERS_PAGE.EMPTY_CREATE_BTN).should('be.visible');
    });

    it('should open create modal from empty state', () => {
      cy.mockUsersApi([]);
      cy.visitUsersPage();
      cy.wait('@getUsers');

      cy.getByTestId(USERS_PAGE.EMPTY_CREATE_BTN).click();
      cy.assertModalOpen('create-edit-user-modal');
    });
  });

  describe('Pagination', () => {
    it('should display pagination when multiple pages', () => {
      // Create more users to trigger pagination
      const manyUsers = Array.from({ length: 25 }, (_, i) => ({
        _id: String(i + 1),
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        phone: `987654321${i}`,
        role: 'field_engineer',
        roleLabel: 'Field Engineer',
        code: `USR-${String(i + 1).padStart(4, '0')}`,
        status: 'active',
        lastLogin: '1 hour ago',
        zoneName: 'North Zone',
        circleName: 'Test Circle',
        createdAt: '2024-01-01T00:00:00.000Z',
      }));

      cy.mockUsersApi(manyUsers);
      cy.visitUsersPage();
      cy.wait('@getUsers');

      cy.getByTestId(USERS_TABLE.PAGINATION).should('be.visible');
    });
  });
});