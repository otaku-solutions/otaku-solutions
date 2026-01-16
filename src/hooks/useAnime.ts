"use client";

import { useEffect, useRef, useCallback, RefObject } from "react";
import anime from "animejs";

interface UseAnimeOptions {
  targets?: string | HTMLElement | HTMLElement[] | NodeListOf<HTMLElement>;
  autoplay?: boolean;
  loop?: boolean | number;
  direction?: "normal" | "reverse" | "alternate";
  easing?: string;
  duration?: number;
  delay?: number | ((el: HTMLElement, i: number) => number);
  // Animation properties
  translateY?: number | string | number[];
  translateX?: number | string | number[];
  opacity?: number | number[];
  scale?: number | number[];
  rotate?: number | string | number[];
  rotateX?: number | string | number[];
  rotateY?: number | string | number[];
  filter?: string | string[];
  // Additional properties
  [key: string]: unknown;
}

// ============================================
// ANIMATION PRESETS (Linear-style: Minimal & Fast)
// ============================================

export const animationPresets = {
  // Hero entrance - Simple fade + slide
  heroEntrance: {
    opacity: [0, 1],
    translateY: [10, 0],
    duration: 400,
    easing: "easeOutCubic",
  },

  // Hero badge - Simple fade
  heroBadge: {
    opacity: [0, 1],
    duration: 300,
    easing: "easeOutCubic",
  },

  // Card rise - Simple lift
  cardRise: {
    opacity: [0, 1],
    translateY: [15, 0],
    duration: 350,
    easing: "easeOutCubic",
  },

  // Slide from left
  slideFromLeft: {
    opacity: [0, 1],
    translateX: [-15, 0],
    duration: 350,
    easing: "easeOutCubic",
  },

  // Slide from right
  slideFromRight: {
    opacity: [0, 1],
    translateX: [15, 0],
    duration: 350,
    easing: "easeOutCubic",
  },

  // Soft appear - Very subtle
  softAppear: {
    opacity: [0, 1],
    translateY: [8, 0],
    duration: 300,
    easing: "easeOutCubic",
  },

  // Stat counter entrance - No scale
  statEntrance: {
    opacity: [0, 1],
    translateY: [8, 0],
    duration: 350,
    easing: "easeOutCubic",
  },
} as const;

// ============================================
// STAGGER PATTERNS (Simplified)
// ============================================

export const staggerPatterns = {
  // Sequential with minimal delay
  sequential: (delay: number = 50) => anime.stagger(delay, { from: "first" }),

  // Custom start delay
  withStart: (delay: number, start: number) =>
    anime.stagger(delay, { start }),
};

export function useAnime<T extends HTMLElement = HTMLElement>() {
  const elementRef = useRef<T>(null);
  const animationRef = useRef<anime.AnimeInstance | null>(null);

  const animate = useCallback((options: UseAnimeOptions) => {
    if (!elementRef.current) return null;

    const { targets, ...rest } = options;
    animationRef.current = anime({
      targets: targets || elementRef.current,
      ...rest,
    });

    return animationRef.current;
  }, []);

  const pause = useCallback(() => {
    animationRef.current?.pause();
  }, []);

  const play = useCallback(() => {
    animationRef.current?.play();
  }, []);

  const restart = useCallback(() => {
    animationRef.current?.restart();
  }, []);

  const reverse = useCallback(() => {
    animationRef.current?.reverse();
  }, []);

  useEffect(() => {
    return () => {
      animationRef.current?.pause();
    };
  }, []);

  return {
    ref: elementRef,
    animate,
    pause,
    play,
    restart,
    reverse,
    animation: animationRef.current,
  };
}

// Scroll-triggered animation hook
export function useScrollAnimation<T extends HTMLElement = HTMLElement>(
  options: UseAnimeOptions & { threshold?: number }
) {
  const elementRef = useRef<T>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const { threshold = 0.2, ...animeOptions } = options;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            anime({
              targets: element,
              ...animeOptions,
            });
          }
        });
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [options]);

  return elementRef;
}

// Stagger animation utility (simplified)
export function createStaggerAnimation(
  targets: string | HTMLElement | HTMLElement[] | NodeListOf<HTMLElement>,
  options: Omit<UseAnimeOptions, "targets"> & { stagger?: number }
) {
  const { stagger = 50, delay, ...rest } = options;

  return anime({
    targets,
    delay: anime.stagger(stagger, { start: typeof delay === "number" ? delay : 0 }),
    ...rest,
  });
}

// Timeline utility
export function createTimeline(options?: Parameters<typeof anime.timeline>[0]) {
  return anime.timeline(options);
}

// ============================================
// PARALLAX HOOK
// ============================================

export function useParallax(
  elementRef: RefObject<HTMLElement | null>,
  speed: number = 0.1
) {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let rafId: number;

    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const yOffset = scrollY * speed;
        element.style.transform = `translateY(${yOffset}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [elementRef, speed]);
}

// ============================================
// MOUSE FOLLOW HOOK (Simplified - More Subtle)
// ============================================

export function useMouseFollow(
  containerRef: RefObject<HTMLElement | null>,
  elementsSelector: string,
  intensity: number = 0.01
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const elements = container.querySelectorAll(elementsSelector);
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      elements.forEach((el, i) => {
        const element = el as HTMLElement;
        const multiplier = intensity * (1 + i * 0.3);
        const x = (e.clientX - centerX) * multiplier;
        const y = (e.clientY - centerY) * multiplier;

        anime({
          targets: element,
          translateX: x,
          translateY: y,
          duration: 400,
          easing: "easeOutCubic",
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [containerRef, elementsSelector, intensity]);
}

// ============================================
// COUNTER ANIMATION UTILITY
// ============================================

export function animateCounter(
  element: HTMLElement,
  target: number,
  duration: number = 2000,
  prefix: string = "",
  suffix: string = ""
) {
  const obj = { value: 0 };

  anime({
    targets: obj,
    value: target,
    round: 1,
    duration,
    easing: "easeOutQuart",
    update: () => {
      element.textContent = `${prefix}${obj.value.toLocaleString()}${suffix}`;
    },
  });
}

// ============================================
// SCROLL-TRIGGERED COUNTER
// ============================================

export function useScrollCounter(
  elementRef: RefObject<HTMLElement | null>,
  target: number,
  options?: {
    duration?: number;
    prefix?: string;
    suffix?: string;
    threshold?: number;
  }
) {
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const {
      duration = 2000,
      prefix = "",
      suffix = "",
      threshold = 0.5,
    } = options || {};

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            animateCounter(element, target, duration, prefix, suffix);
          }
        });
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [elementRef, target, options]);
}

// ============================================
// 3D TILT EFFECT HOOK (More Subtle)
// ============================================

export function useTiltEffect(
  elementRef: RefObject<HTMLElement | null>,
  options?: {
    maxTilt?: number;
    scale?: number;
    perspective?: number;
  }
) {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const { maxTilt = 1, scale = 1.01, perspective = 1000 } = options || {};

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      element.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
    };

    const handleMouseLeave = () => {
      anime({
        targets: element,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 300,
        easing: "easeOutCubic",
      });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [elementRef, options]);
}
