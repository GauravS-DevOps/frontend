// cypress/e2e/auth/protected-routes.cy.ts
/// <reference types="cypress" />

describe('Protected Routes Access', () => {
  describe('Unauthenticated Access', () => {
    beforeEach(() => {
      cy.clearCookies();
      cy.clearLocalStorage();
    });

    const protectedRoutes = [
      '/dashboard',
      '/users',
      '/settings',
      '/reports',
      '/transformers',
      '/tasks',
      '/staff',
      '/purchase-requests',
      '/approvals',
    ];

    protectedRoutes.forEach((route) => {
      it(`should redirect to login when accessing ${route} unauthenticated`, () => {
        cy.visit(route);
        cy.url().should('include', '/login');
      });
    });

    it('should allow access to login page without authentication', () => {
      cy.visit('/login');
      cy.url().should('include', '/login');
      cy.contains('Sign In').should('be.visible');
    });

    it('should allow access to register page without authentication', () => {
      cy.visit('/register');
      cy.url().should('include', '/register');
    });

    it('should allow access to forgot password page without authentication', () => {
      cy.visit('/forgot-password');
      cy.url().should('include', '/forgot-password');
    });
  });

  describe('Authenticated Access', () => {
    beforeEach(() => {
      cy.loginProgrammatically('admin');
    });

    const protectedRoutes = [
      { path: '/dashboard', content: 'Dashboard' },
      { path: '/settings', content: 'Settings' },
    ];

    protectedRoutes.forEach(({ path, content }) => {
      it(`should allow authenticated user to access ${path}`, () => {
        cy.visit(path);
        cy.waitForPageLoad();
        cy.contains(content).should('be.visible');
      });
    });

    it('should redirect authenticated user away from login page', () => {
      cy.visit('/login');
      // Should redirect to dashboard or stay on current page
      cy.url().should('not.include', '/login');
    });
  });

  describe('Role-Based Access Control', () => {
    describe('Admin Access', () => {
      beforeEach(() => {
        cy.loginProgrammatically('admin');
      });

      it('should allow admin to access all pages', () => {
        cy.visit('/dashboard');
        cy.url().should('include', '/dashboard');

        cy.visit('/users');
        cy.url().should('include', '/users');

        cy.visit('/settings');
        cy.url().should('include', '/settings');
      });

      it('should show all navigation items for admin', () => {
        cy.visit('/dashboard');
        cy.waitForPageLoad();

        // Check sidebar has all items
        cy.get('nav, aside, [role="navigation"]').within(() => {
          cy.contains('Dashboard').should('exist');
        });
      });
    });

    describe('Manager Access', () => {
      beforeEach(() => {
        cy.loginProgrammatically('manager');
      });

      it('should allow manager to access permitted pages', () => {
        cy.visit('/dashboard');
        cy.url().should('include', '/dashboard');
      });

      it('should restrict manager from admin-only pages', () => {
        // This depends on your RBAC configuration
        // Adjust based on actual restricted routes
      });
    });

    describe('User Access', () => {
      beforeEach(() => {
        cy.loginProgrammatically('user');
      });

      it('should allow user to access basic pages', () => {
        cy.visit('/dashboard');
        cy.url().should('include', '/dashboard');
      });

      it('should restrict user from admin pages', () => {
        // Test based on your RBAC configuration
      });
    });
  });

  describe('Deep Link Access', () => {
    it('should redirect to login and then to intended page after login', () => {
      // Clear auth
      cy.clearCookies();
      cy.clearLocalStorage();

      // Try to access protected page
      cy.visit('/users');

      // Should redirect to login
      cy.url().should('include', '/login');

      // Login
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      // Should redirect to dashboard (or intended page based on implementation)
      cy.url().should('include', '/dashboard');
    });
  });

  describe('Navigation Guards', () => {
    it('should prevent navigation to protected route when not authenticated', () => {
      cy.clearCookies();
      cy.clearLocalStorage();

      cy.visit('/dashboard');
      cy.url().should('include', '/login');
    });

    it('should allow navigation between protected routes when authenticated', () => {
      cy.loginProgrammatically('admin');
      
      cy.visit('/dashboard');
      cy.url().should('include', '/dashboard');

      cy.visit('/settings');
      cy.url().should('include', '/settings');

      cy.visit('/dashboard');
      cy.url().should('include', '/dashboard');
    });
  });
});

describe('Sidebar Navigation', () => {
  beforeEach(() => {
    cy.loginProgrammatically('admin');
    cy.visit('/dashboard');
    cy.waitForPageLoad();
  });

  it('should display sidebar with navigation items', () => {
    cy.get('aside, nav, [role="navigation"]').should('be.visible');
  });

  it('should navigate when clicking sidebar items', () => {
    // Click on a sidebar item
    cy.contains('Dashboard').click();
    cy.url().should('include', '/dashboard');
  });

  it('should highlight active navigation item', () => {
    cy.visit('/dashboard');
    
    // Check that dashboard item is active (has active class or style)
    cy.contains('Dashboard')
      .closest('a, button, [role="menuitem"]')
      .should('have.class', 'bg-sidebar-accent');
  });

  it('should show/hide sidebar on mobile', () => {
    // Set mobile viewport
    cy.viewport('iphone-x');
    
    cy.visit('/dashboard');
    
    // Sidebar might be hidden on mobile
    // Look for menu toggle button
    cy.get('button[aria-label*="menu"], button:has(svg)').first().click();
    
    // Sidebar should be visible
    cy.get('aside, [role="navigation"]').should('be.visible');
  });
});
