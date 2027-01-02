import type { MetadataRoute } from "next";
import { PROGRAM_COURSES } from "@/components/site/program/program-courses";
import { tutorials } from "@/lib/content/tutorials-content";

const SITE = "https://otakusolutions.io";

// Public pages only. Unlisted and private pages (playground, admin, demo, testimonial
// links, /membership and /cohort) stay out and send a noindex header (next.config.ts).
const PAGES = [
  "",
  "/services",
  "/retainer",
  "/teams",
  "/workshops",
  "/about",
  "/partners",
  "/book",
  "/book/partnerships",
  "/programs/ai-education",
  "/programs/ai-cowork",
  "/programs/ai-automation",
  "/programs/production-ready-agents",
  "/resources/tutorials",
  "/privacy",
  "/terms",
  "/refunds",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: SITE + p })),
    ...Object.keys(PROGRAM_COURSES).map((slug) => ({ url: `${SITE}/programs/${slug}/course` })),
    ...tutorials.map((t) => ({ url: `${SITE}/resources/tutorials/${t.slug}` })),
  ];
}
