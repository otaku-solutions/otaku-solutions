import { ButtonLink } from "../button";
import { BOOK_CALL_URL } from "../nav-data";
import { LONGEST_OPENER, RotatingOpener } from "../rotating-opener";
import { SiteHeader } from "../site-header";

/**
 * Homepage hero: a silent, looping day-cycle video of a flower field (sunrise → midday →
 * sunset → night, ~30s, still camera) behind the copy. The poster frame doubles as the
 * loading state and as the picture for visitors who prefer reduced motion.
 */
export function HomeHero() {
  return (
    <section data-story="hero" className="text-cream relative isolate overflow-hidden bg-[#3b426d]">
      {/* Scroll story (desktop/tablet): the field pans in as the hero scrolls away */}
      <div data-story="hero-art" className="absolute inset-0 -z-20 origin-bottom">
        <div className="absolute inset-0 motion-safe:animate-[hero-drift_40s_ease-in-out_infinite_alternate]">
          <img
            src="/site/hero-day-cycle-poster.jpg"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/site/hero-day-cycle-poster.jpg"
            aria-hidden
            className="absolute inset-0 size-full object-cover motion-reduce:hidden"
          >
            <source
              src="/site/hero-day-cycle-phone.mp4"
              type="video/mp4"
              media="(max-width: 639px)"
            />
            <source src="/site/hero-day-cycle-desktop.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Readability: the light changes through the loop, so the copy sits on a dark wash
          sized for the brightest moment (midday). Phone: top-to-bottom wash behind the
          full-width copy. Tablet/desktop: a soft pool behind the copy that fades out to the
          right, plus a darker band at the bottom-left for the small print. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(20_22_48/0.55)_0%,rgb(20_22_48/0.5)_55%,rgb(20_22_48/0.62)_100%)] sm:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[radial-gradient(ellipse_62%_75%_at_22%_52%,rgb(20_22_48/0.64)_0%,rgb(20_22_48/0.44)_45%,rgb(20_22_48/0)_100%),linear-gradient(90deg,rgb(20_22_48/0.45)_0%,rgb(20_22_48/0.2)_45%,rgb(20_22_48/0)_70%),linear-gradient(180deg,rgb(20_22_48/0.45)_0%,rgb(20_22_48/0)_18%,rgb(20_22_48/0)_62%,rgb(20_22_48/0.35)_100%)] sm:block"
      />
      <SiteHeader tone="cream" />

      <div className="container-site relative min-h-[848px] pt-6 pb-[120px] sm:min-h-[899px] sm:pt-[108px] sm:pb-[110px] lg:min-h-[810px] lg:pt-[130px]">
        <div
          data-story="hero-copy"
          className="flex max-w-[720px] flex-col items-start gap-[22px] [text-shadow:0_2px_18px_rgb(14_16_38/0.55)]"
        >
          {/* Invisible copy with the longest opener holds the height, so rotating words never
              push the rest of the hero up or down. */}
          <div className="grid">
            <h1 className="text-display-xl [grid-area:1/1]">
              <RotatingOpener /> doing work a <em className="italic">system</em> should be doing.
            </h1>
            <p aria-hidden className="text-display-xl invisible [grid-area:1/1]">
              <span className="inline-block">{LONGEST_OPENER}</span> doing work a{" "}
              <em className="italic">system</em> should be doing.
            </p>
          </div>
          <p className="text-body-l max-w-[640px]">
            Otaku Solutions is an automation and AI agency that educates, consults, and develops
            internal tools and automated workflows so your team spends its hours on the work only
            people can do.
          </p>
          <div className="flex w-full flex-col gap-2.5 [text-shadow:none] sm:w-auto sm:flex-row sm:gap-4">
            <ButtonLink
              href={BOOK_CALL_URL}
              external
              variant="onDarkSolid"
              className="bg-rust hover:bg-burnt-orange"
            >
              Book a free call →
            </ButtonLink>
            <ButtonLink href="/free" variant="onDarkOutline">
              Start free →
            </ButtonLink>
          </div>
          <p className="text-body-xs font-semibold opacity-95 [text-shadow:0_1px_3px_rgb(14_16_38/0.7),0_1px_10px_rgb(14_16_38/0.6)]">
            Free, 20–30 minutes. We look at what you need and scope it together.
          </p>
        </div>
      </div>
    </section>
  );
}
