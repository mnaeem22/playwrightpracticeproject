import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './tests',
  testMatch: ['**/calendar.test.ts'],  

  timeout: 30000,
  retries: 0,
  fullyParallel: true,
  

  reporter: [
    ['dot'],
    ['json', { outputFile: 'jsonReports/jsonReport.json' }],
    ['html', { open: 'always' }]
  ],

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        headless: false,
        launchOptions: {
          slowMo: 1000
        },
        screenshot: 'on',
        video: 'retain-on-failure',
        trace: 'retain-on-failure'
      }
    }
  ]
  

});