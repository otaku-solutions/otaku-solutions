"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Container } from "@/components/ui/container";
import MultiOrbitSemiCircle from "@/components/ui/multi-orbit-semi-circle";
import { useMode, type ViewMode } from "@/contexts/mode-context";

const modeContent: Record<ViewMode, { description: string }> = {
  educate: {
    description: "We'll show you how to connect to these platforms and more",
  },
  consult: {
    description: "We already work with most of your favorite platforms",
  },
  build: {
    description: "Meet your new tech stack",
  },
};

export function Integrations() {
  const { mode } = useMode();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  const content = modeContent[mode];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: titleRef.current?.querySelectorAll(".title-item"),
              opacity: [0, 1],
              translateY: [15, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutCubic",
            });

            anime({
              targets: orbitRef.current,
              opacity: [0, 1],
              duration: 600,
              delay: 200,
              easing: "easeOutCubic",
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="integrations"
      className="py-20 sm:py-24 relative border-t border-border/50"
    >
      <Container className="relative z-10">
        {/* Section Header - minimal */}
        <div ref={titleRef} className="text-center mb-10 sm:mb-12 px-4">
          <h2 className="title-item text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 opacity-0 animate-[fade-in_0.5s_ease-out_forwards]">
            Powerful Integrations
          </h2>
          <p
            key={mode}
            className="title-item text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-[fade-in_0.5s_ease-out_0.1s_forwards]"
          >
            {content.description}
          </p>
        </div>

        {/* Orbit Visualization */}
        <div ref={orbitRef} className="opacity-0">
          <MultiOrbitSemiCircle />
        </div>

        {/* Clean separator */}
        <div className="mt-24 flex justify-center">
          <div className="w-full max-w-md h-[1px] bg-border" />
        </div>
      </Container>
    </section>
  );
}
