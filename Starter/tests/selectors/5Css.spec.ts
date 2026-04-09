import { test, expect } from "@playwright/test";

test("Css selectors", async ({ page }) => {
  await page.goto("");

  const welcomeMessage = page.locator("header").locator("h1");
  const welcomeMessageText = await welcomeMessage.textContent();
  expect(welcomeMessageText).toContain("Welcome");

  const welcomeMessage2 = page.locator("header > h1");
  const welcomeMessageText2 = await welcomeMessage2.textContent();
  expect(welcomeMessageText2).toContain("Welcome");

  // select by css id
  const cookieBanner = page.locator("#cookie-banner");
  await expect(cookieBanner).toBeVisible();

  // select by css class:
  const acceptCookiesButton = page.locator(".accept");
  await acceptCookiesButton.click();
  expect(cookieBanner).not.toBeVisible();

  await page.close();
});
