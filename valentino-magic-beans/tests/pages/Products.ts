import { type Page } from "@playwright/test";

export const addProductToCart = async (page: Page, index: number) => {
  const productWrapper = page.locator(".p-6").nth(index);
  const productName = await productWrapper
    .getByRole("heading")
    .first()
    .textContent();
  const productPrice = await productWrapper.locator(".font-bold").textContent();
  const firstButton = productWrapper.getByRole("button", {
    name: "Add to Cart",
  });

  await firstButton.click();

  return { name: productName!, price: productPrice?.substring(1) };
};
