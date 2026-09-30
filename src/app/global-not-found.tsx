import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/site/button";
import { manrope, newsreader } from "@/components/site/fonts";
import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar, SiteHeader } from "@/components/site/site-header";
import "./(site)/site.css";

export const metadata: Metadata = {
  title: "Page not found | Otaku Solutions",
  robots: { index: false },
};

const POPULAR = [
  { label: "Programs for teams", href: "/#programs" },
  { label: "Services", href: "/services" },
  { label: "Membership", href: "/membership" },
  { label: "Start free", href: "/free" },
  { label: "Tutorials", href: "/resources/tutorials" },
  { label: "About", href: "/about" },
];

/**
 * Figma "404" (Desktop 442:7513 · Tablet 442:11785 · Phone 442:20999). Renders its own
 * <html> because it sits outside both root layouts. No closing scene: the footer follows.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${newsreader.variable} ${manrope.variable}`}>
      <body className="bg-cream-warm">
        <PhoneBar />
        <div className="relative">
          <SiteHeader tone="ink" />
        </div>
        <main
          id="main"
          className="container-site nav:pt-[217px] flex justify-center pt-16 pb-20 sm:pt-[150px] lg:pb-[140px]"
        >
          <div className="flex w-full max-w-[720px] flex-col items-start gap-4">
            <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">ERROR 404</p>
            <h1 className="text-display-l">We can’t find that page.</h1>
            <p className="text-body-l">
              The link may be old, or the page may have moved. Try one of these instead.
            </p>
            <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row">
              <ButtonLink href="/" className="w-full sm:w-auto">
                Go to the homepage
              </ButtonLink>
              <ButtonLink
                href={BOOK_CALL_URL}
                external
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Book a free call
              </ButtonLink>
            </div>
            <p className="text-eyebrow text-muted pt-6 font-bold tracking-[0.08em]">
              POPULAR PAGES
            </p>
            <ul className="-mt-1 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
              {POPULAR.map((p) => (
                <li key={p.href} className="w-full sm:w-auto">
                  <Link
                    href={p.href}
                    className="bg-paper border-rule hover:border-ink flex min-h-12 items-center rounded-[12px] border px-5 text-[0.9375rem] leading-[1.4] font-semibold transition-colors"
                  >
                    {p.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
