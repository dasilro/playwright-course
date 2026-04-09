import { test, expect, chromium } from "@playwright/test";

test("Intro heading has correct text", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await page.getByRole("link", { name: "Docs" }).click();
  const heading = page.getByRole("heading", {
    name: "IntroductionDirect link to",
  });

  await expect(heading).toHaveText("Introduction");
  await page.close();
});

test("Close cookies", async ({ page }) => {
  await page.goto("https://www.udemy.com/");
  await page.getByRole("button", { name: "OK", exact: true }).click();
  await page.close();
});

test("Browser fixture", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://www.udemy.com/");
  await page.close();
});

// test("Create page manually", async ({}) => {
//   const browser = await chromium.launch();
//   const context = await browser.newContext();
//   const page = await context.newPage();
//   await page.goto("https://www.udemy.com/");
//   await page.close({ runBeforeUnload: true });
// });
