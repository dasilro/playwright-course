import { expect, test } from "@playwright/test";

test("create order", async ({ request }) => {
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
            "productId": "504",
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