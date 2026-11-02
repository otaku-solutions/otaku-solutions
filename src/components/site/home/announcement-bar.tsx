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
      className="flex items-center justify-center gap-4 bg-navy px-6 py-3 text-left text-label-xs font-bold text-cream hover:underline sm:px-0 sm:whitespace-nowrap"
    >
      <span>
        LIVE COHORT · Build your first app or tool with your favorite AI coding agent · 5 weeks ·
        Starts&nbsp;Nov&nbsp;19
      </span>
      <span className="shrink-0 whitespace-nowrap text-peach">Find out more →</span>
    </Link>
  );
}
