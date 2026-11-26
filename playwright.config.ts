import { defineConfig, devices } from '@playwright/test';
import appConfig from './config/config.json';
import dotenv from 'dotenv';

dotenv.config({ path: '../FastAPI/.env' });

const environment = appConfig.activeEnvironment as keyof typeof appConfig.environments;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: appConfig.environments[environment].baseurl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
