import { expect, test } from "@playwright/test";
import {
  COHORT,
  COHORT_CONFIG,
  cohortCopy,
  type CohortConfig,
  type CohortWeek,
} from "@/components/site/cohort/cohort-dates";

const weeksOnly = (c: ReturnType<typeof cohortCopy>) =>
  c.schedule.weeks.filter((w): w is CohortWeek => "events" in w);

test.describe("cohort dates from COHORT_CONFIG", () => {
  test("January cohort: kickoff Tue Jan 19, Presidents’ Day move, demo day Fri Feb 26", () => {
    expect(COHORT.eyebrowDate).toBe("STARTS TUE, JAN 19");
    expect(COHORT.barDate).toBe("Starts Jan 19");
    expect(COHORT.schedule.label).toBe("JAN 19 – FEB 26 · EVERY SESSION AT 11AM PACIFIC");
    expect(COHORT.schedule.intro).toContain("Week 4’s session is on Tuesday, Feb 16");
    expect(COHORT.schedule.intro).toContain("Demo day is Friday, Feb 26");

    const weeks = weeksOnly(COHORT);
    expect(weeks).toHaveLength(6);
    expect(weeks[0].label).toBe("Kickoff week");
    expect(weeks[0].dates[1]).toBe("Jan 19");
    expect(weeks[0].events[1]?.title).toBe("Kickoff");
    expect(weeks[1].dates[0]).toBe("Jan 25");
    expect(weeks[4].events[0]).toBeUndefined();
    expect(weeks[4].events[1]?.title).toBe("Connect it");
    expect(weeks[5].dates[4]).toBe("Feb 26");
    expect(weeks[5].events[4]?.title).toBe("Demo day");
  });

  test("changing only the config moves every date, breaks included", () => {
    const other: CohortConfig = {
      ...COHORT_CONFIG,
      kickoff: "2026-12-10",
      moved: {},
      breaks: [{ from: "2026-12-21", to: "2027-01-01" }],
    };
    const c = cohortCopy(other);
    expect(c.eyebrowDate).toBe("STARTS THU, DEC 10");
    expect(
      c.schedule.weeks.some((w) => "note" in w && w.note === "Dec 21 – Jan 1 · No sessions")
    ).toBe(true);
    expect(c.schedule.label).toMatch(/^DEC 10 – JAN 29 /);
  });
});

test.describe("pages show the January cohort", () => {
  for (const path of ["/", "/cohort", "/membership"]) {
    test(`${path} shows the Jan 19 start and no retired wording`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      expect(text).toMatch(path === "/" ? /Starts\s+Jan\s+19/ : /STARTS TUE, JAN 19/i);
      expect(text).not.toMatch(/nov\.? 19|thanksgiving|\$297|\[x\]/i);
    });
  }

  test("/cohort schedule runs Jan 19 – Feb 26", async ({ page }) => {
    await page.goto("/cohort");
    await expect(
      page.getByText("JAN 19 – FEB 26 · EVERY SESSION AT 11AM PACIFIC").first()
    ).toBeAttached();
    await expect(page.getByText("Demo day").first()).toBeAttached();
  });
});
