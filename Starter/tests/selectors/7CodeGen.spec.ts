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
