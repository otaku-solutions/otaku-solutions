"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BOOK_CALL_URL } from "../nav-data";

export type Question = {
  icon: string;
  q: string;
  a: string;
  bookCall?: boolean;
  /** Link after the answer (Membership: "See Otaku for Teams →"). */
  link?: { href: string; label: string };
};

/**
 * "Questions" on a ruled page. Desktop opens with every answer showing (as in
 * Figma 207:2872); tablet and phone start closed as an accordion (Figma phone 323:8399).
 */
export function ProgramQuestions({
  items,
  tone = "cream",
}: {
  items: Question[];
  tone?: "cream" | "lilac";
}) {
  const [open, setOpen] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) setOpen(items.map(() => true));
  }, [items]);

  return (
    <section className={`${tone === "lilac" ? "bg-lilac" : "bg-cream"} sm:py-section py-16`}>
      <div className="container-site">
        <div className="bg-paper rounded-[6px] px-5 py-10 sm:px-10 lg:py-12 lg:pr-14 lg:pl-24">
          <h2 className="text-h2">Questions</h2>
          <ul>
            {items.map((item, i) => (
              <li key={item.q} className="border-b border-[#737fd6]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open[i]}
                    aria-controls={`q-${i}`}
                    onClick={() => setOpen((o) => o.map((v, j) => (j === i ? !v : v)))}
                    className="flex w-full items-start gap-4 py-6 text-left sm:gap-7 lg:cursor-default"
                  >
                    <span className="bg-lilac flex size-11 shrink-0 items-center justify-center rounded-full">
                      <img src={item.icon} alt="" width={22} height={22} className="size-[22px]" />
                    </span>
                    <span className="text-label-l flex-1 pt-2.5 font-sans font-bold lg:pt-0">
                      {item.q}
                    </span>
                    <img
                      src={open[i] ? "/site/icons/chevron-up.svg" : "/site/icons/chevron-down.svg"}
                      alt=""
                      width={14}
                      height={7}
                      className="mt-5 h-[7px] w-[14px] shrink-0 lg:hidden"
                    />
                  </button>
                </h3>
                <div
                  id={`q-${i}`}
                  hidden={!open[i]}
                  className="-mt-3 pb-6 pl-[60px] sm:pl-[72px] lg:-mt-[38px]"
                >
                  <p className="text-body-m">
                    {item.bookCall ? (
                      <a
                        href={BOOK_CALL_URL}
                        target="_blank"
                        rel="noopener"
                        className="hover:text-rust underline underline-offset-2"
                      >
                        {item.a}
                      </a>
                    ) : (
                      item.a
                    )}
                    {item.link && (
                      <>
                        {" "}
                        <Link href={item.link.href} className="text-rust font-bold hover:underline">
                          {item.link.label}
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
