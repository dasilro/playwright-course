import { test, expect, Page } from "@playwright/test";

test.beforeAll(() => {
  console.log("Setting up Data base connection");
});

test.beforeEach(() => {
  console.log("Before each action");
});

test("Test 1 ", async () => {
  console.log("Add something to DB 1");
});

test("Test 2 ", async () => {
  console.log("Add something to DB 2");
});

test.afterAll(() => {
  console.log("Close Data base connection");
});

test.afterEach(() => {
  console.log("Clean DB");
});
