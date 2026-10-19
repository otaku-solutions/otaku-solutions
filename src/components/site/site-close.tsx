import Image from "next/image";
import { ButtonLink } from "./button";
import { LazyLoopVideo } from "./lazy-loop-video";
import { BOOK_CALL_URL, PAID_CALL_URL } from "./nav-data";

/**
 * Closing call to action on every page (Figma "Close · path to the gate" 321:7095).
 * `paidCall` (Services) books through the paid checkout instead of the free call.
 */
export function SiteClose({
  callNote = true,
  paidCall = false,
}: {
  callNote?: boolean;
  paidCall?: boolean;
}) {
  return (
    <section
      aria-labelledby="close-heading"
      className="bg-navy text-cream relative isolate flex min-h-[640px] flex-col justify-center overflow-hidden px-6 py-20 sm:min-h-[680px] sm:px-[84px] lg:min-h-[760px] lg:py-24"
    >
      {/* Mountain lake at dusk: the waterfall pours, ripples cross the lake, still camera.
          Poster first; the loop only downloads when the section is near. On phones both
          lean right so the waterfall stays in frame. */}
      <Image
        src="/site/close-lake-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[90%_50%] sm:object-center"
      />
      <LazyLoopVideo
        sources={[
          { src: "/site/close-lake-phone.mp4", media: "(max-width: 639px)" },
          { src: "/site/close-lake-desktop.mp4" },
        ]}
        className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
      />
      {/* Readability: a soft pool of shade behind the copy, which sits in the middle */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_45%_at_50%_50%,rgb(20_22_48/0.5)_0%,rgb(20_22_48/0.28)_55%,rgb(20_22_48/0)_100%),linear-gradient(180deg,rgb(20_22_48/0.2)_0%,rgb(20_22_48/0)_40%,rgb(20_22_48/0)_70%,rgb(20_22_48/0.2)_100%)] sm:bg-[radial-gradient(ellipse_48%_45%_at_50%_50%,rgb(20_22_48/0.5)_0%,rgb(20_22_48/0.28)_55%,rgb(20_22_48/0)_100%),linear-gradient(180deg,rgb(20_22_48/0.2)_0%,rgb(20_22_48/0)_40%,rgb(20_22_48/0)_70%,rgb(20_22_48/0.2)_100%)]"
      />
      <div className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center [text-shadow:0_2px_18px_rgb(14_16_38/0.55)]">
        <h2
          id="close-heading"
          className="lg:text-display-l text-[38px] leading-[1.05] sm:text-[50px]"
        >
          What’s eating <br className="sm:hidden" />
          your <em className="italic">week</em>?
        </h2>
        <p className="text-body-l">
          Bring the process that is costing you the most time. We will tell you whether to learn it,
          scope it, or hand it over.
        </p>
        <div className="flex w-full flex-col gap-3 [text-shadow:none] sm:w-auto sm:flex-row sm:gap-3.5">
          {paidCall ? (
            <ButtonLink href={PAID_CALL_URL} external variant="onDarkSolid">
              Book a call →
            </ButtonLink>
          ) : (
            <ButtonLink href={BOOK_CALL_URL} variant="onDarkSolid">
              Book a free call →
            </ButtonLink>
          )}
          <ButtonLink href="/#programs" variant="onDarkOutline">
            See programs →
          </ButtonLink>
        </div>
        {callNote && !paidCall && (
          <p className="text-body-xs font-semibold opacity-95 [text-shadow:0_1px_3px_rgb(14_16_38/0.7),0_1px_10px_rgb(14_16_38/0.6)]">
            Free, 30 minutes. Bring the work that’s eating your week and leave with a plan.
          </p>
        )}
      </div>
    </section>
  );
}
