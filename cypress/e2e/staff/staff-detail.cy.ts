// cypress/e2e/staff/staff-detail.cy.ts

import {
  STAFF_DETAIL,
  ROUTES,
  TEST_DATA,
  TIMEOUTS,
} from '../../support/constants';

describe('Staff Detail Page', () => {
  const staffId = TEST_DATA.STAFF.STAFF_ID;

  beforeEach(() => {
    cy.mockStaffDetailApi(staffId);
  });

  describe('Page Load', () => {
    it('should load staff detail page successfully', () => {
      cy.visitStaffDetailPage(staffId);
      
      cy.wait('@getStaffDetail');
      cy.getByTestId(STAFF_DETAIL.PAGE).should('be.visible');
    });

    it('should display back button', () => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');

      cy.getByTestId(STAFF_DETAIL.BACK_BTN).should('be.visible');
    });

    it('should navigate back to staff list on back click', () => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');

      cy.getByTestId(STAFF_DETAIL.BACK_BTN).click();
      cy.url().should('include', ROUTES.STAFF);
    });
  });

  describe('Header Section', () => {
    beforeEach(() => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');
    });

    it('should display staff header', () => {
      cy.getByTestId(STAFF_DETAIL.HEADER).should('be.visible');
    });

    it('should display staff avatar', () => {
      cy.getByTestId(STAFF_DETAIL.AVATAR).should('be.visible');
    });

    it('should display staff name and code', () => {
      cy.getByTestId(STAFF_DETAIL.NAME).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.CODE).should('be.visible');
    });

    it('should display staff status badge', () => {
      cy.getByTestId(STAFF_DETAIL.STATUS).should('be.visible');
    });

    it('should display staff meta info', () => {
      cy.getByTestId(STAFF_DETAIL.META).should('be.visible');
    });

    it('should display staff location', () => {
      cy.getByTestId(STAFF_DETAIL.LOCATION).should('be.visible');
    });

    it('should display staff stats', () => {
      cy.getByTestId(STAFF_DETAIL.STATS).should('be.visible');
    });

    it('should display action buttons', () => {
      cy.getByTestId(STAFF_DETAIL.ASSIGN_BTN).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.CONTACT_BTN).should('be.visible');
    });
  });

  describe('Tabs', () => {
    beforeEach(() => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');
    });

    it('should display all tabs', () => {
      cy.getByTestId(STAFF_DETAIL.TABS_LIST).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.TAB_OVERVIEW).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.TAB_AREAS).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.TAB_HISTORY).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.TAB_ACHIEVEMENTS).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.TAB_ACTIVITY).should('be.visible');
    });

    it('should show overview tab by default', () => {
      cy.wait('@getStaffOverview');
      cy.getByTestId(STAFF_DETAIL.OVERVIEW_CONTENT).should('be.visible');
    });
  });

  describe('Overview Tab', () => {
    beforeEach(() => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');
      cy.wait('@getStaffOverview');
    });

    it('should display KPI cards', () => {
      cy.getByTestId(STAFF_DETAIL.KPI_TASKS_MONTH).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.KPI_AVG_TIME).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.KPI_OVERDUE_RATE).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.KPI_INCIDENTS).should('be.visible');
    });
  });

  describe('Areas Tab', () => {
    beforeEach(() => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');
    });

    it('should load areas when tab clicked', () => {
      cy.clickStaffTab('areas');
      cy.wait('@getStaffAreas');
      cy.getByTestId(STAFF_DETAIL.AREAS_CONTENT).should('be.visible');
    });

    it('should display assigned areas', () => {
      cy.clickStaffTab('areas');
      cy.wait('@getStaffAreas');

      cy.getByTestId(STAFF_DETAIL.ASSIGNED_AREA(0)).should('be.visible');
    });
  });

  describe('History Tab', () => {
    beforeEach(() => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');
    });

    it('should load task history when tab clicked', () => {
      cy.clickStaffTab('history');
      cy.wait('@getStaffHistory');
      cy.getByTestId(STAFF_DETAIL.HISTORY_CONTENT).should('be.visible');
    });

    it('should display task history items', () => {
      cy.clickStaffTab('history');
      cy.wait('@getStaffHistory');

      cy.getByTestId(STAFF_DETAIL.TASK_HISTORY('1')).should('be.visible');
    });
  });

  describe('Achievements Tab', () => {
    beforeEach(() => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');
    });

    it('should load achievements when tab clicked', () => {
      cy.clickStaffTab('achievements');
      cy.wait('@getStaffAchievements');
      cy.getByTestId(STAFF_DETAIL.ACHIEVEMENTS_CONTENT).should('be.visible');
    });

    it('should display achievement badges', () => {
      cy.clickStaffTab('achievements');
      cy.wait('@getStaffAchievements');

      cy.getByTestId(STAFF_DETAIL.ACHIEVEMENT('1')).should('be.visible');
    });

    it('should display achievements summary', () => {
      cy.clickStaffTab('achievements');
      cy.wait('@getStaffAchievements');

      cy.getByTestId(STAFF_DETAIL.ACHIEVEMENTS_SUMMARY).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.SUMMARY_POINTS).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.SUMMARY_LEVEL).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.SUMMARY_RANK).should('be.visible');
    });

    it('should differentiate locked and unlocked badges', () => {
      cy.clickStaffTab('achievements');
      cy.wait('@getStaffAchievements');

      // First badge is unlocked
      cy.getByTestId(STAFF_DETAIL.ACHIEVEMENT_STATUS('1')).should('contain', 'Unlocked');
      // Second badge is locked
      cy.getByTestId(STAFF_DETAIL.ACHIEVEMENT_STATUS('2')).should('contain', 'Locked');
    });
  });

  describe('Activity Tab', () => {
    beforeEach(() => {
      cy.visitStaffDetailPage(staffId);
      cy.wait('@getStaffDetail');
    });

    it('should load activity log when tab clicked', () => {
      cy.clickStaffTab('activity');
      cy.wait('@getStaffActivity');
      cy.getByTestId(STAFF_DETAIL.ACTIVITY_CONTENT).should('be.visible');
    });

    it('should display activity log items', () => {
      cy.clickStaffTab('activity');
      cy.wait('@getStaffActivity');

      cy.getByTestId(STAFF_DETAIL.ACTIVITY_LOG('1')).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.LOG_ACTION('1')).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.LOG_MODULE('1')).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.LOG_DETAILS('1')).should('be.visible');
      cy.getByTestId(STAFF_DETAIL.LOG_TIMESTAMP('1')).should('be.visible');
    });
  });

  describe('Error Handling', () => {
    it('should display error state when staff not found', () => {
      cy.intercept('GET', '**/admin/staff/999', {
        statusCode: 404,
        body: {
          success: false,
          message: 'Staff not found',
        },
      }).as('getStaffNotFound');

      cy.visit(ROUTES.STAFF_DETAIL('999'));
      cy.wait('@getStaffNotFound');

      cy.getByTestId(STAFF_DETAIL.ERROR).should('be.visible');
    });
  });

  describe('Loading State', () => {
    it('should display loading state while fetching', () => {
      cy.intercept('GET', `**/admin/staff/${staffId}`, (req) => {
        req.on('response', (res) => {
          res.setDelay(2000);
        });
      }).as('slowStaffDetail');

      cy.visit(ROUTES.STAFF_DETAIL(staffId));
      cy.getByTestId(STAFF_DETAIL.LOADING).should('be.visible');
    });
  });
});