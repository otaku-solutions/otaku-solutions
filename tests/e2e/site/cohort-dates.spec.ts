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
  test("January cohort: kickoff Tue Jan 5, MLK move, demo day Fri Feb 12", () => {
    expect(COHORT.eyebrowDate).toBe("STARTS TUE, JAN 5");
    expect(COHORT.barDate).toBe("Starts Jan 5");
    expect(COHORT.schedule.label).toBe("JAN 5 – FEB 12 · EVERY SESSION AT 11AM PACIFIC");
    expect(COHORT.schedule.intro).toContain("Week 2’s session is on Tuesday, Jan 19");
    expect(COHORT.schedule.intro).toContain("Demo day is Friday, Feb 12");

    const weeks = weeksOnly(COHORT);
    expect(weeks).toHaveLength(6);
    expect(weeks[0].label).toBe("Kickoff week");
    expect(weeks[0].dates[1]).toBe("Jan 5");
    expect(weeks[0].events[1]?.title).toBe("Kickoff");
    expect(weeks[1].dates[0]).toBe("Jan 11");
    expect(weeks[2].events[0]).toBeUndefined();
    expect(weeks[2].events[1]?.title).toBe("Plan your build");
    expect(weeks[5].dates[4]).toBe("Feb 12");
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
  // Home has no cohort bar (otaku-8lf); the unlisted pages still show the running cohort.
  for (const path of ["/cohort", "/membership"]) {
    test(`${path} shows the Jan 5 start and no retired wording`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      expect(text).toMatch(/STARTS TUE, JAN 5/i);
      expect(text).not.toMatch(/nov\.? 19|thanksgiving|\$297|\[x\]/i);
    });
  }

  test("/cohort schedule runs Jan 5 – Feb 12", async ({ page }) => {
    await page.goto("/cohort");
    await expect(
      page.getByText("JAN 5 – FEB 12 · EVERY SESSION AT 11AM PACIFIC").first()
    ).toBeAttached();
    await expect(page.getByText("Demo day").first()).toBeAttached();
  });
});
