import { test, expect } from "@playwright/test";

test("Complex button test - wrong approach", async ({ page }) => {
  await page.goto("ComplexButton.html");
  const button = page.getByRole("button");

  const isVisible = await button.isVisible();
  expect.soft(isVisible).toBeTruthy();

  const isEnabled = await button.isEnabled();
  expect.soft(isEnabled).toBeTruthy();

  await button.click();
  await page.close();
});

test("Complex button test - wrong approach - with good results", async ({
  page,
}) => {
  await page.goto("ComplexButton.html");
  const button = page.getByRole("button");

  await button.click();

  const isVisible = await button.isVisible();
  expect.soft(isVisible).toBeTruthy();

  const isEnabled = await button.isEnabled();
  expect.soft(isEnabled).toBeTruthy();

  await button.click();
  await page.close();
});

test("Complex button test - good approach", async ({ page }) => {
  await page.goto("ComplexButton.html");
  const button = page.getByRole("button");

  await expect(button).toBeVisible();
  await expect(button).toBeEnabled();

  await button.click();
  await expect(page.locator("#myLabel")).toBeVisible();

  await page.close();
});
