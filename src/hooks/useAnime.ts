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
