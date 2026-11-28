import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { BLACK_FRIDAY_ENDS_AT, currentLine, type TimedLine } from "@/components/site/promo-dates";
import { TimedBar } from "@/components/site/timed-bar";

// Black Friday strings approved 2026-11-27.
export const RETAINER_DEALS: readonly TimedLine[] = [
  {
    id: "retainer-black-friday",
    until: BLACK_FRIDAY_ENDS_AT,
    href: BOOK_CALL_URL,
    text: "3 spots open on the first roster. Book a free call by Mon, Nov 30, 11:59pm PT: your rate stays locked for as long as you stay, and you get a seat in the first live cohort.",
    phoneText: "3 spots open. Book by Nov 30, 11:59pm PT to lock your rate.",
    link: "Book a free call",
  },
];

/** Black Friday line above the Retainer hero. Renders nothing once the deal closes. */
export function RetainerDealBar() {
  const initial = currentLine(RETAINER_DEALS, Date.now());
  return <TimedBar lines={RETAINER_DEALS} initialId={initial?.id ?? null} />;
}
