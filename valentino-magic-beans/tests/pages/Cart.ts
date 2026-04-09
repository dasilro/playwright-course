import { expect, type Page } from "@playwright/test";

export const assertProduct = async (page: Page, heading: string) => {
  const firsProductHeading = page.getByRole("heading", {
    name: heading,
  });
  await expect(firsProductHeading).toBeVisible();
};

export const getSubTotal = async (page: Page): Promise<Number> => {
  const subTotalWrapper = page
    .getByText("Subtotal")
    .locator("..")
    .locator(".font-semibold");
  const subtotal = await subTotalWrapper.textContent();
  return Number(subtotal?.substring(1));
};
