import { test, expect, APIRequestContext } from '@playwright/test';

// Request context
let apiContext : APIRequestContext;

test.beforeAll(async ({ playwright }) => {
  apiContext = await playwright.request.newContext({
    baseURL: 'https://api.valentinos-magic-beans.click',
    extraHTTPHeaders: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
    },        
  });
});

test.afterAll(async () => {
  await apiContext.dispose();
});

test('has title', async ({ page }) => {
  // Make HTTP request to create new order  
  const newOrderResponse = await apiContext.post('/orders');
  
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);

  // Make HTTP request (postcondition)
  const orderLookupResponse = await apiContext.get('/orders/lookup');
  expect(orderLookupResponse.status()).toBe(403);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
