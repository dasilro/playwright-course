import { test } from "@playwright/test";

test.beforeEach(() => {
  console.log("Called before all tests");
});

test.describe("Form is completed correctly", () => {
  test.beforeEach(() => {
    console.log("Called before tests inside this describe block");
  });
  test("With all fields", async () => {});

  test("With minimal fields", async () => {});

  test("Fields are completed", async () => {});

  test.describe("Error while saving data", () => {
    test("Network error", async () => {});

    test("Invalida data", async () => {});

    test("Unnown error", async () => {});
  });
});

test.describe.skip("Form is saved correctly", () => {
  test("With all fields", async () => {});

  test("With minimal fields", async () => {});

  test("Fields are completed", async () => {});
});
