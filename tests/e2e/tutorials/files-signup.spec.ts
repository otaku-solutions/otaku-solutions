import { expect, test } from "@playwright/test";

/**
 * A tutorial with files: the Playground link and the "Get the files" sign-up,
 * and the newsletter route accepting only interests the tutorials list.
 * Nothing here reaches the Hub: every request stops at the route's own checks.
 */

const PAGE = "/resources/tutorials/google-sheet-to-fluentcommunity-member";

test.describe("Tutorial files sign-up", () => {
  test("shows the Playground link and the Get the files box", async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Google Sheet to Community Member");

    const playground = page.getByRole("link", { name: /Open the example in WordPress Playground/ });
    await expect(playground).toHaveAttribute("href", /^https:\/\/playground\.wordpress\.net\/#/);
    await expect(playground).toHaveAttribute("target", "_blank");

    const files = page.locator("#get-the-files");
    await expect(files.getByRole("heading", { name: "Get the files" })).toBeVisible();
    await expect(files.getByLabel("Your email")).toBeVisible();
    await expect(files.getByRole("button", { name: "Sign up" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Get the files" })).toHaveAttribute("href", "#get-the-files");
  });

  test("tutorials without files have no sign-up box", async ({ page }) => {
    await page.goto("/resources/tutorials/google-sheets-automation");
    await expect(page.locator("#get-the-files")).toHaveCount(0);
  });

  test("the Fluent topic lists the tutorial", async ({ page }) => {
    await page.goto("/resources/tutorials");
    await page.getByRole("button", { name: "Fluent", exact: true }).click();
    await expect(page.getByRole("link", { name: /Google Sheet to Community Member/ })).toBeVisible();
  });

  test("the route refuses an unknown interest", async ({ request }) => {
    const res = await request.post("/api/newsletter", {
      data: { email: "a@example.com", turnstile: "x", interest: "not-a-real-one" },
    });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ error: "bad_request" });
  });

  test("a known interest still needs the security check", async ({ request }) => {
    const res = await request.post("/api/newsletter", {
      data: { email: "a@example.com", interest: "sheet-to-member" },
    });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ error: "verification" });
  });
});
