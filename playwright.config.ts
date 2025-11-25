import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    headless: false,
    baseURL: 'https://opensource-demo.orangehrmlive.com/',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'          // recommended for Allure reports
  },

  reporter: [
    ['list'],                        // Console output
    ['html', { open: 'never' }],     // Playwright's HTML report (optional)
    ['allure-playwright']            // ⬅️ Allure Reporter added
  ],

  outputDir: 'test-results',         // optional but helps organize output
});



