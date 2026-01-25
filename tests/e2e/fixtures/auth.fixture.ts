import { test as base, expect, Page } from "@playwright/test";

/**
 * Authentication Fixture
 *
 * Provides an authenticated page for tests that require user login.
 *
 * Note: For full authentication testing, you'll need to either:
 * 1. Use a test Google account and automate OAuth
 * 2. Set up mock auth tokens
 * 3. Use saved auth state from .auth directory
 */

export const test = base.extend<{ authenticatedPage: Page }>({
  authenticatedPage: async ({ page }, use) => {
    // Navigate to playground
    await page.goto("/playground");

    // If redirected to login, we need auth setup
    if (page.url().includes("/login")) {
      throw new Error(
        "Authentication required. Set up auth state first using `npx playwright codegen --save-storage=.auth/user.json`"
      );
    }

    await use(page);
  },
});

export { expect };
