import { test, expect, Page } from "@playwright/test";

test("Test 1 ", async () => {
  console.log("test 1");
});

// If we use the only annotation, only that test will be executed and the rest of the tests will be ignored. This is useful when we want to focus on a specific test during development or debugging. However, it should be used with caution as it can lead to incomplete test runs if left in the code accidentally.
// test.only("Test 2 ", async () => {
//   console.log("test 2");
// });

test("Test 3 ", async () => {
  console.log("test 3");
});

test("Test 4 ", async () => {
  console.log("test 4");
});
