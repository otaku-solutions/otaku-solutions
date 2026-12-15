import { expect, test } from "@playwright/test";
import { NAV_GROUPS } from "../../../src/components/site/nav-data";

// otaku-7ej.10: every page the header menu links to must be a real <a href> in the
// server-rendered HTML, so crawlers can follow it without opening a dropdown.
const menuHrefs = NAV_GROUPS.flatMap((g) => g.items)
  .filter((i) => !i.external)
  .map((i) => i.href);

test.describe("site header links", () => {
  test("server HTML carries every dropdown link as an anchor", async ({ request }) => {
    const html = await (await request.get("/")).text();
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? "";
    for (const href of menuHrefs) {
      expect(header, `header links to ${href}`).toContain(`href="${href}"`);
    }
  });

  test("dropdowns stay hidden until opened, by mouse or keyboard", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" }).first();
    const firstGroup = NAV_GROUPS[0];
    const firstItem = nav.getByRole("link", { name: new RegExp(firstGroup.items[0].label) });
    await expect(firstItem).toBeHidden();

    const button = nav.getByRole("button", { name: new RegExp(firstGroup.label) });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(firstItem).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(firstItem).toBeHidden();
  });
});
