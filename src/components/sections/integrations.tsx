"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import anime from "animejs";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";

// All integrations - displayed in mastra-style icon grid
const integrations = [
  { name: "Claude", logo: "/integrations/claude.svg" },
  { name: "n8n", logo: "/integrations/n8n.svg" },
  { name: "Make", logo: "/integrations/make.svg" },
  { name: "Slack", logo: "/integrations/slack.svg" },
  { name: "Airtable", logo: "/integrations/airtable.svg" },
  { name: "Tally", logo: "/integrations/tally.svg" },
  { name: "GoHighLevel", logo: "/integrations/highlevel.png" },
  { name: "ChatGPT", logo: "/integrations/chatgpt.svg" },
  { name: "Gemini", logo: "/integrations/gemini.svg" },
  { name: "OpenAI", logo: "/integrations/openai.svg" },
  { name: "Supabase", logo: "/integrations/supabase.svg" },
  { name: "Mastra", logo: "/integrations/mastra.svg" },
  { name: "Perplexity", logo: "/integrations/perplexity.svg" },
  { name: "Discord", logo: "/integrations/discord.svg" },
];

export function Integrations() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

            // Animate integration cards with stagger from center
            anime({
              targets: gridRef.current?.querySelectorAll(".integration-card"),
              opacity: [0, 1],
              scale: [0.8, 1],
              delay: anime.stagger(50, { from: "center", start: 300 }),
              duration: 500,
              easing: "easeOutQuart",
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <Badge variant="glow" className="title-item mb-4 opacity-0">
            Integrations
          </Badge>
          <h2 className="title-item text-3xl sm:text-4xl font-bold text-text-primary mb-4 opacity-0">
            Platforms We Work With
          </h2>
          <p className="title-item text-text-secondary max-w-2xl mx-auto opacity-0">
            Hands-on experience with leading automation, AI, and no-code platforms.
          </p>
        </div>

        {/* Mastra-style Integration Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-3 max-w-4xl mx-auto"
        >
          {integrations.map((integration) => (
            <div
              key={integration.name}
              className="integration-card group relative aspect-square rounded-xl bg-surface border border-border hover:border-primary/50 transition-all duration-300 opacity-0 cursor-pointer"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon container */}
              <div className="relative w-full h-full flex items-center justify-center p-4">
                <Image
                  src={integration.logo}
                  alt={integration.name}
                  width={40}
                  height={40}
                  className="object-contain w-10 h-10 opacity-70 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
                />
              </div>

              {/* Tooltip on hover */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-surface border border-border text-xs text-text-secondary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                {integration.name}
              </div>
            </div>
          ))}
        </div>

        {/* Connection lines decoration - subtle workflow hint */}
        <div className="mt-16 flex justify-center">
          <svg
            width="400"
            height="60"
            viewBox="0 0 400 60"
            className="text-border opacity-40"
          >
            {/* Horizontal line */}
            <line
              x1="50"
              y1="30"
              x2="350"
              y2="30"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="animate-dash"
            />
            {/* Connection nodes */}
            <circle cx="100" cy="30" r="4" fill="currentColor" className="opacity-60" />
            <circle cx="200" cy="30" r="6" fill="var(--primary)" className="opacity-80" />
            <circle cx="300" cy="30" r="4" fill="currentColor" className="opacity-60" />

            {/* Branching lines */}
            <line
              x1="200"
              y1="30"
              x2="200"
              y2="10"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="200"
              y1="30"
              x2="200"
              y2="50"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* End nodes */}
            <circle cx="200" cy="10" r="3" fill="var(--accent)" className="opacity-60" />
            <circle cx="200" cy="50" r="3" fill="var(--accent)" className="opacity-60" />
          </svg>
        </div>

        <p className="text-center text-sm text-text-muted mt-4">
          Connect your tools into powerful automated workflows
        </p>
      </Container>

      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-dash {
          animation: dash 1.5s linear infinite;
        }
      `}</style>
    </section>
  );
}
