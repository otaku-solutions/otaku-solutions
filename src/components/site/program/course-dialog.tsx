"use client";

import { useRef } from "react";
import { Course } from "../free/course";
import { PROGRAM_COURSES } from "./program-courses";

/**
 * "View the course →" on a program tour's course tab, and the pop-up it opens (Figma
 * "Overlay · AI Operator course" 207:2701 and its siblings). The button is a real link to
 * the course's own page, so it still works without JavaScript and in a new tab.
 */
export function CourseDialog({ slug }: { slug: string }) {
  const course = PROGRAM_COURSES[slug];
  const dialog = useRef<HTMLDialogElement>(null);
  const href = `/programs/${slug}/course`;

  const open = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks open the page in a new tab as usual
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    dialog.current?.showModal();
  };

  return (
    <>
      <a
        href={href}
        onClick={open}
        className="bg-burnt-orange text-label-s text-cream hover:bg-rust rounded-button inline-flex min-h-11 items-center self-start px-4 font-bold transition-colors"
      >
        View the course →
      </a>
      <dialog
        ref={dialog}
        aria-label={course.title}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-[#e7e5ea] p-0 backdrop:bg-[rgb(30_32_51/0.4)]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 pt-4 pb-10 sm:px-6 lg:pt-6">
          <form method="dialog" className="flex justify-end">
            <button
              type="submit"
              className="bg-paper text-label-s text-ink hover:bg-cream flex min-h-11 items-center gap-1.5 rounded-[10px] px-4 font-bold shadow-[0_2px_8px_rgb(26_26_64/0.1)]"
            >
              Close <span aria-hidden>✕</span>
            </button>
          </form>
          <Course
            code={course.code}
            sideTitle={course.sideTitle}
            title={course.title}
            eyebrow={course.eyebrow}
            intro={course.intro}
            modules={course.modules}
            headingLevel={2}
          />
        </div>
      </dialog>
    </>
  );
}
