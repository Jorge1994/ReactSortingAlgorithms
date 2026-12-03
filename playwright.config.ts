import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  workers: 3,
  use: {
    baseURL: 'http://127.0.0.1:4175/sortviz/',
    reducedMotion: 'reduce',
  },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'webkit', use: devices['Desktop Safari'] },
  ],
  webServer: {
    command: 'npm run build -- --base /sortviz/ --outDir tmp/sortviz-e2e && node e2e/serve-static.mjs',
    url: 'http://127.0.0.1:4175/sortviz/',
    timeout: 60_000,
  },
});
