import { test, expect } from "@playwright/test";

test("Check actions", async ({ page }) => {
  await page.goto("FeedBackForm.html");
  const checkBox = page.getByRole("checkbox", {
    name: "I agree to the site's Terms of Service",
  });

  await checkBox.check();
  await checkBox.uncheck();

  await expect(checkBox).not.toBeChecked();
  await page.close();
});

test("Selection actions", async ({ page }) => {
  await page.goto("FeedBackForm.html");
  const improvementInput = page.getByLabel("Areas for Improvement (optional):");
  improvementInput.selectOption("content");

  await expect(improvementInput).toHaveValue("content");

  improvementInput.selectOption(["content", "presentation"]);

  await expect(improvementInput).toHaveValues(["content", "presentation"]);
  await page.close();
});
