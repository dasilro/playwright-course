import { test, expect, Page } from "@playwright/test";

test.skip("Testing for an unfinished feature ", async () => {});

test.fixme("Fix faulty test ", async () => {
  console.log("This test won't be run");
});

test("Mobile features", async ({ page, isMobile }) => {
  test.skip(isMobile == false, "This test is only for mobile devices");
});
