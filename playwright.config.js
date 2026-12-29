import { defineConfig } from '@playwright/test';

// Browser checks run in the installed Microsoft Edge, plus WebKit (Safari's engine) for the iPhone checks.
// WebKit needs one download: npx playwright install webkit
export default defineConfig({
  testDir: 'e2e',
  timeout: 120_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'edge-mobile',
      use: { channel: 'msedge', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    },
    {
      name: 'edge-desktop',
      testIgnore: 'iphone.spec.js',
      use: { channel: 'msedge', viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'iphone-webkit',
      testMatch: 'iphone.spec.js',
      use: { browserName: 'webkit', viewport: { width: 390, height: 664 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
