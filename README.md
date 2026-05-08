# Cypress Test Project for Colmeia QA

This project contains automated tests for the Colmeia QA application using Cypress.

## Test Structure

### Smoke Tests

Located in `cypress/e2e/smoke/`

- Tests for functionalities that are poorly implemented, incomplete, or known to fail
- Used to identify and document existing bugs or missing features
- Run to confirm issues before fixes are applied

### Regression Tests

Located in `cypress/e2e/regression/`

- More detailed tests to ensure no regressions
- Cover critical user journeys and edge cases
- Run after smoke tests pass

### Security Tests

Located in `cypress/e2e/security/`

- Tests related to security features
- Validate authentication, authorization, and data protection

## Architecture

This project follows the Page Object Model (POM) pattern for better maintainability and reusability:

- **Page Objects** (`cypress/support/pages/`): Contain selectors and locators for UI elements on specific pages.
- **Actions** (`cypress/support/actions/`): Encapsulate user interactions and business logic, using Page Objects to interact with the UI.

This separation allows for easy updates when the UI changes and promotes code reuse across tests.

## Setup

1. Install dependencies: `npm install`
2. Configure environment variables in `.env`:
   - `BASE_URL`: Application URL
   - `BASE_LOGIN`: Login email
   - `BASE_PASSWORD`: Login password

## Running Tests

- Open Cypress UI: `npx cypress open`
- Run all tests: `npx cypress run`

## Fixtures

Test data is stored in `cypress/fixtures/` as JSON files.

## Support

Actions and page objects are in `cypress/support/` for reusability.
