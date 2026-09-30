"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Homepage story scrolling. Hooks onto `data-story` elements in the hero and
 * Programs sections; renders nothing itself.
 * - Desktop (≥1024px, tall enough to pin): the hero holds while the sky pans
 *   in toward the path; Programs holds while the doors swing open, then the
 *   heading and cards come in.
 * - Tablet: same moves, scrubbed as the section passes, without pinning.
 * - Phone: the program cards rise in as they scroll into view.
 * Reduced motion: nothing runs, the page stays as designed.
 */
export function ScrollStory() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const q = (s: string) => document.querySelector<HTMLElement>(`[data-story="${s}"]`);
    const hero = q("hero");
    const heroArt = q("hero-art");
    const heroCopy = q("hero-copy");
    const programs = q("programs");
    const doors = q("doors");
    const doorL = q("door-left");
    const doorR = q("door-right");
    const progCopy = q("programs-copy");
    const cards = gsap.utils.toArray<HTMLElement>('[data-story="program-card"]');
    if (!hero || !heroArt || !heroCopy || !programs || !doors || !doorL || !doorR || !progCopy) return;

    const mm = gsap.matchMedia();
    const motion = "(prefers-reduced-motion: no-preference)";

    const doorsTimeline = (tl: gsap.core.Timeline) =>
      tl
        .set(doors, { autoAlpha: 1 })
        .fromTo(doorL, { rotateY: 0 }, { rotateY: -108, ease: "power2.inOut", duration: 0.55 }, 0)
        .fromTo(doorR, { rotateY: 0 }, { rotateY: 108, ease: "power2.inOut", duration: 0.55 }, 0)
        .to(doors, { autoAlpha: 0, duration: 0.1 }, 0.5)
        .from(progCopy, { autoAlpha: 0, y: 40, duration: 0.25 }, 0.4)
        .from(cards, { autoAlpha: 0, y: 60, stagger: 0.07, duration: 0.25 }, 0.55);

    // Desktop, tall enough that the pinned sections fit on screen.
    mm.add(`${motion} and (min-width: 1024px) and (min-height: 760px)`, () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: hero, start: "top top", end: "+=60%", pin: true, scrub: 0.6 },
          defaults: { ease: "none" },
        })
        .to(heroArt, { scale: 1.16, transformOrigin: "35% 100%", duration: 1 }, 0)
        .to(heroCopy, { y: -80, autoAlpha: 0, duration: 0.6 }, 0.4);

      doorsTimeline(
        gsap.timeline({
          scrollTrigger: { trigger: programs, start: "top top", end: "+=110%", pin: true, scrub: 0.6 },
        })
      );
    });

    // Tablet, or a desktop window too short to pin: scrub as the sections pass.
    mm.add(`${motion} and (min-width: 640px) and (max-width: 1023px), ${motion} and (min-width: 1024px) and (max-height: 759px)`, () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
          defaults: { ease: "none" },
        })
        .to(heroArt, { scale: 1.1, transformOrigin: "40% 100%" }, 0)
        .to(heroCopy, { y: -60, autoAlpha: 0 }, 0);

      doorsTimeline(
        gsap.timeline({
          scrollTrigger: { trigger: programs, start: "top 70%", end: "top 10%", scrub: 0.6 },
        })
      );
    });

    // Phone: no doors, no pinning; cards rise in once.
    mm.add(`${motion} and (max-width: 639px)`, () => {
      cards.forEach((card) =>
        gsap.from(card, {
          autoAlpha: 0,
          y: 40,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        })
      );
    });

    return () => mm.revert();
  }, []);

  return null;
}
