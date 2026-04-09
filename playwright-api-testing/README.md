# Playwright E-commerce Testing

This project uses Playwright to test an e-commerce application.

## Setup

1. Install dependencies: `npm install`
2. Install browsers: `npx playwright install`
3. Update the `baseURL` in `playwright.config.ts` to point to your e-commerce application.

## Running Tests

- Run all tests: `npm test`
- Run tests in UI mode: `npx playwright test --ui`
- Generate code: `npx playwright codegen <url>`

## Test Structure

- `tests/ecommerce.spec.ts`: Basic e-commerce tests including login, product browsing, cart, and checkout.