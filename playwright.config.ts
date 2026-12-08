import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://127.0.0.1:8961/' },
  webServer: {
    command: 'npm exec vite -- preview --host 127.0.0.1 --port 8961 --strictPort --base /',
    url: 'http://127.0.0.1:8961/',
    reuseExistingServer: false,
  },
});
