import { test } from "@playwright/test";

test.use({
  locale: "it-IT",
});

test("Using file config", async ({ page }) => {
  await page.goto("https://www.google.com/");
});

test.describe("Grouped tests", () => {
  test.use({
    locale: "de-DE",
  });

  test("Using config from describe block", async ({ page }) => {
    await page.goto("https://www.google.com/");
  });
});

// test("Setting options - wrong approach", async ({ page }) => {
//   test.use({
//     locale: "fr-FR",
//   });

//   await page.goto("https://www.google.com/");
// });

test("Setting options inside the test", async ({ browser }) => {
  const context = await browser.newContext({
    locale: "fr-FR",
  });

  const page = await context.newPage();
  await page.goto("https://www.google.com/");
});
