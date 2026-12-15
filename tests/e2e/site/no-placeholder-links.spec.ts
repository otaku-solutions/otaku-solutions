import { expect, test } from "@playwright/test";
import { EXTERNAL } from "../../../src/components/site/nav-data";

// otaku-7ej.11: a link to "#" goes nowhere. "/" and "/about" carry every shared
// link (header, footer, the "See upcoming workshops" button).
const pages = ["/", "/about"];

test("YouTube points to Chowderr Miller's channel", () => {
  expect(EXTERNAL.youtube).toBe("https://www.youtube.com/@hamchowderr");
});

test.describe("no placeholder links", () => {
  for (const path of pages) {
    test(`${path} has no link to "#"`, async ({ request }) => {
      const html = await (await request.get(path)).text();
      expect(html).not.toMatch(/href="#"/);
      expect(html).toContain(`href="${EXTERNAL.liveWorkshops}"`);
      expect(html).toContain(`href="${EXTERNAL.youtube}"`);
    });
  }
});
