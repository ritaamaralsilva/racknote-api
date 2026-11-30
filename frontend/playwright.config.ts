import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: !!process.env['CI'],
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:14200',
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
  },
  webServer: [
    {
      command: 'cd ../backend && ./mvnw spring-boot:run -Dspring-boot.run.profiles=local-review -Dspring-boot.run.arguments=--server.port=18080',
      url: 'http://127.0.0.1:18080/racknote/alive',
      timeout: 120_000,
      reuseExistingServer: false,
    },
    {
      command: 'npm start -- --host 127.0.0.1 --port 14200 --proxy-config e2e/proxy.conf.json',
      url: 'http://127.0.0.1:14200',
      timeout: 120_000,
      reuseExistingServer: false,
    },
  ],
});
