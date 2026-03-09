import { defineConfig } from '@playwright/test';

export default defineConfig({

  // Run only this test file
  //testMatch: "**/alert.test.ts",

  // Browser & test settings
  use: {
    browserName: 'chromium',
    headless: false,

    // Always capture
    screenshot: "only-on-failure",
    video: "retain-on-failure",
   // trace: "on"   // Helpful for debugging
  },
  retries : 0, // No retries for failed tests

  // Reports
  reporter: [
    ["dot"],
    ["json", { outputFile: "jsonReports/jsonReport.json" }],
    ["html", { open: "always" }]
  ],

  // Single browser project
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" }
    }
  ],

});