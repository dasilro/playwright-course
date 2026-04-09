import { test, expect, Page } from "@playwright/test";

test.beforeAll(() => {
  console.log("Before all action");
});

test.beforeEach(() => {
  console.log("Before each action");
});

test("Test 1 ", async () => {
  console.log("Running test 1");
});

test("Test 2 ", async () => {
  console.log("Running test 2");
});

test.afterAll(() => {
  console.log("After all action");
});

test.afterEach(() => {
  console.log("After each action");
});
