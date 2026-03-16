// cypress/support/helpers.ts

import { TIMEOUTS } from './constants';

/**
 * Get element by data-testid
 */
export const getByTestId = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`);
};

/**
 * Get element by data-testid with timeout
 */
export const getByTestIdWithTimeout = (testId: string, timeout = TIMEOUTS.MEDIUM) => {
  return cy.get(`[data-testid="${testId}"]`, { timeout });
};

/**
 * Check if element exists
 */
export const elementExists = (testId: string): Cypress.Chainable<boolean> => {
  return cy.get('body').then(($body) => {
    return $body.find(`[data-testid="${testId}"]`).length > 0;
  });
};

/**
 * Wait for element to be visible
 */
export const waitForElement = (testId: string, timeout = TIMEOUTS.MEDIUM) => {
  return cy.get(`[data-testid="${testId}"]`, { timeout }).should('be.visible');
};

/**
 * Wait for element to disappear
 */
export const waitForElementToDisappear = (testId: string, timeout = TIMEOUTS.MEDIUM) => {
  return cy.get(`[data-testid="${testId}"]`, { timeout }).should('not.exist');
};

/**
 * Type in input with clear
 */
export const typeInInput = (testId: string, text: string) => {
  return cy.get(`[data-testid="${testId}"]`).clear().type(text);
};

/**
 * Clear input
 */
export const clearInput = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).clear();
};

/**
 * Click element
 */
export const clickElement = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).click();
};

/**
 * Click element with force
 */
export const forceClickElement = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).click({ force: true });
};

/**
 * Assert element contains text
 */
export const assertContainsText = (testId: string, text: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('contain', text);
};

/**
 * Assert element has text
 */
export const assertHasText = (testId: string, text: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('have.text', text);
};

/**
 * Assert element is visible
 */
export const assertVisible = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('be.visible');
};

/**
 * Assert element is not visible
 */
export const assertNotVisible = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('not.be.visible');
};

/**
 * Assert element exists
 */
export const assertExists = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('exist');
};

/**
 * Assert element does not exist
 */
export const assertNotExists = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('not.exist');
};

/**
 * Assert element is disabled
 */
export const assertDisabled = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('be.disabled');
};

/**
 * Assert element is enabled
 */
export const assertEnabled = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('not.be.disabled');
};

/**
 * Assert element has class
 */
export const assertHasClass = (testId: string, className: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('have.class', className);
};

/**
 * Assert input has value
 */
export const assertInputValue = (testId: string, value: string) => {
  return cy.get(`[data-testid="${testId}"]`).should('have.value', value);
};

/**
 * Select option from dropdown
 */
export const selectOption = (triggerTestId: string, optionTestId: string) => {
  cy.get(`[data-testid="${triggerTestId}"]`).click();
  cy.get(`[data-testid="${optionTestId}"]`).click();
};

/**
 * Wait for API call
 */
export const waitForApi = (alias: string, timeout = TIMEOUTS.API) => {
  return cy.wait(`@${alias}`, { timeout });
};

/**
 * Intercept and mock API
 */
export const mockApi = (
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  url: string,
  response: any,
  alias: string,
  statusCode = 200
) => {
  cy.intercept(method, url, {
    statusCode,
    body: response,
  }).as(alias);
};

/**
 * Check URL
 */
export const assertUrl = (url: string) => {
  return cy.url().should('include', url);
};

/**
 * Navigate to URL
 */
export const navigateTo = (url: string) => {
  return cy.visit(url);
};

/**
 * Take screenshot
 */
export const takeScreenshot = (name: string) => {
  return cy.screenshot(name);
};

/**
 * Wait for loading to complete
 */
export const waitForLoadingToComplete = (skeletonTestId: string, timeout = TIMEOUTS.LONG) => {
  return cy.get(`[data-testid="${skeletonTestId}"]`, { timeout }).should('not.exist');
};

/**
 * Count elements
 */
export const countElements = (testIdPrefix: string): Cypress.Chainable<number> => {
  return cy.get(`[data-testid^="${testIdPrefix}"]`).then(($elements) => $elements.length);
};

/**
 * Scroll to element
 */
export const scrollToElement = (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`).scrollIntoView();
};

/**
 * Check table row count
 */
export const assertTableRowCount = (bodyTestId: string, count: number) => {
  return cy.get(`[data-testid="${bodyTestId}"] tr`).should('have.length', count);
};

/**
 * Fill form
 */
export const fillForm = (fields: { testId: string; value: string; type?: 'input' | 'select' }[]) => {
  fields.forEach(({ testId, value, type = 'input' }) => {
    if (type === 'input') {
      cy.get(`[data-testid="${testId}"]`).clear().type(value);
    } else {
      cy.get(`[data-testid="${testId}"]`).click();
      cy.contains(value).click();
    }
  });
};