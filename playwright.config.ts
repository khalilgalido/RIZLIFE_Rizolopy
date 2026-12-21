import { defineConfig } from "@playwright/test";

// Browser tests run against the production build: run `npm run build` first.
// They use the installed Chrome. Set PW_CHANNEL="" to use Playwright's own Chromium instead.
const channel = process.env.PW_CHANNEL ?? "chrome";

export default defineConfig({
  testDir: "e2e",
  outputDir: "test-results",
  fullyParallel: true,
  workers: process.env.CI ? 2 : "50%",
  timeout: 30_000,
  reporter: "line",
  use: {
    baseURL: "http://localhost:4179",
    actionTimeout: 6_000,
    viewport: { width: 1440, height: 900 },
    trace: process.env.PW_TRACE ? "retain-on-failure" : "off", // recording every test doubles the run time
    ...(channel ? { channel } : {}),
  },
  webServer: {
    command: "npx vite preview --port 4179 --strictPort",
    url: "http://localhost:4179",
    reuseExistingServer: true,
  },
});
