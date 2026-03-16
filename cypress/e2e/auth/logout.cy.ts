// cypress/e2e/auth/logout.cy.ts
/// <reference types="cypress" />

describe('Logout Flow', () => {
  beforeEach(() => {
    // Login before each test
    cy.loginProgrammatically('admin');
    cy.visit('/dashboard');
    cy.waitForPageLoad();
  });

  describe('Logout via UI', () => {
    it('should logout when clicking logout button', () => {
      // Open user menu
      cy.get('[data-testid="user-menu"], [aria-label="User menu"], button:has(img), .avatar')
        .first()
        .click();

      // Click logout
      cy.contains(/logout|sign out/i).click();

      // Should redirect to login
      cy.url().should('include', '/login');
    });

    it('should clear authentication tokens on logout', () => {
      // Verify token exists before logout
      cy.getCookie('accessToken').should('exist');

      // Logout
      cy.get('[data-testid="user-menu"], [aria-label="User menu"], button:has(img), .avatar')
        .first()
        .click();
      cy.contains(/logout|sign out/i).click();

      // Verify tokens are cleared
      cy.getCookie('accessToken').should('not.exist');
      cy.getCookie('refreshToken').should('not.exist');
    });

    it('should clear user data from localStorage on logout', () => {
      // Verify user exists
      cy.window().then((win) => {
        expect(win.localStorage.getItem('user')).to.not.be.null;
      });

      // Logout
      cy.get('[data-testid="user-menu"], [aria-label="User menu"], button:has(img), .avatar')
        .first()
        .click();
      cy.contains(/logout|sign out/i).click();

      // Verify user is cleared
      cy.window().then((win) => {
        expect(win.localStorage.getItem('user')).to.be.null;
      });
    });
  });

  describe('Post-Logout Behavior', () => {
    it('should not access protected routes after logout', () => {
      // Logout
      cy.logoutProgrammatically();

      // Try to access protected route
      cy.visit('/dashboard');

      // Should redirect to login
      cy.url().should('include', '/login');
    });

    it('should redirect to login when session expires', () => {
      // Clear tokens programmatically (simulate session expiry)
      cy.clearCookies();

      // Refresh page
      cy.reload();

      // Should redirect to login
      cy.url().should('include', '/login');
    });
  });

  describe('Multiple Sessions', () => {
    it('should handle logout in single tab', () => {
      cy.logoutProgrammatically();
      cy.visit('/dashboard');
      cy.url().should('include', '/login');
    });
  });

  describe('Logout from Different Pages', () => {
    const protectedPages = [
      '/dashboard',
      '/settings',
      '/users',
    ];

    protectedPages.forEach((page) => {
      it(`should logout from ${page}`, () => {
        cy.visit(page);
        cy.waitForPageLoad();

        // Open user menu and logout
        cy.get('[data-testid="user-menu"], [aria-label="User menu"], button:has(img), .avatar')
          .first()
          .click();
        cy.contains(/logout|sign out/i).click();

        cy.url().should('include', '/login');
      });
    });
  });

  describe('Logout Confirmation', () => {
    it('should logout immediately without confirmation', () => {
      cy.get('[data-testid="user-menu"], [aria-label="User menu"], button:has(img), .avatar')
        .first()
        .click();
      cy.contains(/logout|sign out/i).click();

      // Should immediately redirect to login
      cy.url().should('include', '/login');
    });
  });
});

describe('Session Timeout', () => {
  it('should handle session timeout gracefully', () => {
    cy.loginProgrammatically('admin');
    cy.visit('/dashboard');

    // Clear tokens to simulate timeout
    cy.clearCookies();

    // Navigate to another page
    cy.visit('/users');

    // Should redirect to login
    cy.url().should('include', '/login');
  });
});
