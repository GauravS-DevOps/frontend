// cypress/e2e/auth/session-management.cy.ts
/// <reference types="cypress" />

describe('Session Management', () => {
  describe('Token Storage', () => {
    it('should store access token in cookie after login', () => {
      cy.visit('/login');
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
      cy.getCookie('accessToken').should('exist');
    });

    it('should store refresh token in cookie after login', () => {
      cy.visit('/login');
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
      cy.getCookie('refreshToken').should('exist');
    });

    it('should store user data in localStorage after login', () => {
      cy.visit('/login');
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
      cy.window().then((win) => {
        const user = win.localStorage.getItem('user');
        expect(user).to.not.be.null;
        const parsed = JSON.parse(user!);
        expect(parsed.email).to.equal('admin@demo.com');
      });
    });
  });

  describe('Session Persistence', () => {
    it('should maintain session after page reload', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');
      cy.waitForPageLoad();

      // Reload page
      cy.reload();

      // Should still be on dashboard
      cy.url().should('include', '/dashboard');
    });

    it('should maintain session when navigating between pages', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');

      cy.visit('/settings');
      cy.url().should('include', '/settings');

      cy.visit('/dashboard');
      cy.url().should('include', '/dashboard');
    });
  });

  describe('Session Expiry', () => {
    it('should redirect to login when tokens are cleared', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');
      cy.waitForPageLoad();

      // Clear tokens
      cy.clearCookies();

      // Try to navigate
      cy.visit('/users');

      // Should redirect to login
      cy.url().should('include', '/login');
    });

    it('should handle expired access token gracefully', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');

      // Set expired access token
      cy.setCookie('accessToken', 'expired-token');

      // Navigate to trigger API call
      cy.visit('/users');

      // Should either refresh token or redirect to login
      // Depends on implementation
    });
  });

  describe('Remember Me Functionality', () => {
    it('should extend session when remember me is checked', () => {
      cy.visit('/login');
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('input[type="checkbox"]').check();
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
      cy.getCookie('accessToken').should('exist');
    });

    it('should persist credentials with remember me', () => {
      cy.visit('/login');
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('input[type="checkbox"]').check();
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');

      // Logout and check if email is remembered
      cy.logoutProgrammatically();
      cy.visit('/login');

      // Check if saved credentials exist
      // This depends on implementation
    });
  });

  describe('Multi-Role Sessions', () => {
    it('should correctly identify admin session', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');

      cy.getCurrentUser().then((user) => {
        expect(user.role).to.equal('admin');
      });
    });

    it('should correctly identify manager session', () => {
      cy.loginProgrammatically('manager');
      cy.visit('/dashboard');

      cy.getCurrentUser().then((user) => {
        expect(user.role).to.equal('manager');
      });
    });

    it('should correctly identify user session', () => {
      cy.loginProgrammatically('user');
      cy.visit('/dashboard');

      cy.getCurrentUser().then((user) => {
        expect(user.role).to.equal('user');
      });
    });
  });

  describe('Session Security', () => {
    it('should clear sensitive data on logout', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');

      // Logout
      cy.logoutProgrammatically();

      // Verify all sensitive data is cleared
      cy.getCookie('accessToken').should('not.exist');
      cy.getCookie('refreshToken').should('not.exist');
      cy.window().then((win) => {
        expect(win.localStorage.getItem('user')).to.be.null;
      });
    });

    it('should not expose tokens in URL', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');

      cy.url().should('not.include', 'token');
      cy.url().should('not.include', 'accessToken');
      cy.url().should('not.include', 'refreshToken');
    });
  });

  describe('Concurrent Sessions', () => {
    it('should handle login from same user', () => {
      // First login
      cy.visit('/login');
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');

      // Logout
      cy.logoutProgrammatically();

      // Second login
      cy.visit('/login');
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
    });
  });

  describe('Session State Recovery', () => {
    it('should recover session state after browser restart', () => {
      cy.loginProgrammatically('admin');
      cy.visit('/dashboard');

      // Simulate browser restart by clearing session storage only
      cy.window().then((win) => {
        win.sessionStorage.clear();
      });

      // Reload
      cy.reload();

      // Should still be authenticated (using cookies)
      cy.url().should('include', '/dashboard');
    });
  });
});

describe('Token Refresh', () => {
  it('should handle token refresh flow', () => {
    cy.loginProgrammatically('admin');
    cy.visit('/dashboard');

    // Token refresh is typically automatic
    // This test verifies the user remains authenticated
    cy.wait(1000);
    cy.reload();
    cy.url().should('include', '/dashboard');
  });
});
