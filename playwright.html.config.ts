import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

export default defineConfig({
  ...baseConfig,
  reporter: [
    ['html', { open: 'always', outputFolder: 'playwright-report/html' }],
  ],
});
