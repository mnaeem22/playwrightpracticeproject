import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  projects: [{
    name: 'chromium',
    use: {
      browserName: 'chromium',
      ...devices['Desktop Chrome']
    }
  },
  {
    name: 'firefox',
    use: {
      browserName: 'firefox',
      ...devices['Desktop Firefox']
    }
  }],

  //testDir: './pages/pomtests',
  //testMatch: ["pages/pomtests/addToCartUsingFixtures.test.ts"],  
  use: {
    baseURL: "https://ecommerce-playground.lambdatest.io/index.php?",
    headless: false,
    screenshot: 'on',
    video: 'on'
  },

  timeout: 30000,
  retries: 0,
  fullyParallel: true,
  

  reporter: [
    ['dot'],
    ['json', { outputFile: 'jsonReports/jsonReport.json' }],
    ['html', { open: 'always' }]
  ]

  // projects: [
  //   {
  //     name: 'chromium',
  //     use: {
  //       browserName: 'chromium',
  //       headless: false,
  //       launchOptions: {
  //         slowMo: 1000
  //       },
  //       screenshot: 'on',
  //       video: 'retain-on-failure',
  //       trace: 'retain-on-failure'
  //     }
  //   }
  // ]
  

});