// cypress/e2e/dashboard/dashboard.cy.ts

import {
  DASHBOARD_PAGE,
  DASHBOARD_STATS,
  TASK_COMPLETION_CHART,
  STAFF_ACTIVITY_CHART,
  RECENT_ACTIVITY,
  TOP_PERFORMERS,
  DASHBOARD_API,
} from '../../support/constants';

describe('Dashboard Page', () => {
  beforeEach(() => {
    // Mock all dashboard APIs
    cy.intercept('GET', DASHBOARD_API.STATS, {
      fixture: 'dashboard/stats.json',
    }).as('getStats');

    cy.intercept('GET', DASHBOARD_API.TASK_COMPLETION, {
      fixture: 'dashboard/task-completion.json',
    }).as('getTaskCompletion');

    cy.intercept('GET', DASHBOARD_API.STAFF_ACTIVITY, {
      fixture: 'dashboard/staff-activity.json',
    }).as('getStaffActivity');

    cy.intercept('GET', DASHBOARD_API.RECENT_ACTIVITIES, {
      fixture: 'dashboard/recent-activities.json',
    }).as('getRecentActivities');

    cy.intercept('GET', DASHBOARD_API.TOP_PERFORMERS, {
      fixture: 'dashboard/top-performers.json',
    }).as('getTopPerformers');
  });

  describe('Page Load', () => {
    it('should load dashboard page successfully', () => {
      cy.visit('/dashboard');

      cy.getByTestId(DASHBOARD_PAGE.PAGE).should('be.visible');
      cy.getByTestId(DASHBOARD_PAGE.TITLE).should('contain', 'Dashboard');
    });

    it('should display greeting message', () => {
      cy.visit('/dashboard');

      cy.getByTestId(DASHBOARD_PAGE.SUBTITLE).should('be.visible');
    });

    it('should display period filter and refresh button', () => {
      cy.visit('/dashboard');

      cy.getByTestId(DASHBOARD_PAGE.PERIOD_FILTER).should('be.visible');
      cy.getByTestId(DASHBOARD_PAGE.REFRESH_BTN).should('be.visible');
    });

    it('should wait for all data to load', () => {
      cy.visit('/dashboard');

      cy.wait('@getStats');
      cy.wait('@getTaskCompletion');
      cy.wait('@getStaffActivity');
      cy.wait('@getRecentActivities');
      cy.wait('@getTopPerformers');
    });
  });

  describe('Stats Grid', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      cy.wait('@getStats');
    });

    it('should display stats grid', () => {
      cy.getByTestId(DASHBOARD_STATS.GRID).should('be.visible');
    });

    it('should display 4 stat cards', () => {
      cy.getByTestId(DASHBOARD_STATS.GRID)
        .find('[data-testid^="stats-card-"]')
        .should('have.length', 4);
    });

    it('should display stat card values', () => {
      cy.getByTestId(DASHBOARD_STATS.CARD('total-staff')).should('be.visible');
      cy.getByTestId(DASHBOARD_STATS.CARD_VALUE('total-staff')).should('be.visible');
    });

    it('should display trend indicators', () => {
      cy.getByTestId(DASHBOARD_STATS.CARD_TREND('total-staff')).should('be.visible');
    });
  });

  describe('Task Completion Chart', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      cy.wait('@getTaskCompletion');
    });

    it('should display task completion chart', () => {
      cy.getByTestId(TASK_COMPLETION_CHART.CHART).should('be.visible');
    });

    it('should display chart title', () => {
      cy.getByTestId(TASK_COMPLETION_CHART.TITLE)
        .should('contain', 'Task Completion Trends');
    });

    it('should display chart legend', () => {
      cy.getByTestId(TASK_COMPLETION_CHART.LEGEND).should('be.visible');
    });
  });

  describe('Staff Activity Chart', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      cy.wait('@getStaffActivity');
    });

    it('should display staff activity chart', () => {
      cy.getByTestId(STAFF_ACTIVITY_CHART.CHART).should('be.visible');
    });

    it('should display chart title', () => {
      cy.getByTestId(STAFF_ACTIVITY_CHART.TITLE)
        .should('contain', 'Staff Activity Status');
    });

    it('should display summary', () => {
      cy.getByTestId(STAFF_ACTIVITY_CHART.SUMMARY).should('be.visible');
    });
  });

  describe('Recent Activity', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      cy.wait('@getRecentActivities');
    });

    it('should display recent activity card', () => {
      cy.getByTestId(RECENT_ACTIVITY.CARD).should('be.visible');
    });

    it('should display activity list', () => {
      cy.getByTestId(RECENT_ACTIVITY.LIST).should('be.visible');
    });

    it('should display activity items', () => {
      cy.getByTestId(RECENT_ACTIVITY.LIST)
        .find('[data-testid^="activity-item-"]')
        .should('have.length.at.least', 1);
    });

    it('should display activity details', () => {
      cy.getByTestId(RECENT_ACTIVITY.ITEM('1')).should('be.visible');
      cy.getByTestId(RECENT_ACTIVITY.STAFF('1')).should('be.visible');
      cy.getByTestId(RECENT_ACTIVITY.STATUS('1')).should('be.visible');
    });
  });

  describe('Top Performers', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      cy.wait('@getTopPerformers');
    });

    it('should display top performers card', () => {
      cy.getByTestId(TOP_PERFORMERS.CARD).should('be.visible');
    });

    it('should display performers list', () => {
      cy.getByTestId(TOP_PERFORMERS.LIST).should('be.visible');
    });

    it('should display performer items', () => {
      cy.getByTestId(TOP_PERFORMERS.LIST)
        .find('[data-testid^="performer-item-"]')
        .should('have.length.at.least', 1);
    });

    it('should display performer details', () => {
      cy.getByTestId(TOP_PERFORMERS.NAME('perf-1')).should('be.visible');
      cy.getByTestId(TOP_PERFORMERS.TASKS('perf-1')).should('be.visible');
      cy.getByTestId(TOP_PERFORMERS.RATING('perf-1')).should('be.visible');
    });
  });

  describe('Period Filter', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      cy.wait('@getStats');
    });

    it('should change period when selecting different option', () => {
      cy.getByTestId(DASHBOARD_PAGE.PERIOD_FILTER).click();
      cy.get('[data-testid="period-option-month"]').click();

      cy.wait('@getStats');
      cy.wait('@getTaskCompletion');
      cy.wait('@getTopPerformers');
    });
  });

  describe('Refresh Button', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      cy.wait('@getStats');
    });

    it('should refresh data when clicking refresh button', () => {
      cy.getByTestId(DASHBOARD_PAGE.REFRESH_BTN).click();

      cy.wait('@getStats');
      cy.wait('@getTaskCompletion');
      cy.wait('@getStaffActivity');
      cy.wait('@getRecentActivities');
      cy.wait('@getTopPerformers');
    });
  });

  describe('Empty States', () => {
    it('should display empty state for recent activity when no data', () => {
      cy.intercept('GET', DASHBOARD_API.RECENT_ACTIVITIES, {
        statusCode: 200,
        body: { success: true, data: [], message: 'No activities' },
      }).as('getEmptyActivities');

      cy.visit('/dashboard');
      cy.wait('@getEmptyActivities');

      cy.getByTestId(RECENT_ACTIVITY.EMPTY).should('be.visible');
    });

    it('should display empty state for top performers when no data', () => {
      cy.intercept('GET', DASHBOARD_API.TOP_PERFORMERS, {
        statusCode: 200,
        body: { success: true, data: [], message: 'No performers' },
      }).as('getEmptyPerformers');

      cy.visit('/dashboard');
      cy.wait('@getEmptyPerformers');

      cy.getByTestId(TOP_PERFORMERS.EMPTY).should('be.visible');
    });
  });

  describe('Loading States', () => {
    it('should show skeleton while loading', () => {
      cy.intercept('GET', DASHBOARD_API.STATS, (req) => {
        req.on('response', (res) => {
          res.setDelay(2000);
        });
      }).as('slowStats');

      cy.visit('/dashboard');
      cy.getByTestId(DASHBOARD_PAGE.SKELETON).should('be.visible');
    });
  });
});