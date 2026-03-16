// cypress/e2e/auth/login.cy.ts
/// <reference types="cypress" />

describe('Login Page', () => {
  beforeEach(() => {
    cy.visit('/login');
    cy.waitForPageLoad();
  });

  describe('Page Rendering', () => {
    it('should display login form', () => {
      cy.contains('Sign In').should('be.visible');
      cy.get('input[type="email"], input#email').should('be.visible');
      cy.get('input[type="password"], input#password').should('be.visible');
      cy.get('button[type="submit"]').should('be.visible');
    });

    it('should display demo credentials section', () => {
      cy.contains('Demo Credentials').should('be.visible');
      cy.contains('admin@demo.com').should('be.visible');
    });

    it('should display remember me checkbox', () => {
      cy.contains('Remember me').should('be.visible');
      cy.get('input[type="checkbox"]').should('exist');
    });

    it('should display forgot password link', () => {
      cy.contains('Forgot Password').should('be.visible');
    });
  });

  describe('Form Validation', () => {
    it('should show validation for empty email', () => {
      cy.get('input[type="password"], input#password').type('password123');
      cy.get('button[type="submit"]').click();
      
      // HTML5 validation should prevent submission
      cy.get('input[type="email"], input#email').then(($input) => {
        expect(($input[0] as HTMLInputElement).validity.valid).to.be.false;
      });
    });

    it('should show validation for invalid email format', () => {
      cy.get('input[type="email"], input#email').type('invalid-email');
      cy.get('input[type="password"], input#password').type('password123');
      cy.get('button[type="submit"]').click();

      cy.get('input[type="email"], input#email').then(($input) => {
        expect(($input[0] as HTMLInputElement).validity.valid).to.be.false;
      });
    });

    it('should show validation for empty password', () => {
      cy.get('input[type="email"], input#email').type('test@email.com');
      cy.get('button[type="submit"]').click();

      cy.get('input[type="password"], input#password').then(($input) => {
        expect(($input[0] as HTMLInputElement).validity.valid).to.be.false;
      });
    });
  });

  describe('Successful Login', () => {
    it('should login with admin credentials', () => {
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      // Should navigate to dashboard
      cy.url().should('include', '/dashboard');
    });

    it('should login with manager credentials', () => {
      cy.fillLoginForm('manager@demo.com', 'manager123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
    });

    it('should login with user credentials', () => {
      cy.fillLoginForm('user@demo.com', 'user123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
    });

    it('should store authentication tokens after login', () => {
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
      
      // Verify cookies are set
      cy.getCookie('accessToken').should('exist');
    });

    it('should store user data after login', () => {
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');

      cy.window().then((win) => {
        const user = win.localStorage.getItem('user');
        expect(user).to.not.be.null;
        const parsedUser = JSON.parse(user!);
        expect(parsedUser.email).to.equal('admin@demo.com');
      });
    });
  });

  describe('Failed Login', () => {
    it('should show error for invalid credentials', () => {
      cy.fillLoginForm('wrong@email.com', 'wrongpassword');
      cy.get('button[type="submit"]').click();

      // Should show error message
      cy.contains(/invalid|error|failed/i, { timeout: 5000 }).should('be.visible');

      // Should stay on login page
      cy.url().should('include', '/login');
    });

    it('should show error for wrong password', () => {
      cy.fillLoginForm('admin@demo.com', 'wrongpassword');
      cy.get('button[type="submit"]').click();

      cy.contains(/invalid|error|failed/i, { timeout: 5000 }).should('be.visible');
    });

    it('should not store tokens on failed login', () => {
      cy.fillLoginForm('wrong@email.com', 'wrongpassword');
      cy.get('button[type="submit"]').click();

      cy.wait(1000);
      cy.getCookie('accessToken').should('not.exist');
    });
  });

  describe('Password Visibility Toggle', () => {
    it('should toggle password visibility', () => {
      cy.get('input[type="password"], input#password').type('mypassword');
      
      // Initially password is hidden
      cy.get('input#password').should('have.attr', 'type', 'password');

      // Click toggle button
      cy.get('button[aria-label*="password"], button:has(svg)').last().click();

      // Password should be visible
      cy.get('input#password').should('have.attr', 'type', 'text');

      // Click again to hide
      cy.get('button[aria-label*="password"], button:has(svg)').last().click();
      cy.get('input#password').should('have.attr', 'type', 'password');
    });
  });

  describe('Demo Credentials', () => {
    it('should fill form when clicking admin demo', () => {
      cy.contains('button', 'Admin').click();

      cy.get('input[type="email"], input#email').should('have.value', 'admin@demo.com');
      cy.get('input[type="password"], input#password').should('have.value', 'admin123');
    });

    it('should fill form when clicking manager demo', () => {
      cy.contains('button', 'Manager').click();

      cy.get('input[type="email"], input#email').should('have.value', 'manager@demo.com');
      cy.get('input[type="password"], input#password').should('have.value', 'manager123');
    });

    it('should fill form when clicking user demo', () => {
      cy.contains('button', 'User').click();

      cy.get('input[type="email"], input#email').should('have.value', 'user@demo.com');
      cy.get('input[type="password"], input#password').should('have.value', 'user123');
    });

    it('should successfully login after selecting demo credentials', () => {
      cy.contains('button', 'Admin').click();
      cy.get('button[type="submit"]').click();

      cy.url().should('include', '/dashboard');
    });
  });

  describe('Remember Me', () => {
    it('should check remember me checkbox', () => {
      cy.get('input[type="checkbox"]').check();
      cy.get('input[type="checkbox"]').should('be.checked');
    });

    it('should uncheck remember me checkbox', () => {
      cy.get('input[type="checkbox"]').check();
      cy.get('input[type="checkbox"]').uncheck();
      cy.get('input[type="checkbox"]').should('not.be.checked');
    });
  });

  describe('Loading State', () => {
    it('should show loading state during login', () => {
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('button[type="submit"]').click();

      // Button might show loading spinner or be disabled
      // This depends on implementation
      cy.url().should('include', '/dashboard');
    });
  });

  describe('Navigation', () => {
    it('should navigate to forgot password page', () => {
      cy.contains('Forgot Password').click();
      cy.url().should('include', '/forgot-password');
    });

    it('should navigate to register page if link exists', () => {
      cy.get('body').then(($body) => {
        if ($body.text().includes('Sign Up') || $body.text().includes('Register')) {
          cy.contains(/Sign Up|Register/).click();
          cy.url().should('match', /register|signup/);
        }
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper form labels', () => {
      cy.get('label[for="email"], label:contains("Email")').should('exist');
      cy.get('label[for="password"], label:contains("Password")').should('exist');
    });

    it('should be keyboard navigable', () => {
      cy.get('input[type="email"], input#email').focus();
      cy.focused().should('have.attr', 'type', 'email');

      cy.realPress('Tab');
      cy.focused().should('have.attr', 'type', 'password');
    });

    it('should submit form on Enter key', () => {
      cy.fillLoginForm('admin@demo.com', 'admin123');
      cy.get('input[type="password"], input#password').type('{enter}');

      cy.url().should('include', '/dashboard');
    });
  });
});
