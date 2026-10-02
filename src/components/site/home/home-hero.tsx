import { getImageProps } from "next/image";
import { ButtonLink } from "../button";
import { HeroSky } from "../hero-sky";
import { BOOK_CALL_URL } from "../nav-data";
import { LONGEST_OPENER, RotatingOpener } from "../rotating-opener";
import { SiteHeader } from "../site-header";

const ALT = "";

/** Figma "01 Hero" — Desktop 29:13 · Tablet 311:102 · Phone 311:531. */
export function HomeHero() {
  const common = { alt: ALT, sizes: "100vw", priority: true } as const;
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/site/hero-night-desktop.jpg", width: 2132, height: 1199 });
  const {
    props: { srcSet: tablet },
  } = getImageProps({ ...common, src: "/site/hero-night-tablet.jpg", width: 1312, height: 1536 });
  const { props: phone } = getImageProps({
    ...common,
    src: "/site/hero-night-phone.jpg",
    width: 706,
    height: 1536,
  });

  return (
    <section data-story="hero" className="text-cream relative isolate overflow-hidden bg-[#737fd6]">
      {/* Scroll story (desktop/tablet): the sky pans down toward the path */}
      <div data-story="hero-art" className="absolute inset-0 -z-20 origin-bottom">
        <picture>
          <source media="(min-width: 1024px)" srcSet={desktop} />
          <source media="(min-width: 640px)" srcSet={tablet} />
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img
            {...phone}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover motion-safe:animate-[hero-drift_40s_ease-in-out_infinite_alternate]"
          />
        </picture>
      </div>
      <HeroSky />
      {/* Text fade (readability), desktop */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 -z-10 hidden w-[68%] bg-gradient-to-r from-[rgb(23_26_56/0.55)] via-[rgb(23_26_56/0.3)] via-55% to-[rgb(23_26_56/0)] lg:block"
      />
      <SiteHeader tone="cream" />

      <div className="container-site relative min-h-[848px] pt-6 pb-[120px] sm:min-h-[899px] sm:pt-[108px] sm:pb-[110px] lg:min-h-[810px] lg:pt-[130px]">
        <div data-story="hero-copy" className="flex max-w-[720px] flex-col items-start gap-[22px]">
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
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-4">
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
          <p className="text-body-xs opacity-80 [text-shadow:0_1px_6px_rgb(18_20_46/0.9)]">
            Free, 20–30 minutes. We look at what you need and scope it together.
          </p>
        </div>
      </div>
    </section>
  );
}
