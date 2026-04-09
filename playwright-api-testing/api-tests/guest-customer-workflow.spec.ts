import { expect, test } from "@playwright/test";

test("browse products and create an order", async ({ request }) => {
  // Get all products
  const productsResponse = await request.get("/products");    
  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();
  expect(productsBody).toHaveProperty("success", true);
  expect(productsBody).toHaveProperty("data");
  expect(Array.isArray(productsBody.data)).toBe(true);
  expect(productsBody.data.length).toBeGreaterThan(0);

  // Find a product with stock > 0
  const products = productsBody.data;
  const availableProduct = products.find((product: { stock: number }) => product.stock > 0);
  expect(availableProduct).toBeDefined();

  // Create an order with the available product
  const orderPayload = {
    "customerDetails": {
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "address": "1234 Main St.",
        "city": "Rhyolite",
        "zipCode": "89003",
        "country": "United States"
    },
    "items": [
        {
            "productId": availableProduct.id,
            "quantity": 1
        }
    ]
  }
  const orderResponse = await request.post("/orders", {
    data: orderPayload,
  });    
   expect(orderResponse.status()).toBe(201);
  const orderBody = await orderResponse.json();
  
  // Validate response
  expect(orderBody).toHaveProperty("success", true);
  expect(orderBody).toHaveProperty("data");
  expect(orderBody.data).toHaveProperty("orderId"); 
});