import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for https://practicesoftwaretesting.com
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  /* Run tests in files in parallel, and tests within a file in parallel too */
  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,

  /* Retry a failed test 2 more times before marking it as failed */
  retries: 2,

  /* Run tests in parallel using 2 worker instances */
  workers: 2,

  /* Max time for one test (incl. retries are counted separately) */
  timeout: 60_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],

  /* Shared settings for all the projects below */
  use: {
    baseURL: 'https://practicesoftwaretesting.com',
    headless: true,
    testIdAttribute: 'data-test',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Cross-browser projects: Chrome, Firefox, Safari (WebKit) */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
