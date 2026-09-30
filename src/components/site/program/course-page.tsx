import type { Metadata } from "next";
import Link from "next/link";
import { Course } from "../free/course";
import { SiteFooter } from "../site-footer";
import { PhoneBar, SiteHeader } from "../site-header";
import { PROGRAM_COURSES } from "./program-courses";

/** Metadata for a program course's own page (the pop-up at its own address). */
export function courseMetadata(slug: string): Metadata {
  const c = PROGRAM_COURSES[slug];
  return {
    title: `${c.title}: part of ${c.program}`,
    description: c.intro,
    alternates: { canonical: `/programs/${slug}/course` },
  };
}

/**
 * A program's self-paced course at its own address, e.g. /programs/ai-education/course.
 * Same content as the "View the course" pop-up on the program page, with a way back.
 */
export function CoursePage({ slug }: { slug: string }) {
  const c = PROGRAM_COURSES[slug];
  return (
    <>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
      </div>
      <main
        id="main"
        className="container-site nav:pt-[137px] flex flex-col gap-6 pt-8 pb-16 sm:pt-[118px] lg:pb-24"
      >
        <h1 className="sr-only">{c.title}</h1>
        <Link
          href={`/programs/${slug}`}
          className="text-label-s hover:text-rust self-start font-bold hover:underline"
        >
          ← Back to {c.program}
        </Link>
        <Course
          code={c.code}
          sideTitle={c.sideTitle}
          title={c.title}
          eyebrow={c.eyebrow}
          intro={c.intro}
          modules={c.modules}
          headingLevel={2}
        />
      </main>
      <SiteFooter />
    </>
  );
}
