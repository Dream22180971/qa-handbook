import { defineConfig } from '@playwright/test';

const useChromium = process.env.PW_CHANNEL === 'chromium';

export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  expect: { timeout: 6000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    headless: true,
    ...(useChromium ? {} : { channel: 'chrome' }),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node server.mjs',
    url: 'http://127.0.0.1:4173/api/health',
    reuseExistingServer: !process.env.CI,
    timeout: 20000,
    env: { PORT: '4173', PAYMENT_DELAY_MS: '60' },
  },
});
