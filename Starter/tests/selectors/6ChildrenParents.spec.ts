import { test, expect } from "@playwright/test";

test("Child locator", async ({ page }) => {
  await page.goto("");

  const servicesList = page.getByRole("list");
  const serviceItems = await servicesList.getByRole("listitem").all();
  expect(serviceItems.length).toBeGreaterThan(0);

  // with css selectors:
  const servicesList2 = await page.locator("ul > li").all();
  expect(servicesList2.length).toBeGreaterThan(0);
  for (const service of servicesList2) {
    console.log(await service.textContent());
  }

  await page.close();
});

test("Parent locator", async ({ page }) => {
  await page.goto("");
  const acceptCookiesButton = page.getByTestId("accept-cookies");
  const cookieBanner = acceptCookiesButton.locator("..");

  await acceptCookiesButton.click();

  expect(cookieBanner).not.toBeVisible();

  await page.close();
});

test("Nth element locator", async ({ page }) => {
  await page.goto("");
  const buttons = page.getByRole("button");
  const acceptCookiesButton = buttons.first();
  const declineCookiesButton = buttons.last();

  await acceptCookiesButton.click();
  expect(declineCookiesButton).not.toBeVisible();

  await page.close();
});

test("Nth element locator - list items", async ({ page }) => {
  await page.goto("");
  const listItems = page.getByRole("listitem");
  const thirdItem = listItems.nth(2);

  console.log(await thirdItem.textContent());

  await page.close();
});
