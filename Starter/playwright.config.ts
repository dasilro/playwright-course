import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  reporter: "html",
  fullyParallel: true,
  workers: "75%",
  //workers: 20,
  //grep: /Form/,
  webServer: {
    command: "npm start2",
    url: "http://localhost:5000/",
    reuseExistingServer: true,
  },
  use: {
    baseURL: "http://localhost:5000/",
    headless: false,
    isMobile: false,
    locale: "en-GB",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
  },
  // projects: [
  //   {
  //     name: "chromium",
  //     use: { ...devices["Desktop Chrome"] },
  //     dependencies: ["auth-setup"],
  //   },
  //   {
  //     name: "firefox",
  //     use: { ...devices["Desktop Firefox"] },
  //     dependencies: ["auth-setup"],
  //   },
  //   {
  //     name: "auth-setup",
  //     testMatch: "tests/setup/Auth.setup.ts",
  //   },
  // ],
  // projects: [
  //   {
  //     name: 'chromium',
  //     use: { ...devices['Desktop Chrome'], },
  //     dependencies:[
  //       'auth-setup'
  //     ]
  //   },
  //   {
  //     name: 'firefox',
  //     use: { ...devices['Desktop Firefox'] },
  //     dependencies:[
  //       'auth-setup'
  //     ]
  //   },
  //   {
  //     name: 'auth-setup',
  //     testMatch: 'tests/setup/Auth.setup.ts',
  //   }
  // ]
});
