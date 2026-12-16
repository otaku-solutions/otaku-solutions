import { expect, test } from "@playwright/test";

// otaku-wie: the site no longer links to or mentions the YouTube channel. The header
// menu and footer render on every page, so these pages cover the shared links plus
// every page that described the channel.
const pages = ["/", "/about", "/free", "/retainer", "/membership"];

test.describe("no YouTube channel links", () => {
  for (const path of pages) {
    test(`${path} has no link to youtube.com/@hamchowderr`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.ok()).toBe(true);
      const html = await res.text();
      expect(html).not.toMatch(/youtube\.com\/@hamchowderr/i);
    });

    test(`${path} does not mention YouTube`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("main")).not.toContainText(/youtube/i);
    });
  }
});
