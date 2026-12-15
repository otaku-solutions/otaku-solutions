import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

// otaku-mvv: Membership is on sale, so no label may say it is "opening soon".
test.describe("membership label", () => {
  test("homepage Membership card shows the price", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).not.toMatch(/opening soon/i);
    expect(html).toContain("MEMBERSHIP · FROM $99 A MONTH");
  });

  test("Membership share image shows the price", () => {
    // The share image renders to a PNG, so check the source it is drawn from.
    const src = readFileSync(
      join(process.cwd(), "src/app/(site)/membership/opengraph-image.tsx"),
      "utf8",
    );
    expect(src).not.toMatch(/opening soon/i);
    expect(src).toContain("FOR INDIVIDUALS · FROM $99 A MONTH");
  });
});
