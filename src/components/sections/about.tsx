"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Target, Rocket, Shield, Heart } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { animateCounter } from "@/hooks/useAnime";
import { useMode, type ViewMode } from "@/contexts/mode-context";

// Mode-specific content
interface AboutContent {
  headline: string;
  description: string;
  mission: string;
  stats: Array<{ value: number; suffix: string; label: string }>;
}

const modeContent: Record<ViewMode, AboutContent> = {
  educate: {
    headline: "Learning Automation & AI Fundamentals",
    description:
      "We believe anyone can master the fundamentals of automation and AI, especially when they learn the fundamentals.",
    mission:
      "We go beyond just giving automation templates. We give you the skills so you can build whatever comes your way. Our hands-on approach ensures you understand the 'why' behind every workflow, agent, and integration you create.",
    stats: [
      { value: 17, suffix: "", label: "Years of Experience" },
      { value: 500, suffix: "+", label: "Students Trained" },
      { value: 15, suffix: "+", label: "Courses & Programs" },
    ],
  },
  consult: {
    headline: "Strategic Consulting & Optimization",
    description:
      "With 17 years of development experience, our goal is to help businesses save time.",
    mission:
      "We go through your tech stack, identify gaps so you can work smarter not harder. Our proven methodology helps you find automation opportunities, streamline operations, and maximize ROI without unnecessary complexity.",
    stats: [
      { value: 17, suffix: "", label: "Years of Experience" },
      { value: 100, suffix: "+", label: "Companies Consulted" },
      { value: 40, suffix: "%", label: "Avg. Time Savings" },
    ],
  },
  build: {
    headline: "Building Production-Ready Solutions",
    description:
      "With 17 years of developing automation workflows, creating internal tools, agents, dashboards and more.",
    mission:
      "We build battle-tested solutions that scale. From MVPs to enterprise systems, we deliver production-ready code that your team can rely on. Fast turnarounds without sacrificing quality or maintainability.",
    stats: [
      { value: 17, suffix: "", label: "Years of Experience" },
      { value: 200, suffix: "+", label: "Projects Delivered" },
      { value: 4, suffix: " wks", label: "Avg. Build Time" },
    ],
  },
};

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Committed to making automation and AI accessible for individuals and businesses of all sizes.",
  },
  {
    icon: Rocket,
    title: "Innovation First",
    description: "16+ years of automation expertise combined with cutting-edge AI to deliver real impact.",
  },
  {
    icon: Shield,
    title: "Trusted Partner",
    description: "Building long-term relationships through transparency, reliability, and exceptional results.",
  },
  {
    icon: Heart,
    title: "Human-Centered",
    description: "Technology should enhance human potential, not replace it. People always come first.",
  },
];

export function About() {
  const { mode } = useMode();
  const content = modeContent[mode];
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: contentRef.current?.querySelectorAll(".content-item"),
              opacity: [0, 1],
              translateY: [20, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutCubic",
            });

            anime({
              targets: valuesRef.current?.children,
              opacity: [0, 1],
              translateY: [15, 0],
              delay: anime.stagger(80, { start: 200 }),
              duration: 400,
              easing: "easeOutCubic",
            });

            setTimeout(() => {
              content.stats.forEach((stat, index) => {
                const element = statsRef.current?.querySelectorAll(".stat-value")[index];
                if (element) {
                  animateCounter(
                    element as HTMLElement,
                    stat.value,
                    1200,
                    "",
                    stat.suffix
                  );
                }
              });
            }, 400);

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
  }, [content]);

  return (
    <section ref={sectionRef} id="about" className="py-40 relative">
      <Container className="relative z-10">
        {/* Centered Header with increased spacing */}
        <div ref={contentRef} className="max-w-4xl mx-auto text-center mb-24">
          <h2
            key={content.headline}
            className="content-item text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 opacity-0"
          >
            {content.headline}
          </h2>
          <p
            key={content.description}
            className="content-item text-xl text-zinc-400 mb-8 opacity-0"
          >
            {content.description}
          </p>
          <p
            key={content.mission}
            className="content-item text-lg text-zinc-500 opacity-0 max-w-3xl mx-auto"
          >
            {content.mission}
          </p>
        </div>

        {/* Stats Row - minimal styling */}
        <div ref={statsRef} className="content-item opacity-0 grid grid-cols-1 sm:grid-cols-3 gap-12 max-w-5xl mx-auto mb-32">
          {content.stats.map((stat) => (
            <div key={stat.label} className="text-center p-8">
              <div
                className="stat-value text-6xl sm:text-7xl font-bold mb-3 counter-animate text-white"
              >
                0
              </div>
              <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Grid - minimal cards */}
        <div ref={valuesRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {values.map((value) => (
            <Card
              key={value.title}
              variant="default"
              className="opacity-0 group"
            >
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 transition-colors duration-200 group-hover:border-zinc-700">
                  <value.icon className="w-5 h-5 text-zinc-400" />
                </div>
                <CardTitle className="text-white mb-2">
                  {value.title}
                </CardTitle>
                <CardDescription className="text-zinc-500 leading-relaxed">
                  {value.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
