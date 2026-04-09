import { test, expect } from "@playwright/test";
import { addProductToCart } from "../pages/Products";
import { assertProduct, getSubTotal } from "../pages/Cart";

test("Item is added to the shopping cart", async ({ page }) => {
  await page.goto("/products");
  const addedProduct = await addProductToCart(page, 1);
  await page
    .locator('[data-test-id="header-cart-button"]')
    .getByRole("button")
    .click();

  await assertProduct(page, addedProduct.name!);

  const subtotal = await getSubTotal(page);
  expect(subtotal.toString()).toBe(addedProduct.price);

  await page.close();
});
