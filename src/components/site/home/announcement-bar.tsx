import { COHORT } from "@/components/site/cohort/cohort-dates";
import Link from "next/link";

/**
 * Figma "00 Announcement bar · current cohort" (29:319 / 311:99 / 311:528).
 * One line on tablet and desktop; on phone the text wraps beside the link.
 * The whole bar is the link.
 */
export function AnnouncementBar() {
  return (
    <Link
      href="/cohort"
      className="bg-navy text-label-xs text-cream flex items-center justify-center gap-4 px-6 py-3 text-left font-bold hover:underline sm:px-0 sm:whitespace-nowrap"
    >
      <span>
        LIVE COHORT · Build your first app or tool with your favorite AI coding agent · 5 weeks ·
        {COHORT.barDate.replace(/ /g, "\u00a0")}
      </span>
      <span className="text-peach shrink-0 whitespace-nowrap">Find out more →</span>
    </Link>
  );
}
