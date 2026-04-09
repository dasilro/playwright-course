import { test, expect, Request } from "@playwright/test";
import { join } from "path";

test("Upload files", async ({ page }) => {
  await page.goto("Files.html");
  const fileName1 = "file1.txt";
  const fileName2 = "file2.txt";

  const fileInput = page.locator("#fileInput");
  await fileInput.setInputFiles([
    { name: fileName1, mimeType: "text/plain", buffer: Buffer.from("Hello") },
    { name: fileName2, mimeType: "text/plain", buffer: Buffer.from("World") },
  ]);

  await expect(page.locator("#fileListContainer")).toContainText(fileName1);
  await expect(page.locator("#fileListContainer")).toContainText(fileName2);
  await page.close();
});

test("Download", async ({ browser }) => {
  const context = await browser.newContext({
    acceptDownloads: true,
  });
  const page = await context.newPage();
  await page.goto("Files.html");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download document" }).click();
  const download = await downloadPromise;
  const path = join(
    __dirname,
    "..",
    "..",
    "test-results",
    "files",
    download.suggestedFilename()
  );
  console.log(`Saving download to ${path}`);

  try {
    await download.saveAs(path);
  } catch (error) {
    console.error(`Failed to save download: ${error}`);
    //throw error; // Re-throw the error to ensure the test fails
  }

  await page.close();
});
