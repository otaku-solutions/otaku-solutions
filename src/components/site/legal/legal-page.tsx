import Link from "next/link";
import { PhoneBar, SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";

/*
 * Legal pages (Figma "Legal pages · Privacy, Terms, Refunds": Desktop 429:7166, Tablet
 * 430:11140, Phone 431:11314). Header with the three legal tabs, a sticky "On this page"
 * list on desktop, and the text on a paper card. No closing scene: the footer follows.
 */

/** Set when the legal text is published or changed. */
export const LEGAL_LAST_UPDATED = "September 30, 2026";

const TABS = [
  { key: "privacy", label: "Privacy", href: "/privacy" },
  { key: "terms", label: "Terms", href: "/terms" },
  { key: "refunds", label: "Refunds", href: "/refunds" },
] as const;

export type LegalSection = { id: string; title: string; body: React.ReactNode };

export function LegalPage({
  current,
  title,
  intro,
  sections,
  before,
}: {
  current: (typeof TABS)[number]["key"];
  title: string;
  intro: string;
  sections: LegalSection[];
  /** Content above the first section (Refund policy "At a glance"). */
  before?: React.ReactNode;
}) {
  return (
    <>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
        <header className="container-site nav:pt-[169px] flex flex-col items-start gap-4 pt-12 pb-10 sm:pt-[150px] sm:pb-12">
          <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">LEGAL</p>
          <h1 className="text-display-l">{title}</h1>
          <p className="text-body-l">{intro}</p>
          <p className="text-meta text-muted font-medium">Last updated: {LEGAL_LAST_UPDATED}</p>
          <nav aria-label="Legal pages" className="flex flex-wrap gap-2 pt-2">
            {TABS.map((t) => {
              const on = t.key === current;
              return (
                <Link
                  key={t.key}
                  href={t.href}
                  aria-current={on ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-full border px-[18px] text-[0.9375rem] leading-[1.4] font-semibold transition-colors ${
                    on ? "border-ink bg-ink text-cream" : "border-rule text-ink hover:border-ink"
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
          </nav>
        </header>
      </div>

      <main id="main" className="container-site flex items-start gap-16 pb-20 lg:pb-[120px]">
        <nav
          aria-label="On this page"
          className="sticky top-8 hidden w-[260px] shrink-0 pt-2 lg:block"
        >
          <p className="text-eyebrow text-muted mb-3 font-bold tracking-[0.08em]">ON THIS PAGE</p>
          <ul className="flex flex-col gap-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-body-s hover:text-rust hover:underline">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="bg-paper border-rule flex w-full min-w-0 flex-col gap-10 rounded-[24px] border px-6 py-8 sm:p-10 lg:max-w-[760px] lg:p-14">
          {before}
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-3">
              <h2 className="text-h5">{s.title}</h2>
              <div className="text-body-m [&_a]:text-rust flex flex-col gap-3 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6">
                {s.body}
              </div>
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
