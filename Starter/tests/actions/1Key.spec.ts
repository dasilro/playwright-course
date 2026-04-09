import { test, expect } from "@playwright/test";

test("Fill actions", async ({ page }) => {
  await page.goto("FeedBackForm.html");
  const nameField = page.getByRole("textbox", { name: "name" });
  await nameField.fill("Alex");
  await nameField.fill("John");

  await nameField.type("Alex"); // Don't clear the field, just type the text
  await nameField.press("A");

  await page.close();
});

test("Key actions", async ({ page }) => {
  await page.goto("FeedBackForm.html");
  const nameField = page.getByRole("textbox", { name: "name" });
  await nameField.fill("Alex");
  await page.keyboard.down("Escape");
  await expect(nameField).toBeEmpty();
  await page.close();
});
