import { test, expect, Request } from "@playwright/test";

test.use({
  baseURL: "",
});

test("Monitor requests from inside a page - playwright.dev", async ({
  page,
}) => {
  const requests: Request[] = [];
  const addRequest = (request: Request) => {
    requests.push(request);
  };
  page.on("request", addRequest);

  await page.goto("https://playwright.dev");

  requests.forEach((request) => {
    console.log(`Request: ${request.resourceType()} ${request.url()}`);
  });
  await page.close();
});

test.fail("Check for failed requests", async ({ page }) => {
  page.on("requestfailed", (request) => {
    expect(
      request,
      `failed request to ${request.url()} with error ${
        request.failure()?.errorText
      }`
    ).toBeUndefined();
  });
  await page.goto("http://localhost:5000/Events.html");
  await page.getByRole("button", { name: "Call wrong server" }).click();
  await page.waitForTimeout(500);
  await page.close();
});
