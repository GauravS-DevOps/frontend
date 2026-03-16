// cypress/e2e/staff/staff-page.cy.ts

import {
  STAFF_PAGE,
  STAFF_TABLE,
  STAFF_CARD,
  FILTER_OPTIONS,
  TEST_DATA,
  ROUTES,
} from '../../support/constants';

describe('Staff Page', () => {
  beforeEach(() => {
    cy.fixture('staff.json').as('staffData');

    cy.get('@staffData').then((data: any) => {
      cy.mockStaffApi(data.staff, data.stats);
    });
  });

  describe('Page Load', () => {
    it('should load staff page successfully', () => {
      cy.visitStaffPage();
      
      cy.getByTestId(STAFF_PAGE.PAGE).should('be.visible');
      cy.getByTestId(STAFF_PAGE.HEADER).should('be.visible');
    });

    it('should display page title', () => {
      cy.visitStaffPage();
      
      cy.contains('All Staff').should('be.visible');
    });

    it('should wait for data to load', () => {
      cy.visitStaffPage();
      
      cy.wait('@getStaff');
      cy.wait('@getStaffStats');
      cy.wait('@getZones');
    });
  });

  describe('Stats Cards', () => {
    beforeEach(() => {
      cy.visitStaffPage();
      cy.wait('@getStaffStats');
    });

    it('should display all 4 stat cards', () => {
      cy.getByTestId(STAFF_PAGE.STAT_TOTAL).should('be.visible');
      cy.getByTestId(STAFF_PAGE.STAT_ONLINE).should('be.visible');
      cy.getByTestId(STAFF_PAGE.STAT_ON_TASK).should('be.visible');
      cy.getByTestId(STAFF_PAGE.STAT_OFFLINE).should('be.visible');
    });

    it('should display correct stats values', () => {
      cy.get('@staffData').then((data: any) => {
        cy.getByTestId(STAFF_PAGE.STAT_TOTAL_VALUE).should('contain', data.stats.total);
        cy.getByTestId(STAFF_PAGE.STAT_ONLINE_VALUE).should('contain', data.stats.online);
        cy.getByTestId(STAFF_PAGE.STAT_ON_TASK_VALUE).should('contain', data.stats.onTask);
        cy.getByTestId(STAFF_PAGE.STAT_OFFLINE_VALUE).should('contain', data.stats.offline);
      });
    });
  });

  describe('Table View', () => {
    beforeEach(() => {
      cy.visitStaffPage();
      cy.wait('@getStaff');
    });

    it('should display staff in table by default', () => {
      cy.getByTestId(STAFF_TABLE.TABLE).should('be.visible');
    });

    it('should display staff details correctly', () => {
      cy.get('@staffData').then((data: any) => {
        data.staff.forEach((staff: any) => {
          cy.assertStaffInTable(staff._id, staff.name);
        });
      });
    });

    it('should display action buttons for each staff', () => {
      cy.get('@staffData').then((data: any) => {
        const staff = data.staff[0];
        
        cy.getByTestId(STAFF_TABLE.VIEW_BTN(staff._id)).should('be.visible');
        cy.getByTestId(STAFF_TABLE.ASSIGN_BTN(staff._id)).should('be.visible');
        cy.getByTestId(STAFF_TABLE.CONTACT_BTN(staff._id)).should('be.visible');
      });
    });

    it('should navigate to staff detail on view click', () => {
      cy.get('@staffData').then((data: any) => {
        const staff = data.staff[0];
        
        cy.getByTestId(STAFF_TABLE.VIEW_BTN(staff._id)).click();
        cy.url().should('include', ROUTES.STAFF_DETAIL(staff._id));
      });
    });

    it('should navigate to staff detail on row click', () => {
      cy.get('@staffData').then((data: any) => {
        const staff = data.staff[0];
        
        cy.getByTestId(STAFF_TABLE.ROW(staff._id)).click();
        cy.url().should('include', ROUTES.STAFF_DETAIL(staff._id));
      });
    });
  });

  describe('Card View', () => {
    beforeEach(() => {
      cy.visitStaffPage();
      cy.wait('@getStaff');
      cy.switchToCardView();
    });

    it('should switch to card view', () => {
      cy.getByTestId(STAFF_PAGE.CARDS_GRID).should('be.visible');
    });

    it('should display staff cards', () => {
      cy.get('@staffData').then((data: any) => {
        data.staff.forEach((staff: any) => {
          cy.assertStaffCard(staff._id, staff.name);
        });
      });
    });

    it('should display staff details on card', () => {
      cy.get('@staffData').then((data: any) => {
        const staff = data.staff[0];
        
        cy.getByTestId(STAFF_CARD.NAME(staff._id)).should('contain', staff.name);
        cy.getByTestId(STAFF_CARD.CODE(staff._id)).should('contain', staff.employeeCode);
        cy.getByTestId(STAFF_CARD.STATUS(staff._id)).should('be.visible');
        cy.getByTestId(STAFF_CARD.RATING(staff._id)).should('contain', staff.rating);
        cy.getByTestId(STAFF_CARD.POINTS(staff._id)).should('be.visible');
      });
    });

    it('should display assign task button on card', () => {
      cy.get('@staffData').then((data: any) => {
        const staff = data.staff[0];
        
        cy.getByTestId(STAFF_CARD.ASSIGN_BTN(staff._id)).should('be.visible');
      });
    });

    it('should switch back to table view', () => {
      cy.switchToTableView();
      cy.getByTestId(STAFF_TABLE.TABLE).should('be.visible');
    });
  });

  describe('Filters', () => {
    beforeEach(() => {
      cy.visitStaffPage();
      cy.wait('@getStaff');
    });

    it('should display filter controls', () => {
      cy.getByTestId(STAFF_PAGE.FILTERS).should('be.visible');
      cy.getByTestId(STAFF_PAGE.SEARCH_INPUT).should('be.visible');
      cy.getByTestId(STAFF_PAGE.ZONE_FILTER).should('be.visible');
      cy.getByTestId(STAFF_PAGE.STATUS_FILTER).should('be.visible');
    });

    it('should filter staff by search', () => {
      cy.searchStaff(TEST_DATA.STAFF.SEARCH_TERM);
      cy.wait('@getStaff');
    });

    it('should filter staff by zone', () => {
      cy.filterByZone(TEST_DATA.STAFF.ZONE_ID);
      cy.wait('@getStaff');
    });

    it('should filter staff by online status', () => {
      cy.filterByOnlineStatus('online');
      cy.wait('@getStaff');
    });

    it('should reset filters', () => {
      cy.searchStaff('test');
      cy.wait('@getStaff');

      cy.resetFilters();
      cy.wait('@getStaff');

      cy.getByTestId(STAFF_PAGE.SEARCH_INPUT).should('have.value', '');
    });

    it('should display view mode toggle buttons', () => {
      cy.getByTestId(STAFF_PAGE.VIEW_MODE_TABLE).should('be.visible');
      cy.getByTestId(STAFF_PAGE.VIEW_MODE_CARD).should('be.visible');
    });
  });

  describe('Empty State', () => {
    it('should display empty state when no staff', () => {
      cy.mockStaffApi([], { total: 0, online: 0, onTask: 0, offline: 0 });
      cy.visitStaffPage();
      cy.wait('@getStaff');

      cy.assertEmptyState(STAFF_PAGE.EMPTY_STATE);
    });
  });
});