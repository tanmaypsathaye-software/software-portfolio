import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './location-united-kingdom',
  testMatch: [
    'response-values-not-empty-test.ts',
    'response-values-data-type-test.ts',
    'response-total-time-taken-test.ts',
  ],
  timeout: 100_000,
  reporter: 'html',
  use: {
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});