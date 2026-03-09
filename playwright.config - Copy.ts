import { PlaywrightTestConfig } from "@playwright/test";

const config: PlaywrightTestConfig = {
  testMatch: "**/updatefirstname.test.ts",
  use: {
    headless: false,
    screenshot: "on",  // or "off", "only-on-failure"
    "video": "on"  // or "off", "only-on-failure"
  },
  reporter: [
    ["dot"],
    ["json", { outputFile: "jsonReports/jsonReport.json" }],
    ["html", { open: "never" }]
  ],
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" }
    }
  ]
};
