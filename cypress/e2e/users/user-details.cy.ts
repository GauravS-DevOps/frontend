// cypress/e2e/users/user-details.cy.ts

import {
  USERS_PAGE,
  USERS_TABLE,
  USER_MODALS,
  API_ENDPOINTS,
  TEST_DATA,
  ROUTES,
} from '../../support/constants';

describe('User Details & Actions', () => {
  beforeEach(() => {
    cy.fixture('users.json').as('usersData');

    cy.get('@usersData').then((data: any) => {
      cy.mockUsersApi(data.users, data.stats);
    });

    cy.visitUsersPage();
    cy.wait('@getUsers');
  });

  describe('View User', () => {
    it('should navigate to user detail page on view click', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.getByTestId(USERS_TABLE.VIEW_BTN(user._id)).click();
        cy.url().should('include', ROUTES.USER_DETAIL(user._id));
      });
    });
  });

  describe('Toggle User Status', () => {
    it('should toggle status from active to inactive', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users.find((u: any) => u.status === 'active');

        // Mock status update API
        cy.intercept('PATCH', API_ENDPOINTS.USER_STATUS.replace('*', user._id), {
          statusCode: 200,
          body: {
            success: true,
            data: { ...user, status: 'inactive' },
            message: 'Status updated successfully',
          },
        }).as('toggleStatus');

        cy.getByTestId(USERS_TABLE.TOGGLE_STATUS_BTN(user._id)).click();
        cy.wait('@toggleStatus');
      });
    });

    it('should toggle status from inactive to active', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users.find((u: any) => u.status === 'inactive');
        
        if (user) {
          cy.intercept('PATCH', API_ENDPOINTS.USER_STATUS.replace('*', user._id), {
            statusCode: 200,
            body: {
              success: true,
              data: { ...user, status: 'active' },
              message: 'Status updated successfully',
            },
          }).as('toggleStatus');

          cy.getByTestId(USERS_TABLE.TOGGLE_STATUS_BTN(user._id)).click();
          cy.wait('@toggleStatus');
        }
      });
    });
  });

  describe('Delete User Modal', () => {
    it('should open delete confirmation modal', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.openDeleteUserModal(user._id);
        
        cy.assertModalOpen(USER_MODALS.DELETE_MODAL);
        cy.getByTestId(USER_MODALS.DELETE_TITLE).should('contain', 'Delete User');
        cy.getByTestId(USER_MODALS.DELETE_DESCRIPTION).should('contain', user.name);
      });
    });

    it('should close delete modal on cancel', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.openDeleteUserModal(user._id);
        cy.getByTestId(USER_MODALS.CANCEL_DELETE_BTN).click();
        cy.assertModalClosed(USER_MODALS.DELETE_MODAL);
      });
    });

    it('should delete user on confirm', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];

        // Mock delete API
        cy.intercept('DELETE', API_ENDPOINTS.USER_DELETE.replace('*', user._id), {
          statusCode: 200,
          body: {
            success: true,
            data: null,
            message: 'User deleted successfully',
          },
        }).as('deleteUser');

        cy.openDeleteUserModal(user._id);
        cy.getByTestId(USER_MODALS.CONFIRM_DELETE_BTN).click();

        cy.wait('@deleteUser');
        cy.assertModalClosed(USER_MODALS.DELETE_MODAL);
      });
    });
  });

  describe('Reset Password Modal', () => {
    it('should open reset password modal', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.openResetPasswordModal(user._id);
        
        cy.assertModalOpen(USER_MODALS.RESET_PASSWORD_MODAL);
        cy.getByTestId(USER_MODALS.RESET_TITLE).should('contain', 'Reset Password');
        cy.getByTestId(USER_MODALS.RESET_DESCRIPTION).should('contain', user.email);
      });
    });

    it('should close reset password modal on cancel', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.openResetPasswordModal(user._id);
        cy.getByTestId(USER_MODALS.CANCEL_RESET_BTN).click();
        cy.assertModalClosed(USER_MODALS.RESET_PASSWORD_MODAL);
      });
    });

    it('should send reset password email on confirm', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];

        // Mock reset password API
        cy.intercept('POST', API_ENDPOINTS.USER_RESET_PASSWORD.replace('*', user._id), {
          statusCode: 200,
          body: {
            success: true,
            data: { message: `Password reset email sent to ${user.email}`, success: true },
            message: 'Password reset email sent successfully',
          },
        }).as('resetPassword');

        cy.openResetPasswordModal(user._id);
        cy.getByTestId(USER_MODALS.CONFIRM_RESET_BTN).click();

        cy.wait('@resetPassword');
        cy.getByTestId(USER_MODALS.RESET_RESULT).should('be.visible');
        cy.getByTestId(USER_MODALS.RESET_RESULT).should('contain', 'successfully');
      });
    });

    it('should show success message and close button after reset', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];

        cy.intercept('POST', API_ENDPOINTS.USER_RESET_PASSWORD.replace('*', user._id), {
          statusCode: 200,
          body: {
            success: true,
            data: { message: 'Reset email sent', success: true },
          },
        }).as('resetPassword');

        cy.openResetPasswordModal(user._id);
        cy.getByTestId(USER_MODALS.CONFIRM_RESET_BTN).click();
        cy.wait('@resetPassword');

        cy.getByTestId(USER_MODALS.CLOSE_RESET_BTN).should('be.visible');
        cy.getByTestId(USER_MODALS.CLOSE_RESET_BTN).click();
        cy.assertModalClosed(USER_MODALS.RESET_PASSWORD_MODAL);
      });
    });
  });
});