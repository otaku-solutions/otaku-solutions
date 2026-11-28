// Dates the site's time-bound lines depend on. Every instant is in UTC with the Pacific time
// it stands for, because the offers are announced in PT.

// ---------------------------------------------------------------------------------------------
// OWNER INPUTS: the only values to edit. Every cohort date and time on the site reads from here.
// ---------------------------------------------------------------------------------------------

export type CohortConfig = {
  /**
   * [COHORT START]: kickoff date as "YYYY-MM-DD" (a Tuesday after a Monday, or a Monday).
   * null shows the fallback "Dates announced …" wording everywhere.
   * The cohort plan recommends "2027-01-05".
   */
  kickoff: string | null;
  /** Fallback wording while `kickoff` is null: "Dates announced Dec [X]". */
  announcedBy: string;
  /** [time PT]: e.g. { pacific: "11am PT", full: "11am Pacific (2pm Eastern)" }. null hides the time. */
  sessionTime: { pacific: string; full: string } | null;
  /** Monday sessions moved for a holiday: Monday "YYYY-MM-DD" → the day it moves to, plus the reason. */
  moved: Record<string, { to: string; reason: string }>;
  /** Stretches with no sessions, Monday to Friday, e.g. { from: "2026-12-21", to: "2027-01-01" }. */
  breaks: { from: string; to: string }[];
};

export const COHORT_CONFIG: CohortConfig = {
  // Owner's date (2026-11-27): kickoff Tue Dec 8, 2026; demo day Fri Jan 22, 2027.
  kickoff: "2026-12-08",
  // Only shown while `kickoff` is null.
  announcedBy: "Dec [X]",
  sessionTime: { pacific: "11am PT", full: "11am Pacific (2pm Eastern)" },
  // Week 5's Monday is MLK Day, so that session moves to Tuesday.
  moved: { "2027-01-18": { to: "2027-01-19", reason: "Martin Luther King Jr. Day" } },
  breaks: [{ from: "2026-12-21", to: "2027-01-01" }],
};

/** Black Friday Retainer deal: open until Mon, Nov 30, 2026, 11:59:59 PM PT (PST, UTC-8). */
export const BLACK_FRIDAY_ENDS_AT = Date.parse("2026-12-01T07:59:59.999Z");

// ---------------------------------------------------------------------------------------------
// Derived. Nothing below needs editing when a date changes.
// ---------------------------------------------------------------------------------------------

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAYS_LONG = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const DAY = 86_400_000;

const parse = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const short = (t: number) => `${MONTHS[new Date(t).getUTCMonth()]} ${new Date(t).getUTCDate()}`;
const weekday = (t: number) => new Date(t).getUTCDay();
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Last millisecond of a calendar day in Pacific time, DST included. */
export function endOfPacificDay(day: string): number {
  const noonUtc = parse(day) + 12 * 3_600_000;
  const pacificHour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles",
      hour: "numeric",
      hourCycle: "h23",
    }).format(noonUtc)
  );
  const offsetHours = 12 - pacificHour; // 8 in PST, 7 in PDT
  return parse(day) + DAY + offsetHours * 3_600_000 - 1;
}

type Kind = "key" | "live" | "office";
export type CohortEvent = { kind: Kind; title: string; sub: string };
export type CohortWeek = {
  label: string;
  /** Mon to Fri dates ("Jan 5"); left out while the dates are not announced. */
  dates?: [string, string, string, string, string];
  events: Partial<Record<0 | 1 | 2 | 3 | 4, CohortEvent>>;
};
export type CohortBreak = { label: string; note: string };

const TOPICS: { live: CohortEvent; office: CohortEvent }[] = [
  {
    live: {
      kind: "key",
      title: "Kickoff",
      sub: "How the five weeks run, then set it up for your work",
    },
    office: { kind: "office", title: "Office hours #1", sub: "Help setting up" },
  },
  {
    live: { kind: "live", title: "Plan your build", sub: "Map your use cases" },
    office: { kind: "office", title: "Office hours #2", sub: "Help with your plan" },
  },
  {
    live: { kind: "live", title: "Build a tool", sub: "Dashboard, admin panel or portal" },
    office: { kind: "office", title: "Office hours #3", sub: "Help building" },
  },
  {
    live: { kind: "live", title: "Connect it", sub: "Your real data and apps" },
    office: { kind: "office", title: "Office hours #4", sub: "Help building" },
  },
  {
    live: { kind: "live", title: "Ship it", sub: "Put it live" },
    office: { kind: "office", title: "Office hours #5", sub: "Final help" },
  },
];
const DEMO_DAY: CohortEvent = { kind: "key", title: "Demo day", sub: "Present what you built" };

export type CohortCopy = {
  /** Whether a start date is set (the "Starting …" variant) or not (the "Dates announced …" one). */
  dated: boolean;
  /** "STARTS TUE, JAN 5" or "DATES ANNOUNCED DEC [X]", for eyebrows. */
  eyebrowDate: string;
  /** "Starts Jan 5" or "Dates announced Dec [X]", for the homepage bar. */
  barDate: string;
  /** Meta description sentence about the date. */
  descriptionDate: string;
  /** Homepage cohort line stays up until the end of kickoff day; with no date, until replaced. */
  barEndsAt: number;
  schedule: {
    label: string;
    intro: string;
    time: string;
    weeks: (CohortWeek | CohortBreak)[];
  };
};

export function cohortCopy(c: CohortConfig): CohortCopy {
  const timeSentence = c.sessionTime ? ` All at ${c.sessionTime.full}.` : "";
  const time = c.sessionTime?.pacific ?? "";

  if (!c.kickoff) {
    return {
      dated: false,
      eyebrowDate: `DATES ANNOUNCED ${c.announcedBy.toUpperCase()}`,
      barDate: `Dates announced ${c.announcedBy}`,
      descriptionDate: `Dates announced ${c.announcedBy}.`,
      barEndsAt: Number.POSITIVE_INFINITY,
      schedule: {
        label: `DATES ANNOUNCED ${c.announcedBy.toUpperCase()}`,
        intro: `A kickoff, then one live session on Monday and office hours on Wednesday for five weeks. Dates announced ${c.announcedBy}.${timeSentence} Every session is recorded.`,
        time,
        weeks: TOPICS.map((t, i) => ({
          label: `Week ${i + 1}`,
          events: {
            [i === 0 ? 1 : 0]: t.live,
            2: t.office,
            ...(i === 4 ? { 4: DEMO_DAY } : {}),
          },
        })),
      },
    };
  }

  const start = parse(c.kickoff);
  const monday = (t: number) => t - ((weekday(t) + 6) % 7) * DAY;
  const inBreak = (t: number) => c.breaks.some((b) => t >= parse(b.from) && t <= parse(b.to));

  const weeks: (CohortWeek | CohortBreak)[] = [];
  const moves: string[] = [];
  let mon = monday(start);
  let demo = start;
  for (let n = 0; n < TOPICS.length; ) {
    if (inBreak(mon)) {
      const b = c.breaks.find((x) => mon >= parse(x.from) && mon <= parse(x.to))!;
      weeks.push({
        label: "Holidays",
        note: `${short(parse(b.from))} – ${short(parse(b.to))} · No sessions`,
      });
      mon = monday(parse(b.to)) + 7 * DAY;
      continue;
    }
    const dates = [0, 1, 2, 3, 4].map((d) => short(mon + d * DAY)) as CohortWeek["dates"];
    let liveDay = n === 0 ? (weekday(start) + 6) % 7 : 0;
    const shift = c.moved[iso(mon + liveDay * DAY)];
    if (shift) {
      liveDay = (weekday(parse(shift.to)) + 6) % 7;
      moves.push(
        `Week ${n + 1}’s session is on ${WEEKDAYS_LONG[weekday(parse(shift.to))]}, ${short(parse(shift.to))} (${shift.reason}).`
      );
    }
    const events: CohortWeek["events"] = {
      [liveDay]: TOPICS[n].live,
      2: TOPICS[n].office,
    };
    if (n === TOPICS.length - 1) {
      events[4] = DEMO_DAY;
      demo = mon + 4 * DAY;
    }
    weeks.push({ label: `Week ${n + 1}`, dates, events });
    mon += 7 * DAY;
    n++;
  }

  const startShort = short(start);
  const startLong = `${WEEKDAYS[weekday(start)]}, ${startShort}`;
  const breakSentence = c.breaks.length
    ? ` No sessions over the holidays (${c.breaks.map((b) => `${short(parse(b.from))} – ${short(parse(b.to))}`).join(", ")}).`
    : "";
  const moveSentence = moves.length ? ` ${moves.join(" ")}` : "";

  return {
    dated: true,
    eyebrowDate: `STARTS ${startLong.toUpperCase()}`,
    barDate: `Starts ${startShort}`,
    descriptionDate: `Starts ${startLong}.`,
    barEndsAt: endOfPacificDay(c.kickoff),
    schedule: {
      label: [`${startShort} – ${short(demo)}`, time].filter(Boolean).join(" · ").toUpperCase(),
      intro: `Kickoff on ${WEEKDAYS_LONG[weekday(start)]}, ${startShort}, then one live session on Monday and office hours on Wednesday.${moveSentence}${breakSentence} Demo day is ${WEEKDAYS_LONG[weekday(demo)]}, ${short(demo)}.${timeSentence} Every session is recorded.`,
      time,
      weeks,
    },
  };
}

/** The cohort wording the site prints, from COHORT_CONFIG. */
export const COHORT = cohortCopy(COHORT_CONFIG);

/** A line shown until `until` (epoch ms). The first item still open is the one shown. */
export type TimedLine = {
  id: string;
  until: number;
  href: string;
  eyebrow?: string;
  text: string;
  phoneText: string;
  link: string;
  /** Shorter link label at phone width; defaults to `link`. */
  phoneLink?: string;
};

export function currentLine<T extends { until: number }>(
  lines: readonly T[],
  now: number
): T | null {
  return lines.find((l) => now <= l.until) ?? null;
}
