import Link from "next/link";
import { BOOK_CALL_URL, BUY_HOURS_URL, EXTERNAL } from "./nav-data";
import { NewsletterForm } from "./newsletter-form";

type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "WORK WITH US",
    links: [
      { label: "Services", href: "/services" },
      { label: "Retainer", href: "/retainer" },
      { label: "Buy hours", href: BUY_HOURS_URL, external: true },
    ],
  },
  {
    heading: "FOR INDIVIDUALS",
    links: [
      { label: "Membership", href: "/membership" },
      { label: "Live cohort", href: "/cohort" },
    ],
  },
  {
    heading: "FOR COMPANIES",
    links: [
      { label: "Otaku for Teams", href: "/teams" },
      { label: "AI Education", href: "/programs/ai-education" },
      { label: "AI Cowork", href: "/programs/ai-cowork" },
      { label: "AI Automation", href: "/programs/ai-automation" },
      { label: "Production-Ready Agents", href: "/programs/production-ready-agents" },
      { label: "Workshops", href: "/workshops" },
    ],
  },
  {
    heading: "FREE",
    links: [
      { label: "AI-First Operations", href: "/free#ai-first-operations" },
      { label: "Vibe Code Literacy", href: "/free#vibe-code-literacy" },
      { label: "Tutorials", href: "/resources/tutorials" },
      { label: "Live workshops", href: EXTERNAL.liveWorkshops, external: true },
      { label: "YouTube", href: EXTERNAL.youtube, external: true },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About", href: "/about" },
      { label: "Partners", href: "/partners" },
      { label: "Book a free call", href: BOOK_CALL_URL },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Refund Policy", href: "/refunds" },
    ],
  },
];

/**
 * Site footer (Figma "Footer" 321:7218). Desktop (≥1180): brand + 5 columns
 * in one row. Tablet: brand row, then 3 columns. Phone: brand row, then a
 * 2-column grid, always open. A newsletter sign-up row sits above, divided by a rule.
 */
export function SiteFooter() {
  return (
    <footer className="bg-midnight pt-16 pb-10 text-cream">
      <div className="container-site mb-12 flex flex-col gap-4 border-b border-cream/20 pb-12 nav:flex-row nav:items-center nav:justify-between nav:gap-10">
        <div className="flex flex-col gap-1">
          <p className="font-serif text-h5 font-semibold">Get new tutorials and workshop dates by email</p>
          <p className="text-body-s">You’ll confirm by email. Unsubscribe any time.</p>
        </div>
        <div className="w-full nav:w-auto">
          <NewsletterForm tone="dark" />
        </div>
      </div>
      <div className="container-site flex flex-col gap-8 sm:gap-10 nav:flex-row nav:gap-16">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-h5 font-semibold">Otaku Solutions</p>
          <p className="text-body nav:text-body-s">Where your systems and agents come to life.</p>
          <p className="text-eyebrow font-semibold tracking-[0.06em] text-peach">
            BUILT BY TYLAN MILLER, CAO · CTO
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 sm:gap-y-9 nav:flex nav:gap-16">
          {COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col items-start gap-2.5">
              <p className="eyebrow text-peach">{col.heading}</p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener" className="text-body hover:underline nav:text-body-s nav:whitespace-nowrap">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-body hover:underline nav:text-body-s nav:whitespace-nowrap">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
