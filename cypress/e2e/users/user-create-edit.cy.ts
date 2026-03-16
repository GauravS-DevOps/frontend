// cypress/e2e/users/user-create-edit.cy.ts

import {
  USERS_PAGE,
  USERS_TABLE,
  USER_MODALS,
  API_ENDPOINTS,
  TEST_DATA,
} from '../../support/constants';

describe('User Create/Edit Modal', () => {
  beforeEach(() => {
    cy.fixture('users.json').as('usersData');

    cy.get('@usersData').then((data: any) => {
      cy.mockUsersApi(data.users, data.stats);
    });
  });

  describe('Create User Modal', () => {
    beforeEach(() => {
      cy.visitUsersPage();
      cy.wait('@getUsers');
      cy.openCreateUserModal();
    });

    it('should open create user modal', () => {
      cy.assertModalOpen(USER_MODALS.CREATE_EDIT_MODAL);
      cy.getByTestId(USER_MODALS.MODAL_TITLE).should('contain', 'Create User');
    });

    it('should display all form fields', () => {
      cy.getByTestId(USER_MODALS.NAME_INPUT).should('be.visible');
      cy.getByTestId(USER_MODALS.EMAIL_INPUT).should('be.visible');
      cy.getByTestId(USER_MODALS.PHONE_INPUT).should('be.visible');
      cy.getByTestId(USER_MODALS.PASSWORD_INPUT).should('be.visible');
      cy.getByTestId(USER_MODALS.ROLE_SELECT).should('be.visible');
      cy.getByTestId(USER_MODALS.STATUS_SELECT).should('be.visible');
    });

    it('should have empty fields initially', () => {
      cy.getByTestId(USER_MODALS.NAME_INPUT).should('have.value', '');
      cy.getByTestId(USER_MODALS.EMAIL_INPUT).should('have.value', '');
      cy.getByTestId(USER_MODALS.PHONE_INPUT).should('have.value', '');
      cy.getByTestId(USER_MODALS.PASSWORD_INPUT).should('have.value', '');
    });

    it('should close modal on cancel', () => {
      cy.getByTestId(USER_MODALS.CANCEL_BTN).click();
      cy.assertModalClosed(USER_MODALS.CREATE_EDIT_MODAL);
    });

    it('should toggle password visibility', () => {
      cy.getByTestId(USER_MODALS.PASSWORD_INPUT).should('have.attr', 'type', 'password');
      cy.getByTestId(USER_MODALS.TOGGLE_PASSWORD).click();
      cy.getByTestId(USER_MODALS.PASSWORD_INPUT).should('have.attr', 'type', 'text');
      cy.getByTestId(USER_MODALS.TOGGLE_PASSWORD).click();
      cy.getByTestId(USER_MODALS.PASSWORD_INPUT).should('have.attr', 'type', 'password');
    });

    describe('Form Validation', () => {
      it('should show error for empty name', () => {
        cy.fillUserForm({
          email: TEST_DATA.USERS.VALID_USER.email,
          phone: TEST_DATA.USERS.VALID_USER.phone,
          password: TEST_DATA.USERS.VALID_USER.password,
        });
        cy.submitUserForm();

        cy.getByTestId(USER_MODALS.NAME_ERROR).should('be.visible');
      });

      it('should show error for invalid email', () => {
        cy.fillUserForm({
          name: TEST_DATA.USERS.VALID_USER.name,
          email: TEST_DATA.USERS.INVALID_EMAIL,
          phone: TEST_DATA.USERS.VALID_USER.phone,
          password: TEST_DATA.USERS.VALID_USER.password,
        });
        cy.submitUserForm();

        cy.getByTestId(USER_MODALS.EMAIL_ERROR).should('be.visible');
      });

      it('should show error for invalid phone', () => {
        cy.fillUserForm({
          name: TEST_DATA.USERS.VALID_USER.name,
          email: TEST_DATA.USERS.VALID_USER.email,
          phone: TEST_DATA.USERS.INVALID_PHONE,
          password: TEST_DATA.USERS.VALID_USER.password,
        });
        cy.submitUserForm();

        cy.getByTestId(USER_MODALS.PHONE_ERROR).should('be.visible');
      });

      it('should show error for weak password', () => {
        cy.fillUserForm({
          name: TEST_DATA.USERS.VALID_USER.name,
          email: TEST_DATA.USERS.VALID_USER.email,
          phone: TEST_DATA.USERS.VALID_USER.phone,
          password: TEST_DATA.USERS.SHORT_PASSWORD,
        });
        cy.submitUserForm();

        cy.getByTestId(USER_MODALS.PASSWORD_ERROR).should('be.visible');
      });

      it('should clear error when user starts typing', () => {
        // Submit empty form to trigger errors
        cy.submitUserForm();
        cy.getByTestId(USER_MODALS.NAME_ERROR).should('be.visible');

        // Start typing
        cy.getByTestId(USER_MODALS.NAME_INPUT).type('Test');
        cy.getByTestId(USER_MODALS.NAME_ERROR).should('not.exist');
      });
    });

    describe('Successful Creation', () => {
      it('should create user with valid data', () => {
        // Mock create API
        cy.intercept('POST', API_ENDPOINTS.USER_CREATE, {
          statusCode: 200,
          body: {
            success: true,
            data: {
              _id: '999',
              ...TEST_DATA.USERS.VALID_USER,
              roleLabel: 'Field Engineer',
              code: 'USR-0999',
              lastLogin: null,
              createdAt: new Date().toISOString(),
            },
            message: 'User created successfully',
          },
        }).as('createUser');

        cy.fillUserForm(TEST_DATA.USERS.VALID_USER);
        cy.submitUserForm();

        cy.wait('@createUser');
        cy.assertModalClosed(USER_MODALS.CREATE_EDIT_MODAL);
      });
    });
  });

  describe('Edit User Modal', () => {
    beforeEach(() => {
      cy.visitUsersPage();
      cy.wait('@getUsers');
    });

    it('should open edit modal with user data pre-filled', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.openEditUserModal(user._id);
        
        cy.getByTestId(USER_MODALS.MODAL_TITLE).should('contain', 'Edit User');
        cy.getByTestId(USER_MODALS.NAME_INPUT).should('have.value', user.name);
        cy.getByTestId(USER_MODALS.EMAIL_INPUT).should('have.value', user.email);
        cy.getByTestId(USER_MODALS.PHONE_INPUT).should('have.value', user.phone);
      });
    });

    it('should have empty password field in edit mode', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];
        
        cy.openEditUserModal(user._id);
        cy.getByTestId(USER_MODALS.PASSWORD_INPUT).should('have.value', '');
      });
    });

    it('should update user successfully', () => {
      cy.get('@usersData').then((data: any) => {
        const user = data.users[0];

        // Mock update API
        cy.intercept('PATCH', `${API_ENDPOINTS.USER_UPDATE.replace('*', user._id)}`, {
          statusCode: 200,
          body: {
            success: true,
            data: { ...user, name: 'Updated Name' },
            message: 'User updated successfully',
          },
        }).as('updateUser');

        cy.openEditUserModal(user._id);
        cy.fillUserForm({ name: 'Updated Name' });
        cy.submitUserForm();

        cy.wait('@updateUser');
        cy.assertModalClosed(USER_MODALS.CREATE_EDIT_MODAL);
      });
    });
  });
});