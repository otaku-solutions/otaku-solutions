/*
 * "The schedule" (Figma 245:4359; tablet 343:10622, phone 343:11303). A Mon–Fri calendar on
 * desktop and tablet (tighter on tablet); on phone it becomes a list by week that only
 * shows the days with a session. A break (no sessions) is one row with a note.
 */

const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";
const DAYS = ["MON", "TUE", "WED", "THU", "FRI"] as const;

type Kind = "key" | "live" | "office";
export type ScheduleEvent = { kind: Kind; title: string; sub: string };
export type ScheduleWeek = {
  label: string;
  /** Mon–Fri dates, e.g. "Oct 12". Left out until the dates are announced. */
  dates?: [string, string, string, string, string];
  /** Sessions by weekday index (0 = Monday). */
  events: Partial<Record<0 | 1 | 2 | 3 | 4, ScheduleEvent>>;
};

/** A stretch with no sessions, shown as one full-width row, e.g. "Nov 23 – 27 · No sessions". */
export type ScheduleBreak = { label: string; note: string };

const isBreak = (w: ScheduleWeek | ScheduleBreak): w is ScheduleBreak => "note" in w;

const TONE: Record<Kind, { box: string; time: string }> = {
  key: { box: "bg-burnt-orange text-cream", time: "text-tape" },
  live: { box: "bg-navy text-cream", time: "text-peach" },
  office: { box: "bg-sticky-yellow text-ink", time: "text-rust" },
};

const LEGEND: { kind: Kind; label: string; dot: string }[] = [
  { kind: "key", label: "Kickoff and demo day", dot: "bg-burnt-orange" },
  { kind: "live", label: "Live session", dot: "bg-navy" },
  { kind: "office", label: "Office hours", dot: "bg-sticky-yellow" },
];

function Event({ event, time }: { event: ScheduleEvent; time: string }) {
  const tone = TONE[event.kind];
  return (
    <div
      className={`flex w-full flex-col gap-[3px] rounded-[8px] p-2 leading-[1.4] lg:p-2.5 ${tone.box}`}
    >
      {time && <p className={`text-[0.625rem] font-bold ${tone.time}`}>{time}</p>}
      <p className="text-label-xs font-bold">{event.title}</p>
      <p className="text-caption">{event.sub}</p>
    </div>
  );
}

export function Schedule({
  label,
  intro,
  time,
  weeks,
}: {
  label: string;
  intro: string;
  /** Session time shown on every event ("11am PT"). */
  time: string;
  weeks: (ScheduleWeek | ScheduleBreak)[];
}) {
  return (
    <section className="bg-lilac py-16 sm:pt-[90px] sm:pb-[100px]">
      <div className="container-site flex flex-col gap-3.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <h2 className="text-h2">The schedule</h2>
          <p className={`${EYEBROW} text-rust sm:pb-2`}>{label}</p>
        </div>
        <p className="text-body-l max-w-[900px]">{intro}</p>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {LEGEND.map((l) => (
            <li key={l.kind} className="text-meta flex items-center gap-2 font-medium">
              <span aria-hidden className={`size-3 rounded-full ${l.dot}`} />
              {l.label}
            </li>
          ))}
        </ul>

        {/* Tablet + desktop: Mon–Fri calendar */}
        <div className="border-rule bg-paper hidden overflow-hidden rounded-[16px] border sm:block">
          <table className="w-full table-fixed border-collapse text-left">
            <thead className="bg-lilac-mist">
              <tr>
                <td className="w-[76px] lg:w-[120px]" />
                {DAYS.map((d) => (
                  <th
                    key={d}
                    scope="col"
                    className={`${EYEBROW} text-rust py-3 pl-2.5 font-bold lg:pl-4`}
                  >
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((w) => (
                <tr key={w.label} className="border-lilac-rule border-t">
                  <th
                    scope="row"
                    className="text-h6 px-2.5 pt-4 align-top font-serif font-semibold lg:px-4"
                  >
                    {w.label}
                  </th>
                  {isBreak(w) ? (
                    <td
                      colSpan={5}
                      className="border-lilac-rule text-meta text-muted border-l px-2.5 py-4 font-medium lg:px-4"
                    >
                      {w.note}
                    </td>
                  ) : (
                    DAYS.map((day, i) => {
                      const date = w.dates?.[i];
                      const event = w.events[i as 0 | 1 | 2 | 3 | 4];
                      return (
                        <td
                          key={day}
                          className="border-lilac-rule h-[104px] border-l px-1.5 pt-2.5 pb-3 align-top lg:px-2.5"
                        >
                          <div className="flex flex-col gap-1.5">
                            {date && <p className="text-meta text-muted font-medium">{date}</p>}
                            {event && <Event event={event} time={time} />}
                          </div>
                        </td>
                      );
                    })
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phone: list by week, session days only */}
        <ol className="border-rule bg-paper overflow-hidden rounded-[16px] border sm:hidden">
          {weeks.map((w, wi) => (
            <li key={w.label} className={wi > 0 ? "border-lilac-rule border-t" : ""}>
              <h3 className="text-h6 px-4 pt-4 font-serif font-semibold">{w.label}</h3>
              {isBreak(w) ? (
                <p className="text-meta text-muted px-4 pt-1 pb-4 font-medium">{w.note}</p>
              ) : (
                <ul className="flex flex-col gap-2.5 px-2.5 pt-2 pb-4">
                  {DAYS.map((day, i) => {
                    const date = w.dates?.[i];
                    const event = w.events[i as 0 | 1 | 2 | 3 | 4];
                    if (!event) return null;
                    return (
                      <li key={day} className="flex flex-col gap-1.5 pt-2">
                        <p className={`${EYEBROW} text-muted`}>
                          {date ? `${day} · ${date.toUpperCase()}` : day}
                        </p>
                        <Event event={event} time={time} />
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
