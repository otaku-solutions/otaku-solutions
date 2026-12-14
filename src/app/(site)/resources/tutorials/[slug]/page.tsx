import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/site/button";
import { dmMono } from "@/components/site/fonts";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar, SiteHeader } from "@/components/site/site-header";
import { CodeBlock } from "@/components/site/tutorials/code-block";
import { TutorialCard, topicLabel } from "@/components/site/tutorials/tutorial-card";
import {
  getRelatedTutorials,
  getTutorialBySlug,
  tutorials,
  type Tutorial,
} from "@/lib/content/tutorials-content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return tutorials.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTutorialBySlug((await params).slug);
  if (!t) return {};
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/resources/tutorials/${t.slug}` },
  };
}

const anchor = (title: string) =>
  title
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Two tutorials to read next: the listed related ones, topped up from the same topic. */
function keepGoing(t: Tutorial) {
  const picks = getRelatedTutorials(t);
  for (const other of tutorials) {
    if (picks.length >= 2) break;
    if (other.slug !== t.slug && other.category === t.category && !picks.includes(other)) {
      picks.push(other);
    }
  }
  return picks.slice(0, 2);
}

/** Figma "Page · Tutorial (template)" — Desktop 438:7444 (Tablet and Phone in "Kept pages"). */
export default async function TutorialPage({ params }: Props) {
  const t = getTutorialBySlug((await params).slug);
  if (!t) notFound();

  const { intro, sections, conclusion } = t.content;
  const toc = [
    ...sections.map((s) => ({ id: anchor(s.title), title: s.title })),
    ...(t.files ? [{ id: "get-the-files", title: t.files.title }] : []),
    ...(conclusion ? [{ id: "wrap-up", title: "Wrap-up" }] : []),
  ];
  const related = keepGoing(t);

  return (
    <div className={dmMono.variable}>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
        <header className="container-site nav:pt-[161px] flex flex-col items-start gap-4 pt-10 pb-8 sm:pt-[142px] lg:pb-10">
          <nav aria-label="Breadcrumb" className="text-meta text-muted">
            <Link href="/resources/tutorials" className="hover:text-rust hover:underline">
              Tutorials
            </Link>
            <span aria-hidden> / </span>
            <span>{topicLabel(t.category)}</span>
          </nav>
          <h1 className="text-h1">{t.title}</h1>
          <p className="text-eyebrow text-rust font-bold tracking-[0.08em] uppercase">
            {topicLabel(t.category)} · {t.duration}
          </p>
          <p className="text-body-l max-w-[1100px]">{intro}</p>
        </header>
      </div>

      <main id="main">
        <div className="container-site flex items-start gap-16 pb-16 lg:pb-[72px]">
          <nav
            aria-label="On this page"
            className="sticky top-8 hidden w-[240px] shrink-0 pt-2 lg:block"
          >
            <p className="text-eyebrow text-muted mb-3 font-bold tracking-[0.08em]">ON THIS PAGE</p>
            <ul className="flex flex-col gap-3">
              {toc.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-body-s hover:text-rust hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="flex w-full min-w-0 flex-col gap-10 lg:max-w-[720px]">
            {sections.map((s, i) => (
              <section
                key={s.title}
                id={anchor(s.title)}
                className="flex scroll-mt-24 flex-col gap-3.5"
              >
                <h2 className="text-h4">
                  {i + 1}. {s.title}
                </h2>
                <p className="text-body-m">{s.content}</p>
                {s.code && <CodeBlock language={s.code.language} code={s.code.code} />}
                {s.links?.map((l) => (
                  <ButtonLink
                    key={l.href}
                    href={l.href}
                    external={l.href.startsWith("http")}
                    variant="secondary"
                    className="w-full sm:w-auto sm:self-start"
                  >
                    {l.label} →
                  </ButtonLink>
                ))}
              </section>
            ))}
            {t.files && (
              <section
                id="get-the-files"
                aria-labelledby="get-the-files-title"
                className="border-rule flex scroll-mt-24 flex-col gap-3 rounded-[16px] border p-6 sm:p-7"
              >
                <h2 id="get-the-files-title" className="text-h5">
                  {t.files.title}
                </h2>
                <p className="text-body-m">{t.files.description}</p>
                <NewsletterForm interest={t.files.interest} />
              </section>
            )}
            {conclusion && (
              <section
                id="wrap-up"
                className="bg-lilac flex scroll-mt-24 flex-col gap-3 rounded-[16px] p-6 sm:p-7"
              >
                <h2 className="text-h5">Wrap-up</h2>
                <p className="text-body-m">{conclusion}</p>
              </section>
            )}
          </article>
        </div>

        <section className="bg-lilac-mist py-16 lg:py-[72px]">
          <div className="container-site flex flex-col items-start gap-6">
            <h2 className="text-h2">Keep going</h2>
            {related.length > 0 && (
              <ul className="grid w-full gap-4 sm:grid-cols-2 sm:gap-6">
                {related.map((r) => (
                  <li key={r.slug} className="flex">
                    <TutorialCard tutorial={r} className="w-full" />
                  </li>
                ))}
              </ul>
            )}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href="/free" className="w-full sm:w-auto">
                Learn this with us live →
              </ButtonLink>
              <ButtonLink
                href="/resources/tutorials"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                All tutorials
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
