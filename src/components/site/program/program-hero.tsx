import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "../button";
import { LottiePlay } from "../lottie-play";
import { BOOK_CALL_URL, PAID_CALL_URL } from "../nav-data";
import { SiteHeader } from "../site-header";

const STAMP_TILT = ["rotate-[4deg]", "-rotate-2", "rotate-2"];

/**
 * Program / Services page hero (Figma "Hero · full-bleed", e.g. 95:51 / 323:7616 / 323:8251).
 * Notebook card on lilac; the taped stand-in photo sits beside it on tablet (smaller) and
 * desktop (or under it on tablet with `stackOnTablet`), and is left out on phone.
 */
export function ProgramHero({
  title,
  tagline,
  intro,
  stamps,
  photo,
  motion,
  eyebrow = "PROGRAM · FOR COMPANIES",
  callNote = "Free, 30 minutes. Bring the work that’s eating your week and leave with a plan.",
  callNoteInline = false,
  priceNote,
  membershipLink = true,
  paidCall = false,
  cta,
  titleSize = "display",
  stackOnTablet = false,
}: {
  title: string;
  /** Two lines on tablet/desktop, or one string for a single-line tagline. */
  tagline: [string, string] | string;
  intro: string;
  stamps: string[];
  /** Stand-in photo; leave out to show the empty photo slot as in Figma. */
  photo?: string;
  /** Looping line-drawing animation in place of a photo: /site/motion/hero/<name>.json,
   * with <name>.webp as the still for reduced motion. */
  motion?: string;
  eyebrow?: string;
  callNote?: string;
  /** Call note beside the button (Services) instead of under it. */
  callNoteInline?: boolean;
  /** Price line directly above the call button (Retainer). */
  priceNote?: string;
  membershipLink?: boolean;
  /** Book through the paid checkout instead of the free call (Services). */
  paidCall?: boolean;
  /** Replaces the free-call button and note (Membership and Cohort: checkout). */
  cta?: React.ReactNode;
  /** Cohort's long title sits at heading-2 size. */
  titleSize?: "display" | "h2";
  /** Tablet: the card on top and the photo centered under it (Figma Cohort tablet 343:10624),
   * instead of side by side. Desktop is unchanged. */
  stackOnTablet?: boolean;
}) {
  return (
    <section className="bg-lilac relative">
      <SiteHeader tone="ink" />
      <div className={`container-site flex flex-col items-center gap-10 pt-6 pb-10 sm:pt-[104px] sm:pb-[72px] ${stackOnTablet ? "sm:items-start sm:gap-12" : "sm:flex-row sm:items-center sm:gap-8"} lg:grid lg:min-h-[760px] lg:grid-cols-[640px_1fr] lg:items-center lg:gap-0 lg:pt-[118px] lg:pb-[27px]`}>
        {/* Notebook page */}
        <div className={`bg-paper shadow-paper relative flex w-full flex-col items-start gap-4 rounded-[6px] py-7 pr-5 pl-11 sm:min-w-0 ${stackOnTablet ? "sm:max-w-[600px] lg:max-w-none" : "sm:flex-1"} sm:py-10 sm:pr-8 sm:pl-14 lg:py-11 lg:pr-12 lg:pl-[72px]`}>
          <span
            aria-hidden
            className="bg-peach absolute top-0 bottom-12 left-7 w-0.5 sm:left-10 lg:left-12"
          />
          <p className="text-label-xs font-bold">{eyebrow}</p>
          <h1 className={titleSize === "h2" ? "text-h2" : "text-display-xl"}>{title}</h1>
          <p className="text-quote-l font-serif font-semibold italic">
            {typeof tagline === "string" ? (
              tagline
            ) : (
              <>
                {tagline[0]} <br className="hidden sm:inline" />
                {tagline[1]}
              </>
            )}
          </p>
          <p className="text-body-l">{intro}</p>
          <ul className="flex flex-wrap gap-3.5 py-1">
            {stamps.map((s, i) => (
              <li
                key={s}
                className={`border-rust text-label-xxs text-rust rounded-[4px] border-2 px-3 py-1.5 font-bold whitespace-nowrap ${STAMP_TILT[i % 3]}`}
              >
                {s}
              </li>
            ))}
          </ul>
          {priceNote && <p className="text-h5 font-serif font-semibold">{priceNote}</p>}
          {cta ?? (
            <div
              className={`flex w-full flex-col items-start gap-2.5 ${callNoteInline ? "sm:flex-row sm:items-center sm:gap-4 lg:whitespace-nowrap" : ""}`}
            >
              {paidCall ? (
                <ButtonLink href={PAID_CALL_URL} external className="w-full px-6 sm:w-auto">
                  Book a call →
                </ButtonLink>
              ) : (
                <ButtonLink href={BOOK_CALL_URL} className="w-full px-6 sm:w-auto">
                  Book a free call →
                </ButtonLink>
              )}
              {callNote && <p className="text-body-s">{callNote}</p>}
            </div>
          )}
          {membershipLink && (
            <Link href="/membership" className="text-label-xs text-rust font-bold hover:underline">
              Learning on your own? It’s included in the Membership →
            </Link>
          )}
        </div>

        {/* Taped stand-in photo (tablet + desktop) */}
        <div className={`relative hidden shrink-0 self-center sm:block ${stackOnTablet ? "sm:w-[300px]" : "sm:w-[29%] sm:max-w-[260px]"} lg:mr-[100px] lg:w-[340px] lg:max-w-none lg:justify-self-end`}>
          <div className="bg-paper rotate-2 rounded-[22px] p-2.5 shadow-[0_14px_30px_rgb(31_31_51/0.18)]">
            {photo ? (
              <Image
                src={photo}
                alt=""
                width={720}
                height={1280}
                sizes="(min-width: 64rem) 340px, 260px"
                className="aspect-[340/594] w-full rounded-[14px] object-cover"
                priority
              />
            ) : motion ? (
              <LottiePlay
                src={`/site/motion/hero/${motion}.json`}
                loop
                fit="cover"
                className="aspect-[340/594] w-full overflow-hidden rounded-[14px] bg-[#faf5eb]"
                still={
                  <Image
                    src={`/site/motion/hero/${motion}.webp`}
                    alt=""
                    width={540}
                    height={960}
                    sizes="(min-width: 64rem) 340px, 260px"
                    className="size-full object-cover"
                  />
                }
              />
            ) : (
              <div aria-hidden className="aspect-[340/594] w-full rounded-[14px] bg-[#737fd6]" />
            )}
          </div>
          <span
            aria-hidden
            className="bg-tape absolute -top-3 left-[26%] h-7 w-[45%] -rotate-3 lg:-top-4 lg:left-[30%] lg:h-8 lg:w-[120px]"
          />
        </div>
      </div>
    </section>
  );
}
