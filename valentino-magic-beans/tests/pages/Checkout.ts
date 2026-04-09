export const testValues = {
  firstName: "John",
  lastName: "Doe",
  email: "test@test.com",
  address: "123 Main St",
  city: "New York",
  zipCode: "12345",
  country: "USA",
  payment: {
    nameOnCard: "John Doe",
    cardNumber: "1231 2321 3213 2131",
    expiry: "12/35",
    cvc: "123",
  },
};

export const addContactInfo = async (page: any) => {
  await page
    .locator('[data-test-id="checkout-firstname-input"]')
    .fill(testValues.firstName);
  await page
    .locator('[data-test-id="checkout-lastname-input"]')
    .fill(testValues.lastName);
  await page
    .locator('[data-test-id="checkout-email-input"]')
    .fill(testValues.email);
};

export const addShippingAddress = async (page: any) => {
  await page
    .locator('[data-test-id="checkout-address-input"]')
    .fill(testValues.address);
  await page
    .locator('[data-test-id="checkout-city-input"]')
    .fill(testValues.city);
  await page
    .locator('[data-test-id="checkout-zipcode-input"]')
    .fill(testValues.zipCode);
  await page
    .locator('[data-test-id="checkout-country-input"]')
    .fill(testValues.country);
};

export const addPaymentInfo = async (page: any) => {
  await page
    .locator('[data-test-id="checkout-cardname-input"]')
    .fill(testValues.payment.nameOnCard);
  await page
    .locator('[data-test-id="checkout-cardnumber-input"]')
    .fill(testValues.payment.cardNumber);
  await page
    .locator('[data-test-id="checkout-cardexpiry-input"]')
    .fill(testValues.payment.expiry);
  await page
    .locator('[data-test-id="checkout-cardcvc-input"]')
    .fill(testValues.payment.cvc);
};

export const placeOrder = async (page: any) => {
  await page.locator('[data-test-id="place-order-button"]').click();
};
