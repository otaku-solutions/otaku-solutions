// Every cohort date and time on the site comes from COHORT_CONFIG. Edit only the config;
// cohortCopy() derives the eyebrows, the homepage line and the whole schedule from it.

export type CohortConfig = {
  /** Kickoff day as "YYYY-MM-DD". The five weeks start the Monday after it. */
  kickoff: string;
  /** Session time, e.g. { pacific: "11am PT", full: "11am Pacific (2pm Eastern)" }. */
  sessionTime: { pacific: string; full: string };
  /** Monday sessions moved for a holiday: Monday "YYYY-MM-DD" → the day it moves to, plus why. */
  moved: Record<string, { to: string; reason: string }>;
  /** Stretches with no sessions, Monday to Friday, e.g. { from: "2026-12-21", to: "2027-01-01" }. */
  breaks: { from: string; to: string }[];
};

export const COHORT_CONFIG: CohortConfig = {
  // Owner's dates (2026-12-14): kickoff Tue Jan 5, 2027; demo day Fri Feb 12, 2027.
  kickoff: "2027-01-05",
  sessionTime: { pacific: "11am PT", full: "11am Pacific (2pm Eastern)" },
  moved: { "2027-01-18": { to: "2027-01-19", reason: "Martin Luther King Jr. Day" } },
  breaks: [],
};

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

const parse = (day: string) => Date.parse(`${day}T00:00:00Z`);
const short = (t: number) => `${MONTHS[new Date(t).getUTCMonth()]} ${new Date(t).getUTCDate()}`;
const weekday = (t: number) => new Date(t).getUTCDay();
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
/** Weekday index in a Mon–Fri row: 0 = Monday. */
const column = (t: number) => (weekday(t) + 6) % 7;

type Kind = "key" | "live" | "office";
export type CohortEvent = { kind: Kind; title: string; sub: string };
type Columns = 0 | 1 | 2 | 3 | 4;
export type CohortWeek = {
  label: string;
  dates: [string, string, string, string, string];
  events: Partial<Record<Columns, CohortEvent>>;
};
export type CohortBreak = { label: string; note: string };

const KICKOFF: CohortEvent = { kind: "key", title: "Kickoff", sub: "How the five weeks run" };
const DEMO_DAY: CohortEvent = { kind: "key", title: "Demo day", sub: "Present what you built" };
const TOPICS: { live: CohortEvent; office: CohortEvent }[] = [
  {
    live: { kind: "live", title: "Set it up for your work", sub: "Context, files and connections" },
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

export type CohortCopy = {
  /** "STARTS TUE, JAN 5", for eyebrows. */
  eyebrowDate: string;
  /** "Starts Jan 5", for the homepage line. */
  barDate: string;
  /** "Starts Tue, Jan 5.", for meta descriptions. */
  descriptionDate: string;
  schedule: {
    label: string;
    intro: string;
    time: string;
    weeks: (CohortWeek | CohortBreak)[];
  };
};

export function cohortCopy(c: CohortConfig): CohortCopy {
  const start = parse(c.kickoff);
  const mondayOf = (t: number) => t - column(t) * DAY;
  const breakAt = (t: number) => c.breaks.find((b) => t >= parse(b.from) && t <= parse(b.to));
  const weekDates = (mon: number) =>
    [0, 1, 2, 3, 4].map((d) => short(mon + d * DAY)) as CohortWeek["dates"];

  const weeks: (CohortWeek | CohortBreak)[] = [
    {
      label: "Kickoff week",
      dates: weekDates(mondayOf(start)),
      events: { [column(start)]: KICKOFF },
    },
  ];
  const moves: string[] = [];
  let mon = mondayOf(start) + 7 * DAY;
  let demo = start;
  for (let n = 0; n < TOPICS.length; ) {
    const b = breakAt(mon);
    if (b) {
      weeks.push({
        label: "Holidays",
        note: `${short(parse(b.from))} – ${short(parse(b.to))} · No sessions`,
      });
      mon = mondayOf(parse(b.to)) + 7 * DAY;
      continue;
    }
    let liveDay: Columns = 0;
    const shift = c.moved[iso(mon)];
    if (shift) {
      const to = parse(shift.to);
      liveDay = column(to) as Columns;
      moves.push(
        `Week ${n + 1}’s session is on ${WEEKDAYS_LONG[weekday(to)]}, ${short(to)} (${shift.reason}).`
      );
    }
    const events: CohortWeek["events"] = { [liveDay]: TOPICS[n].live, 2: TOPICS[n].office };
    if (n === TOPICS.length - 1) {
      events[4] = DEMO_DAY;
      demo = mon + 4 * DAY;
    }
    weeks.push({ label: `Week ${n + 1}`, dates: weekDates(mon), events });
    mon += 7 * DAY;
    n++;
  }

  const startShort = short(start);
  const breakSentence = c.breaks.length
    ? ` No sessions over the holidays (${c.breaks.map((b) => `${short(parse(b.from))} – ${short(parse(b.to))}`).join(", ")}).`
    : "";
  const moveSentence = moves.length ? ` ${moves.join(" ")}` : "";

  return {
    eyebrowDate: `STARTS ${WEEKDAYS[weekday(start)]}, ${startShort}`.toUpperCase(),
    barDate: `Starts ${startShort}`,
    descriptionDate: `Starts ${WEEKDAYS[weekday(start)]}, ${startShort}.`,
    schedule: {
      label:
        `${startShort} – ${short(demo)} · Every session at ${c.sessionTime.pacific.replace(" PT", " Pacific")}`.toUpperCase(),
      intro: `A kickoff on ${WEEKDAYS_LONG[weekday(start)]}, ${startShort}, then one live session on Monday and office hours on Wednesday.${moveSentence}${breakSentence} Demo day is ${WEEKDAYS_LONG[weekday(demo)]}, ${short(demo)}. All at ${c.sessionTime.full}. Every session is recorded.`,
      time: c.sessionTime.pacific,
      weeks,
    },
  };
}

/** The cohort wording the site prints. */
export const COHORT = cohortCopy(COHORT_CONFIG);
