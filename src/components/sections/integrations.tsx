"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Container } from "@/components/ui/container";
import MultiOrbitSemiCircle from "@/components/ui/multi-orbit-semi-circle";

export function Integrations() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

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
      className="py-40 relative"
    >
      <Container className="relative z-10">
        {/* Section Header - minimal */}
        <div ref={titleRef} className="text-center mb-20">
          <h2 className="title-item text-5xl sm:text-6xl font-bold text-white mb-6 opacity-0">
            Powerful Integrations
          </h2>
          <p className="title-item text-lg text-zinc-400 max-w-2xl mx-auto opacity-0">
            Engineered for seamless orchestration across the leading AI, automation, and infrastructure stacks.
          </p>
        </div>

        {/* Orbit Visualization */}
        <div ref={orbitRef} className="opacity-0">
          <MultiOrbitSemiCircle />
        </div>

        {/* Clean separator */}
        <div className="mt-24 flex justify-center">
          <div className="w-full max-w-md h-[1px] bg-zinc-800" />
        </div>
      </Container>
    </section>
  );
}
