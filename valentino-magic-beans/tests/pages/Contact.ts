import { Page } from "@playwright/test";

export const fillOrderIdAndEmail = async (
  page: Page,
  orderId: string,
  email: string
) => {
  await page.locator('[data-test-id="contact-order-id-input"]').fill(orderId);
  await page.locator('[data-test-id="contact-email-input"]').fill(email);
};

export const clickTrackOrder = async (page: Page) => {
  await page.locator('[data-test-id="contact-track-order-button"]').click();
};
