import { test, expect } from "../fixtures/auth.fixture";

/**
 * Playground Chat Tests
 *
 * These tests require authentication and are skipped by default.
 * To enable:
 * 1. Set up auth state: npx playwright codegen --save-storage=.auth/user.json
 * 2. Remove test.skip() from individual tests
 */

test.describe("Playground Chat", () => {
  test.skip("can load playground page", async ({ authenticatedPage }) => {
    await authenticatedPage.goto("/playground");

    // Wait for chat interface to load
    await expect(authenticatedPage).toHaveURL(/.*playground/);
  });

  test.skip("can send a message and receive response", async ({
    authenticatedPage,
  }) => {
    await authenticatedPage.goto("/playground");

    // Wait for chat interface to load
    await authenticatedPage.waitForSelector('[data-testid="chat-input"]', {
      timeout: 10000,
    });

    // Type a message
    await authenticatedPage.fill(
      '[data-testid="chat-input"]',
      "Hello, can you help me?"
    );
    await authenticatedPage.click('[data-testid="send-button"]');

    // Wait for response (may take time for LLM)
    await authenticatedPage.waitForSelector(
      '[data-testid="assistant-message"]',
      {
        timeout: 60000,
      }
    );

    // Verify response exists
    const response = authenticatedPage
      .locator('[data-testid="assistant-message"]')
      .first();
    await expect(response).toBeVisible();
  });
});
