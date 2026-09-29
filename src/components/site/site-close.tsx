import Image from "next/image";
import { ButtonLink } from "./button";
import { BOOK_CALL_URL } from "./nav-data";

/** Closing call to action on every page (Figma "Close · path to the gate" 321:7095). */
export function SiteClose({ callNote = true }: { callNote?: boolean }) {
  return (
    <section
      aria-labelledby="close-heading"
      className="relative isolate overflow-hidden bg-navy px-6 pt-16 pb-[230px] text-cream sm:px-[84px] sm:pt-20 sm:pb-[200px] lg:min-h-[760px] lg:pt-[110px]"
    >
      <Image
        src="/site/close-scene.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      {/* Phone: soft shade so the call note reads over the clouds */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-[384px] -z-10 h-[236px] bg-gradient-to-b from-[rgb(23_26_56/0)] via-[rgb(23_26_56/0.55)] to-[rgb(23_26_56/0)] sm:hidden"
      />
      <div className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center">
        <h2
          id="close-heading"
          className="text-[38px] leading-[1.05] sm:text-[50px] lg:text-display-l"
        >
          What’s eating <br className="sm:hidden" />
          your <em className="italic">week</em>?
        </h2>
        <p className="text-body-l">
          Bring the process that is costing you the most time. We will tell you whether to learn it,
          scope it, or hand it over.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-3.5">
          <ButtonLink href={BOOK_CALL_URL} external variant="onDarkSolid">
            Book a free call →
          </ButtonLink>
          <ButtonLink href="/#programs" variant="onDarkOutline">
            See programs →
          </ButtonLink>
        </div>
        {callNote && (
          <p className="text-body-xs opacity-80">
            Free, 20–30 minutes. We look at what you need and scope it together.
          </p>
        )}
      </div>
    </section>
  );
}
