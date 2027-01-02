import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type APIRequestContext } from "@playwright/test";
import { NAV_GROUPS } from "../../../src/components/site/nav-data";

// otaku-8lf: the site sells to businesses only. Free courses and offers for individuals
// live on the personal site; the free 30-minute call stays. /cohort and /membership stay
// reachable by direct URL for the running cohort, unlisted and noindex.

const UNLISTED = ["/cohort", "/membership"];
// Legal pages keep the Membership and Cohort rules while the running cohort's buyers need them.
const LEGAL = ["/terms", "/refunds", "/privacy"];

const src = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

/** Every page path in the sitemap. */
async function sitemapPaths(request: APIRequestContext) {
  const xml = await (await request.get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>https:\/\/otakusolutions\.io([^<]*)<\/loc>/g)].map(
    (m) => m[1] || "/"
  );
}

/** Visible text with the free call's own wording taken out. */
const withoutFreeCall = (text: string) =>
  text
    .replace(/book a free call/gi, "")
    .replace(/free,? 30[- ]minutes?/gi, "")
    .replace(/free (30-minute )?(call|partnership call)/gi, "");

const OFFERS_FOR_INDIVIDUALS = [
  /for individuals/i,
  /start free/i,
  /learning on your own/i,
  /just you\?/i,
  /live cohort/i,
];

test.describe("business-only site", () => {
  test("menus offer nothing free or for individuals", () => {
    for (const group of NAV_GROUPS) {
      expect(group.label).not.toMatch(/free|individual/i);
      expect(group.heading).not.toMatch(/free|individual/i);
      for (const item of group.items) {
        expect(item.href, item.label).not.toMatch(/^\/(free|membership|cohort)\b/);
        expect(item.note ?? "").not.toMatch(/free|individual|self-paced course/i);
      }
    }
  });

  test("the footer has no FREE or FOR INDIVIDUALS column", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer").last();
    await expect(footer).not.toContainText(/FOR INDIVIDUALS|\bFREE\b/);
    await expect(footer).not.toContainText(/Membership|Live cohort|AI-First Operations/);
  });

  test("the phone menu has no Free or For Individuals group", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: /menu/i }).first().click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    const text = withoutFreeCall(await menu.innerText());
    expect(text).not.toMatch(/For Individuals|\bfree\b/i);
  });

  test("home has no cohort bar, Start free button or individual sections", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href="/cohort"]')).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Start free/ })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Book a free call →" }).first()).toBeVisible();
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(/LIVE COHORT|Learning on your own|Start free/i);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).not.toMatch(/start free/i);
  });

  test("no listed page links to /free, /membership or /cohort", async ({ request }) => {
    const paths = await sitemapPaths(request);
    expect(paths.length).toBeGreaterThan(40);
    for (const path of paths) {
      const html = await (await request.get(path)).text();
      expect(html, path).not.toMatch(/href="\/(free|membership|cohort)(["#?/])/);
    }
  });

  test("no listed page offers anything free except the call", async ({ page, request }) => {
    test.setTimeout(240_000);
    const paths = (await sitemapPaths(request)).filter(
      // Tutorial articles teach third-party tools and quote their own free tiers.
      (p) => !p.startsWith("/resources/tutorials/")
    );
    for (const path of paths) {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      const legal = LEGAL.includes(path);
      for (const pattern of OFFERS_FOR_INDIVIDUALS) {
        if (legal && pattern.source === "live cohort") continue;
        expect(text, `${path}: ${pattern}`).not.toMatch(pattern);
      }
      if (!legal) expect(text, path).not.toMatch(/membership/i);
      expect(withoutFreeCall(text), path).not.toMatch(/\bfree\b/i);
    }
  });

  test("tutorial articles carry no Free label or live-course link", async ({ page }) => {
    await page.goto("/resources/tutorials/building-first-agent");
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(/FREE TUTORIAL|Learn this with us live/i);
    await expect(page.getByRole("link", { name: "All tutorials" })).toBeVisible();
  });

  test("tutorials carry no Free label", async ({ page }) => {
    await page.goto("/resources/tutorials");
    await expect(page).not.toHaveTitle(/free/i);
    const text = await page.locator("body").innerText();
    expect(withoutFreeCall(text)).not.toMatch(/\bfree\b/i);
    for (const f of [
      "src/app/(site)/resources/tutorials/opengraph-image.tsx",
      "src/app/(site)/resources/tutorials/[slug]/opengraph-image.tsx",
    ]) {
      expect(src(f)).not.toMatch(/free/i);
    }
  });

  test("/free sends a permanent redirect to the personal site's courses", async ({ request }) => {
    const res = await request.get("/free", { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers()["location"]).toBe("https://chowderr.dev/#courses");
  });

  for (const path of UNLISTED) {
    test(`${path} loads by direct URL and is noindex`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      expect(res?.headers()["x-robots-tag"]).toMatch(/noindex/);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    });
  }

  test("sitemap and llms.txt leave out the unlisted and removed pages", async ({ request }) => {
    const paths = await sitemapPaths(request);
    for (const path of [...UNLISTED, "/free"]) expect(paths).not.toContain(path);

    const llms = await (await request.get("/llms.txt")).text();
    expect(llms).not.toMatch(/otakusolutions\.io\/(free|membership|cohort)\b/);
    expect(llms).not.toMatch(
      /for individuals|start free|membership|\bfree\b(?! (30-minute )?call)/i
    );
  });

  test("the 404 page lists no individual or free pages", async ({ request }) => {
    const res = await request.get("/no-such-page-8lf");
    expect(res.status()).toBe(404);
    const html = await res.text();
    expect(html).not.toMatch(/href="\/(free|membership|cohort)"/);
    expect(html).not.toMatch(/Start free/);
  });

  test("program pages drop the Membership line and FAQ answer", async ({ page }) => {
    for (const slug of ["ai-education", "ai-cowork", "ai-automation", "production-ready-agents"]) {
      await page.goto(`/programs/${slug}`);
      const text = await page.locator("main").innerText();
      expect(text, slug).not.toMatch(/Membership|Learning on your own|on their own\?/i);
    }
  });

  test("the affiliate tier pays on the services, not Membership or the cohort", async ({
    page,
  }) => {
    await page.goto("/partners");
    const affiliates = page.locator("#affiliates");
    await expect(affiliates).toContainText(/Education, consulting and development/i);
    await expect(affiliates).toContainText(/Retainer/i);
    await expect(affiliates).not.toContainText(/Membership|cohort/i);
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/Membership|Cohort pass|Live cohort/i);
  });

  test("the newsletter speaks to business owners and teams", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer").last();
    await expect(footer).toContainText("business owners and teams");
    await expect(footer).not.toContainText(/new tutorials/i);
  });

  test("Teams names no Membership and no individual plan", async ({ page }) => {
    await page.goto("/teams");
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/Membership|members|\$99/i);
    await expect(page.getByText("What’s included").first()).toBeAttached();
  });
});
