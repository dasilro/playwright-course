import test, { expect } from "@playwright/test";

test("Get by text practice", async ({ page }) => {
  await page.goto("FeedBackForm.html");

  const title = page.getByText("Feedback Form").first();

  await expect(title).toBeVisible();

  await page.close();
});

test("Get by text practice - error messages", async ({ page }) => {
  await page.goto("FeedBackForm.html");

  const emailValidationMessage = page.getByText("Invalid email format").first();

  await expect(emailValidationMessage).toBeHidden();

  await page.getByRole("textbox", { name: "email" }).fill("invalid-email");

  await expect(emailValidationMessage).toBeVisible();

  await page.getByRole("textbox", { name: "email" }).fill("test@email.com");

  await expect(emailValidationMessage).toBeHidden();

  await page.close();
});

test("Get by text practice - hidden elements", async ({ page }) => {
  await page.goto("FeedBackForm.html");

  const hiddenButton = page.getByText("Hidden feature").first();

  await expect(hiddenButton).toBeHidden();

  const hiddenButtonText = await hiddenButton.textContent();

  expect(hiddenButtonText).toBe("Hidden feature");

  // Won't work because the element is hidden, so it can't be found by role
  //   const hiddenButtonWithRole = page.getByRole("button", {
  //     name: "Hidden feature",
  //   });

  //   const hiddenButtonWithRoleWithRoleText = hiddenButtonWithRole.textContent();

  await page.close();
});
