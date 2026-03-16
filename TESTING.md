# Testing Guide

This project includes comprehensive testing setup with **Jest** for unit/integration tests and **Cypress** for E2E tests.

## 📁 Test Structure

```
├── jest.config.js                    # Jest configuration
├── jest.setup.ts                     # Jest setup file
├── cypress.config.ts                 # Cypress configuration
├── cypress/
│   ├── e2e/
│   │   └── auth/
│   │       ├── login.cy.ts           # Login E2E tests
│   │       ├── logout.cy.ts          # Logout E2E tests
│   │       ├── protected-routes.cy.ts # Route protection tests
│   │       └── session-management.cy.ts # Session tests
│   └── support/
│       ├── commands.ts               # Custom Cypress commands
│       └── e2e.ts                    # E2E support file
└── src/
    └── __tests__/
        ├── mocks/
        │   ├── fileMock.ts           # File import mock
        │   ├── handlers.ts           # MSW API handlers
        │   └── server.ts             # MSW server setup
        ├── utils/
        │   ├── test-utils.tsx        # Custom render utilities
        │   └── factories.ts          # Test data factories
        ├── unit/
        │   └── auth/
        │       ├── AuthContext.test.tsx    # AuthContext tests
        │       ├── tokenManager.test.ts    # Token manager tests
        │       └── LoginPage.test.tsx      # Login page tests
        └── integration/
            ├── auth/
            │   ├── auth-flow.test.tsx      # Auth flow tests
            │   └── protected-routes.test.tsx # Route protection tests
            └── api/
                └── api-interceptor.test.ts  # API interceptor tests
```

## 🚀 Quick Start

### Install Dependencies

```bash
# Jest & Testing Library
npm install -D jest @types/jest ts-jest jest-environment-jsdom
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event

# MSW for API mocking
npm install -D msw

# Cypress
npm install -D cypress @testing-library/cypress

# Utilities
npm install -D identity-obj-proxy start-server-and-test
```

### Add Scripts to package.json

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:unit": "jest --testPathPattern=unit",
    "test:integration": "jest --testPathPattern=integration",
    "test:ci": "jest --ci --coverage --watchAll=false",
    "cypress:open": "cypress open",
    "cypress:run": "cypress run",
    "cypress:run:headed": "cypress run --headed",
    "test:e2e": "start-server-and-test dev http://localhost:5173 cypress:run",
    "test:e2e:open": "start-server-and-test dev http://localhost:5173 cypress:open"
  }
}
```

## 🧪 Running Tests

### Unit Tests

```bash
# Run all unit tests
npm run test:unit

# Run specific test file
npm test -- src/__tests__/unit/auth/AuthContext.test.tsx

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Integration Tests

```bash
# Run all integration tests
npm run test:integration

# Run specific integration test
npm test -- src/__tests__/integration/auth/auth-flow.test.tsx
```

### E2E Tests

```bash
# Open Cypress interactive mode
npm run test:e2e:open

# Run Cypress tests headlessly
npm run test:e2e

# Run specific E2E spec
npm run cypress:run -- --spec "cypress/e2e/auth/login.cy.ts"
```

## 📝 Writing Tests

### Unit Test Example

```tsx
// src/__tests__/unit/components/Button.test.tsx
import { render, screen, fireEvent } from '../../utils/test-utils';
import { Button } from '../../../components/ui/button';

describe('Button', () => {
  it('should render with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByText('Click me')).toBeDisabled();
  });
});
```

### Integration Test Example

```tsx
// src/__tests__/integration/features/user-management.test.tsx
import { render, screen, waitFor } from '../../utils/test-utils';
import userEvent from '@testing-library/user-event';
import UsersPage from '../../../pages/users/UsersPage';

describe('User Management', () => {
  it('should display users list', async () => {
    render(<UsersPage />);
    
    await waitFor(() => {
      expect(screen.getByText('Users')).toBeInTheDocument();
    });
  });

  it('should search users', async () => {
    const user = userEvent.setup();
    render(<UsersPage />);
    
    const searchInput = screen.getByPlaceholderText(/search/i);
    await user.type(searchInput, 'admin');
    
    await waitFor(() => {
      expect(screen.getByText('admin@demo.com')).toBeInTheDocument();
    });
  });
});
```

### E2E Test Example

```typescript
// cypress/e2e/features/user-crud.cy.ts
describe('User CRUD Operations', () => {
  beforeEach(() => {
    cy.loginProgrammatically('admin');
    cy.visit('/users');
    cy.waitForPageLoad();
  });

  it('should create a new user', () => {
    cy.contains('Add User').click();
    
    cy.get('input[name="name"]').type('New User');
    cy.get('input[name="email"]').type('newuser@example.com');
    cy.get('select[name="role"]').select('user');
    
    cy.contains('Save').click();
    
    cy.contains('User created successfully').should('be.visible');
    cy.contains('newuser@example.com').should('be.visible');
  });

  it('should edit an existing user', () => {
    cy.contains('tr', 'admin@demo.com').within(() => {
      cy.contains('Edit').click();
    });
    
    cy.get('input[name="name"]').clear().type('Updated Name');
    cy.contains('Save').click();
    
    cy.contains('User updated successfully').should('be.visible');
  });

  it('should delete a user', () => {
    cy.contains('tr', 'user@demo.com').within(() => {
      cy.contains('Delete').click();
    });
    
    cy.contains('Confirm').click();
    
    cy.contains('User deleted successfully').should('be.visible');
    cy.contains('user@demo.com').should('not.exist');
  });
});
```

## 🔧 Test Utilities

### Custom Render

```tsx
import { render, mockAuthenticatedUser, clearAuthState } from '../utils/test-utils';

// Render with all providers
render(<MyComponent />);

// Render with specific options
render(<MyComponent />, {
  withAuth: false,
  withRouter: true,
  initialEntries: ['/dashboard'],
});

// Mock authenticated user
mockAuthenticatedUser('admin');

// Clear auth state
clearAuthState();
```

### Test Data Factories

```typescript
import { 
  createMockUser, 
  createMockUsers, 
  createMockApiResponse,
  createMockNotification 
} from '../utils/factories';

// Create single user
const user = createMockUser({ role: 'admin' });

// Create multiple users
const users = createMockUsers(10);

// Create API response
const response = createMockApiResponse({ id: 1, name: 'Test' });

// Create notification
const notification = createMockNotification({ type: 'success' });
```

### Cypress Custom Commands

```typescript
// Login via UI
cy.login('admin@demo.com', 'admin123');

// Login programmatically (faster)
cy.loginProgrammatically('admin');

// Logout
cy.logout();

// Check authentication
cy.isAuthenticated().then((isAuth) => {
  expect(isAuth).to.be.true;
});

// Get current user
cy.getCurrentUser().then((user) => {
  expect(user.role).to.equal('admin');
});

// Visit protected route
cy.visitProtected('/dashboard');

// Wait for page load
cy.waitForPageLoad();
```

## 📊 Coverage Reports

```bash
# Generate coverage report
npm run test:coverage

# View coverage report
open coverage/lcov-report/index.html
```

### Coverage Thresholds

The project has the following coverage thresholds configured:

```javascript
coverageThreshold: {
  global: {
    branches: 70,
    functions: 70,
    lines: 70,
    statements: 70,
  },
}
```

## 🎯 Best Practices

### 1. Test Organization
- Place unit tests next to the component or in `__tests__/unit`
- Place integration tests in `__tests__/integration`
- Place E2E tests in `cypress/e2e`

### 2. Naming Conventions
- Unit tests: `*.test.ts` or `*.test.tsx`
- E2E tests: `*.cy.ts`
- Use descriptive test names

### 3. Testing Patterns

```typescript
// Arrange - Act - Assert
it('should do something', () => {
  // Arrange
  const props = { value: 'test' };
  
  // Act
  render(<Component {...props} />);
  
  // Assert
  expect(screen.getByText('test')).toBeInTheDocument();
});
```

### 4. Async Testing

```typescript
// Use waitFor for async operations
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument();
});

// Use findBy for elements that appear async
const element = await screen.findByText('Loaded');
```

### 5. Mocking

```typescript
// Mock modules
jest.mock('../api/axiosInstance');

// Mock functions
const mockFn = jest.fn();
mockFn.mockReturnValue('value');
mockFn.mockResolvedValue('async value');

// Spy on functions
const spy = jest.spyOn(object, 'method');
```

## 🐛 Debugging Tests

### Jest

```bash
# Run with verbose output
npm test -- --verbose

# Run single test
npm test -- -t "test name"

# Debug with node
node --inspect-brk node_modules/.bin/jest --runInBand
```

### Cypress

```typescript
// Add debug statements
cy.log('Debug message');
cy.debug();
cy.pause();

// Take screenshots
cy.screenshot('my-screenshot');
```

## 📚 Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Library](https://testing-library.com/docs/)
- [Cypress Documentation](https://docs.cypress.io/)
- [MSW Documentation](https://mswjs.io/docs/)
