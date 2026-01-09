"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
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
            // Animate title
            anime({
              targets: titleRef.current?.querySelectorAll(".title-item"),
              opacity: [0, 1],
              translateY: [20, 0],
              delay: anime.stagger(100),
              duration: 600,
              easing: "easeOutQuart",
            });

            // Animate orbit container
            anime({
              targets: orbitRef.current,
              opacity: [0, 1],
              scale: [0.95, 1],
              duration: 1000,
              easing: "easeOutQuart",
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
      className="py-24 relative overflow-hidden bg-background"
    >
      {/* Technical background accents */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid-tech opacity-[0.02] pointer-events-none" />
      
      <Container className="relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <Badge variant="outline" className="title-item mb-4 opacity-0 font-mono text-xs tracking-widest border-primary/50 text-primary">
            PLATFORMS WE WORK WITH
          </Badge>
          <h2 className="title-item text-4xl sm:text-5xl font-bold text-foreground mb-6 opacity-0 tracking-tight uppercase">
            POWERFUL<br />INTEGRATIONS
          </h2>
          <p className="title-item text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 font-light">
            Engineered for seamless orchestration across the leading AI, automation, and infrastructure stacks.
          </p>
        </div>

        {/* Orbit Visualization */}
        <div ref={orbitRef}>
          <MultiOrbitSemiCircle />
        </div>

        {/* Terminal Hint Decoration */}
        <div className="mt-20 flex flex-col items-center">
          <div className="font-mono text-[10px] text-text-muted mb-4 tracking-[0.2em] uppercase">
            Initialising connection strings... [OK]
          </div>
          <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        </div>
      </Container>
    </section>
  );
}