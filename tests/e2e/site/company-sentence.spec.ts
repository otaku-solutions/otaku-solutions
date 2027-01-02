import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

// otaku-xgf: the company sentence appears word for word, the owner's title is CTAO, and the
// site never calls the company an agency or uses the old two-role stamp.
const SENTENCE =
  "Otaku Solutions is a technology firm that educates, consults, and develops internal tools and automated workflows for businesses and organizations.";

const pages = [
  "/",
  "/about",
  "/free",
  "/membership",
  "/teams",
  "/partners",
  "/services",
  "/terms",
  "/workshops",
  "/resources/tutorials",
];

const src = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

test.describe("company sentence and owner title", () => {
  for (const path of ["/", "/about"]) {
    test(`${path} shows the company sentence word for word`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("body")).toContainText(SENTENCE);
    });
  }

  for (const path of pages) {
    test(`${path} has no agency wording, old stamp or old course name`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      expect(text).not.toMatch(/automation and AI agency/i);
      expect(text).not.toMatch(/CAO · CTO/);
      expect(text).not.toMatch(/Vibe Code Literacy/i);
      expect(text).not.toMatch(/teaches, consults on and builds/i);
    });

    test(`${path} carries one Organization JSON-LD block`, async ({ page }) => {
      await page.goto(path);
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const orgs = blocks.map((b) => JSON.parse(b)).filter((j) => j["@type"] === "Organization");
      expect(orgs).toHaveLength(1);
      expect(orgs[0].description).toBe(SENTENCE);
      expect(orgs[0].founder).toMatchObject({ name: "Tylan Miller", jobTitle: "CTAO" });
      expect(orgs[0].founder.sameAs).toEqual(
        expect.arrayContaining(["https://chowderr.dev", "https://www.linkedin.com/in/tylanmiller"])
      );
    });
  }

  test("home title leads with the three services", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Otaku Solutions · Educate, consult, build");
  });

  test("home share image eyebrow lists the three services", () => {
    const og = src("src/app/(site)/opengraph-image.tsx");
    expect(og).toContain('eyebrow: "EDUCATE · CONSULT · BUILD"');
  });

  test("About links to Tylan's site", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("link", { name: /About Tylan/ })).toHaveAttribute(
      "href",
      "https://chowderr.dev"
    );
    await expect(page.locator("main")).toContainText("Chief Automation Officer and/or CTO");
  });

  test("/free names the course and lesson 7 by their current names", async ({ page }) => {
    await page.goto("/free");
    const course = page.locator("#ai-assisted-development");
    await expect(course).toContainText("AI-Assisted Development");
    await expect(course).toContainText("Secrets with Infisical");
  });

  for (const [path, expected] of [
    ["/teams", 1],
    ["/membership", 2],
  ] as const) {
    test(`${path} marks Department workshops as not included in the Membership`, async ({
      request,
    }) => {
      const html = await (await request.get(path)).text();
      const start = html.indexOf(">Department workshops<");
      const row = html.slice(start, html.indexOf(">Office hours<", start));
      expect(start).toBeGreaterThan(-1);
      expect(row.match(/Not included/g) ?? []).toHaveLength(expected);
    });
  }

  test("llms.txt uses the company sentence and the current title", async ({ request }) => {
    const body = await (await request.get("/llms.txt")).text();
    expect(body).toContain(`> ${SENTENCE}`);
    expect(body).toContain("Led by Tylan Miller, CTAO.");
    expect(body).not.toMatch(/CAO · CTO|AI education, consulting|AI and automation workshop/);
  });

  test("email footers name the three services without an AI prefix", () => {
    for (const f of [
      "src/lib/email/templates/idea-implemented.tsx",
      "src/lib/email/templates/testimonial-invite.tsx",
    ]) {
      const s = src(f);
      expect(s).toContain("Otaku Solutions · Education, Consulting & Development");
      expect(s).not.toMatch(/AI Training/);
    }
  });
});
