import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright Test Configuration for Otaku Solutions
 *
 * Test structure:
 * - tests/e2e/mcp/ - MCP server health and tool tests
 * - tests/e2e/playground/ - Playground functionality tests
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false, // MCP tests need sequential execution
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Single worker for MCP tests
  reporter: [["html", { open: "never" }], ["list"]],

  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "mcp-health",
      testDir: "./tests/e2e/mcp",
      testMatch: /.*health\.spec\.ts/,
      // No webServer needed - MCP tests run against external server
    },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
      testIgnore: /.*mcp.*/, // Ignore MCP tests in browser project
    },
  ],

  // Web server for browser tests (not MCP tests)
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
