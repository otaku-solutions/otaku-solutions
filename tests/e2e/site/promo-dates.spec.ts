import { expect, test, type Page } from "@playwright/test";
import {
  COHORT,
  cohortCopy,
  currentLine,
  endOfPacificDay,
  type CohortConfig,
  type CohortWeek,
} from "@/components/site/promo-dates";

// Black Friday ends Mon, Nov 30, 2026, 11:59:59 PM PT.
const DURING_DEAL = new Date("2026-11-28T10:00:00-08:00");
const LAST_MINUTE = new Date("2026-11-30T23:59:00-08:00");
const AFTER_DEAL = new Date("2026-12-01T00:00:30-08:00");

const UNDATED: CohortConfig = {
  kickoff: null,
  announcedBy: "Dec 7",
  sessionTime: null,
  moved: {},
  breaks: [],
};
// The cohort plan's Option C: kickoff Tue Jan 5, 2027, MLK Day moves week 3 to Tue Jan 19.
const OPTION_C: CohortConfig = {
  kickoff: "2027-01-05",
  announcedBy: "Dec [X]",
  sessionTime: { pacific: "11am PT", full: "11am Pacific (2pm Eastern)" },
  moved: { "2027-01-18": { to: "2027-01-19", reason: "Martin Luther King Jr. Day" } },
  breaks: [],
};
// The cohort plan's Option A: kickoff Tue Dec 1, 2026, with a holiday break.
const OPTION_A: CohortConfig = {
  kickoff: "2026-12-01",
  announcedBy: "Dec [X]",
  sessionTime: null,
  moved: {},
  breaks: [{ from: "2026-12-21", to: "2027-01-01" }],
};

const weeksOnly = (c: ReturnType<typeof cohortCopy>) =>
  c.schedule.weeks.filter((w): w is CohortWeek => "events" in w);

test.describe("cohort wording from COHORT_CONFIG", () => {
  test("undated variant says when dates are announced and prints no dates", () => {
    const c = cohortCopy(UNDATED);
    expect(c.dated).toBe(false);
    expect(c.eyebrowDate).toBe("DATES ANNOUNCED DEC 7");
    expect(c.barDate).toBe("Dates announced Dec 7");
    expect(c.barEndsAt).toBe(Number.POSITIVE_INFINITY);
    const weeks = weeksOnly(c);
    expect(weeks).toHaveLength(5);
    expect(weeks.every((w) => w.dates === undefined)).toBe(true);
    expect(weeks[0].events[1]?.title).toBe("Kickoff");
    expect(weeks[4].events[4]?.title).toBe("Demo day");
    expect(c.schedule.time).toBe("");
  });

  test("Option C builds Jan 5 – Feb 5 with the MLK move and no break", () => {
    const c = cohortCopy(OPTION_C);
    expect(c.eyebrowDate).toBe("STARTS TUE, JAN 5");
    expect(c.barDate).toBe("Starts Jan 5");
    expect(c.schedule.label).toBe("JAN 5 – FEB 5 · 11AM PT");
    const weeks = weeksOnly(c);
    expect(c.schedule.weeks).toHaveLength(5);
    expect(weeks[0].dates?.[1]).toBe("Jan 5");
    expect(weeks[0].events[1]?.title).toBe("Kickoff");
    expect(weeks[1].dates?.[0]).toBe("Jan 11");
    expect(weeks[2].events[0]).toBeUndefined();
    expect(weeks[2].events[1]?.title).toBe("Build a tool");
    expect(weeks[4].dates?.[4]).toBe("Feb 5");
    expect(weeks[4].events[4]?.title).toBe("Demo day");
    expect(c.schedule.intro).toContain("Tuesday, Jan 19 (Martin Luther King Jr. Day)");
    expect(c.schedule.intro).toContain("All at 11am Pacific (2pm Eastern).");
    expect(c.schedule.intro).not.toMatch(/holiday|Dec 21/);
    // The homepage line stays up through 11:59:59 PM PT on kickoff day (PST).
    expect(c.barEndsAt).toBe(Date.parse("2027-01-06T07:59:59.999Z"));
  });

  test("Option A puts the holiday break between weeks 3 and 4", () => {
    const c = cohortCopy(OPTION_A);
    expect(c.schedule.weeks.map((w) => w.label)).toEqual([
      "Week 1",
      "Week 2",
      "Week 3",
      "Holidays",
      "Week 4",
      "Week 5",
    ]);
    expect(weeksOnly(c)[3].dates?.[0]).toBe("Jan 4");
    expect(c.schedule.label).toBe("DEC 1 – JAN 15");
    expect(c.schedule.intro).toContain("(Dec 21 – Jan 1)");
  });

  test("the live config is the owner's Dec 8, 2026 cohort", () => {
    expect(COHORT.dated).toBe(true);
    expect(COHORT.eyebrowDate).toBe("STARTS TUE, DEC 8");
    expect(COHORT.barDate).toBe("Starts Dec 8");
    expect(COHORT.schedule.label).toBe("DEC 8 – JAN 22 · 11AM PT");
    expect(COHORT.schedule.weeks.map((w) => w.label)).toEqual([
      "Week 1",
      "Week 2",
      "Holidays",
      "Week 3",
      "Week 4",
      "Week 5",
    ]);
    const weeks = weeksOnly(COHORT);
    expect(weeks[0].dates?.[1]).toBe("Dec 8");
    expect(weeks[0].events[1]?.title).toBe("Kickoff");
    expect(weeks[1].dates?.[0]).toBe("Dec 14");
    expect(weeks[2].dates?.[0]).toBe("Jan 4");
    expect(weeks[3].dates?.[0]).toBe("Jan 11");
    expect(weeks[4].events[0]).toBeUndefined();
    expect(weeks[4].events[1]?.title).toBe("Ship it");
    expect(weeks[4].dates?.[4]).toBe("Jan 22");
    expect(weeks[4].events[4]?.title).toBe("Demo day");
    expect(COHORT.schedule.intro).toBe(
      "Kickoff on Tuesday, Dec 8, then one live session on Monday and office hours on Wednesday. Week 5’s session is on Tuesday, Jan 19 (Martin Luther King Jr. Day). No sessions over the holidays (Dec 21 – Jan 1). Demo day is Friday, Jan 22. All at 11am Pacific (2pm Eastern). Every session is recorded."
    );
    // The homepage cohort line stays up through 11:59:59 PM PT on kickoff day (PST).
    expect(COHORT.barEndsAt).toBe(Date.parse("2026-12-09T07:59:59.999Z"));
  });

  test("end of a Pacific day follows daylight saving time", () => {
    expect(endOfPacificDay("2026-11-30")).toBe(Date.parse("2026-12-01T07:59:59.999Z"));
    expect(endOfPacificDay("2027-06-01")).toBe(Date.parse("2027-06-02T06:59:59.999Z"));
  });

  test("currentLine picks the first open line", () => {
    const lines = [
      { id: "a", until: 10 },
      { id: "b", until: 20 },
    ];
    expect(currentLine(lines, 10)?.id).toBe("a");
    expect(currentLine(lines, 11)?.id).toBe("b");
    expect(currentLine(lines, 21)).toBeNull();
  });
});

/** Collects hydration errors, since the timed lines swap after hydration. */
function watchHydration(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" && /hydrat/i.test(msg.text())) errors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    if (/hydrat/i.test(err.message)) errors.push(err.message);
  });
  return errors;
}

test.describe("homepage announcement bar", () => {
  test("shows the Black Friday Retainer line until Nov 30, 11:59pm PT", async ({ page }) => {
    const errors = watchHydration(page);
    await page.clock.setFixedTime(LAST_MINUTE);
    await page.goto("/");
    const bar = page.getByTestId("timed-bar-black-friday");
    await expect(bar).toBeVisible();
    await expect(bar).toHaveAttribute("href", "/book");
    await expect(bar).toContainText(
      "BLACK FRIDAY · 3 Retainer spots open · Book a free call by Mon, Nov 30, 11:59pm PT to lock your rate and get a seat in the live cohort"
    );
    await expect(bar).toContainText("Book a free call →");
    await expect(page.getByTestId("timed-bar-cohort")).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("uses the short line and link at phone width", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.clock.setFixedTime(DURING_DEAL);
    await page.goto("/");
    const bar = page.getByTestId("timed-bar-black-friday");
    await expect(bar.getByText("3 Retainer spots · Book by Nov 30, 11:59pm PT")).toBeVisible();
    await expect(bar.getByText("Book a call →")).toBeVisible();
  });

  test("switches to the cohort line after the deal closes", async ({ page }) => {
    const errors = watchHydration(page);
    await page.clock.setFixedTime(AFTER_DEAL);
    await page.goto("/");
    const bar = page.getByTestId("timed-bar-cohort");
    await expect(bar).toBeVisible();
    await expect(bar).toHaveAttribute("href", "/cohort");
    await expect(bar).toContainText(`5 weeks · ${COHORT.barDate}`);
    await expect(page.getByTestId("timed-bar-black-friday")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
});

test.describe("/retainer Black Friday line", () => {
  test("shows the owner's terms during the deal and links to the free call", async ({ page }) => {
    await page.clock.setFixedTime(DURING_DEAL);
    await page.goto("/retainer");
    const bar = page.getByTestId("timed-bar-retainer-black-friday");
    await expect(bar).toBeVisible();
    await expect(bar).toHaveAttribute("href", "/book");
    await expect(bar).toContainText(
      "3 spots open on the first roster. Book a free call by Mon, Nov 30, 11:59pm PT: your rate stays locked for as long as you stay, and you get a seat in the first live cohort."
    );
    await expect(bar).not.toContainText("Dec 21");
  });

  test("is gone after the deal closes", async ({ page }) => {
    await page.clock.setFixedTime(AFTER_DEAL);
    await page.goto("/retainer");
    await expect(page.getByTestId("timed-bar-retainer-black-friday")).toHaveCount(0);
  });
});

test.describe("/cohort", () => {
  test("top line, description and schedule label read from COHORT_CONFIG", async ({ page }) => {
    await page.goto("/cohort");
    await expect(
      page.getByText(`FOR INDIVIDUALS · LIVE COHORT · ${COHORT.eyebrowDate}`).first()
    ).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      new RegExp(COHORT.descriptionDate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    );
    await expect(page.getByText(COHORT.schedule.label, { exact: true })).toBeVisible();
  });

  test("says seats close Nov 30 during the sale, and drops it after", async ({ page }) => {
    await page.clock.setFixedTime(DURING_DEAL);
    await page.goto("/cohort");
    await expect(page.getByTestId("timed-text-black-friday")).toHaveText(
      "$597. Full refund any time before kickoff. Seats close Mon Nov 30, 11:59pm PT."
    );
    await page.clock.setFixedTime(AFTER_DEAL);
    await page.reload();
    await expect(page.getByTestId("timed-text-standard")).toHaveText(
      "$597. Full refund any time before kickoff."
    );
  });

  test("/membership top line matches the cohort's", async ({ page }) => {
    await page.goto("/membership");
    await expect(
      page.getByText(`FOR INDIVIDUALS · LIVE COHORT · ${COHORT.eyebrowDate}`).first()
    ).toBeVisible();
  });
});

test.describe("retired wording", () => {
  for (const path of ["/", "/cohort", "/membership", "/retainer"]) {
    test(`${path} has no Nov 19 or Dec 1 start, date placeholder, Thanksgiving break, $297 or Dec 21 promise`, async ({
      page,
    }) => {
      await page.clock.setFixedTime(DURING_DEAL);
      await page.goto(path);
      const text = await page.locator("body").innerText();
      expect(text).not.toMatch(/nov\.? 19|thanksgiving|\$297/i);
      // No placeholder date and no Dec 1 / Nov 30 kickoff left over from earlier drafts.
      expect(text).not.toMatch(/\[x\]|dates announced/i);
      expect(text).not.toMatch(/(starts?|kickoff)[^.\n]{0,20}(dec\.? 1\b|nov\.? 30)/i);
      if (!COHORT.schedule.intro.includes("Dec 21")) expect(text).not.toContain("Dec 21");
    });
  }
});
