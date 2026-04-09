import { test } from "@playwright/test";

test("Get by label practice - insideforms", async ({ page }) => {
  await page.goto("FeedBackForm.html");

  const name = page.getByLabel("name");
  await name.fill("John");

  const email = page.getByLabel("email");
  await email.fill("john@test.com");

  await page.close();
});
