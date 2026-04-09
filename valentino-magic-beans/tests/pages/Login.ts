import { expect, Page } from "@playwright/test";

export const login = async (page: Page, email: string, password: string) => {
  await page.locator("[data-test-id='login-email-input']").fill(email);
  await page.locator("[data-test-id='login-password-input']").fill(password);
  await page.locator("[data-test-id='login-submit-button']").click();
};

export const verifySuccessfulLogin = async (page: Page) => {
  await expect(page).toHaveURL("/");
};
