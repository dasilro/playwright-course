import { test, expect } from "@playwright/test";

test("Get by test id - accept cookies", async ({ page }) => {
  await page.goto("");
  const acceptCookies = page.getByTestId("accept-cookies");
  await expect(acceptCookies).toBeVisible();

  await acceptCookies.click();
  await expect(acceptCookies).not.toBeVisible();

  await page.close();
});
