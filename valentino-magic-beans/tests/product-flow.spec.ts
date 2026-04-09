import { test, expect } from "@playwright/test";
import { assertProduct, getSubTotal } from "./pages/Cart";
import { addProductToCart } from "./pages/Products";
import {
  addContactInfo,
  addPaymentInfo,
  addShippingAddress,
  placeOrder,
  testValues,
} from "./pages/Checkout";
import { clickTrackOrder, fillOrderIdAndEmail } from "./pages/Contact";

test("Complete workflow for product order", async ({ page }) => {
  await page.goto("/products");
  const addedProduct = await addProductToCart(page, 1);
  await page
    .locator('[data-test-id="header-cart-button"]')
    .getByRole("button")
    .click();

  await assertProduct(page, addedProduct.name!);

  const subtotal = await getSubTotal(page);
  expect(subtotal.toString()).toBe(addedProduct.price);

  await page.getByRole("button", { name: "Proceed to Checkout" }).click();

  await addContactInfo(page);
  await addPaymentInfo(page);
  await addShippingAddress(page);
  await placeOrder(page);

  // get order id
  const orderWrapper = page.getByText("Your Order ID is:").locator("..");
  const orderId = await orderWrapper
    .getByRole("paragraph")
    .nth(1)
    .textContent();

  // open the contact page
  await page.getByRole("button", { name: "Track Your Order" }).click();
  await fillOrderIdAndEmail(page, orderId!, testValues.email);
  await clickTrackOrder(page);

  // check if ordered item is returned
  const firstOrder = page.getByText(addedProduct.name!);
  await expect(firstOrder).toBeVisible();

  await page.close();
});

test("Complete workflow for product order - with steps", async ({ page }) => {
  await page.goto("/products");

  let addedProduct: Awaited<ReturnType<typeof addProductToCart>> = {} as any;
  await test.step("add product to cart", async () => {
    addedProduct = await addProductToCart(page, 1);
  });

  await test.step("go to checkout page", async () => {
    await page
      .locator('[data-test-id="header-cart-button"]')
      .getByRole("button")
      .click();
    await page.getByRole("button", { name: "Proceed to Checkout" }).click();
  });

  await test.step("complete checkout information", async () => {
    await addContactInfo(page);
    await addPaymentInfo(page);
    await addShippingAddress(page);
    await placeOrder(page);
  });

  // get order id
  let orderId: string | null = "";
  await test.step("get order id", async () => {
    const orderWrapper = page.getByText("Your Order ID is:").locator("..");
    orderId = await orderWrapper.getByRole("paragraph").nth(1).textContent();
  });

  // open the contact page
  await test.step("track order", async () => {
    await page.getByRole("button", { name: "Track Your Order" }).click();
    await fillOrderIdAndEmail(page, orderId!, testValues.email);
    await clickTrackOrder(page);
  });

  // check if ordered item is returned
  await test.step("assert ordered item is returned", async () => {
    const firstOrder = page.getByText(addedProduct.name!);
    await expect(firstOrder).toBeVisible();
  });

  await page.close();
});
