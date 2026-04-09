import { test } from "@playwright/test";

test("With all fields", { tag: "@Field" }, async () => {});

test("With minimal fields", { tag: ["@Field", "@Minimal"] }, async () => {});

test("Fields are completed", async () => {});

test.describe("Error while saving data", { tag: "@Error" }, () => {
  test("Network error", async () => {});

  test("Invalida data", async () => {});

  test("Unnown error", async () => {});
});
