import { BOOK_CALL_URL } from "@/components/site/nav-data";
import {
  BLACK_FRIDAY_ENDS_AT,
  COHORT,
  currentLine,
  type TimedLine,
} from "@/components/site/promo-dates";
import { TimedBar } from "@/components/site/timed-bar";

// Black Friday strings approved 2026-11-27. The cohort line's date
// comes from COHORT_CONFIG in promo-dates.ts.
export const HOME_ANNOUNCEMENTS: readonly TimedLine[] = [
  {
    id: "black-friday",
    until: BLACK_FRIDAY_ENDS_AT,
    href: BOOK_CALL_URL,
    eyebrow: "BLACK FRIDAY",
    text: "3 Retainer spots open · Book a free call by Mon, Nov 30, 11:59pm PT to lock your rate and get a seat in the live cohort",
    phoneText: "3 Retainer spots · Book by Nov 30, 11:59pm PT",
    link: "Book a free call",
    phoneLink: "Book a call",
  },
  {
    id: "cohort",
    until: COHORT.barEndsAt,
    href: "/cohort",
    eyebrow: "LIVE COHORT",
    text: `Build your first app or tool with your favorite AI coding agent · 5 weeks · ${COHORT.barDate}`,
    phoneText: `5 weeks · ${COHORT.barDate}`,
    link: "Find out more",
  },
];

/**
 * Figma "00 Announcement bar" (29:319 / 311:99 / 311:528), homepage only.
 * One line on tablet and desktop; on phone a shorter line beside the link.
 */
export function AnnouncementBar() {
  const initial = currentLine(HOME_ANNOUNCEMENTS, Date.now());
  return <TimedBar lines={HOME_ANNOUNCEMENTS} initialId={initial?.id ?? null} />;
}
