import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("");
});

test.beforeAll(async () => {
  await new Promise((r) => setTimeout(r, 1000));
});

test("Get by Role practice - heading", async ({ page }) => {
  const servicesHeading = page.getByRole("heading", {
    name: "our services",
  });

  await expect(servicesHeading).toBeVisible();
  await page.close();
});

test("Get by Role - list", async ({ page }) => {
  const list = page.getByRole("list");

  await expect(list).toBeVisible();

  const listItems = await list.getByRole("listitem").all();
  for (const listItem of listItems) {
    const itemText = await listItem.textContent();
    expect(itemText).toBeTruthy();
  }
  await page.close();
});

test("Get by Role - buttons", async ({ page }) => {
  // Arrange
  const acceptCookiesButton = page.getByRole("button", {
    name: "Accept",
    exact: true,
  });
  const declineCookiesButton = page.getByRole("button", {
    name: "decline",
  });

  // Act
  await acceptCookiesButton.click();

  // Assert
  await expect(acceptCookiesButton).not.toBeVisible();
  await expect(declineCookiesButton).not.toBeVisible();

  await page.close();
});

test("Get by Role - link", async ({ page }) => {
  const acceptCookiesButton = page.getByRole("button", {
    name: "Accept",
    exact: true,
  });
  await acceptCookiesButton.click();

  await page
    .getByRole("link", {
      name: "Go to Feedback Form",
    })
    .click();

  // Assert
  const url = page.url();
  expect(url).toContain("FeedBack");
  await page.close();
});
