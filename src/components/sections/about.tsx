"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import { ArrowRight } from "lucide-react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { animateCounter } from "@/hooks/useAnime";
import { useMode, type ViewMode } from "@/contexts/mode-context";

// Mode-specific content for the About text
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

// Mode-specific content for badge, Lottie, and CTA
const modeExtras: Record<ViewMode, {
  badge: string;
  lottie: string;
  actionText: string;
  actionLink: string;
}> = {
  educate: {
    badge: "EDUCATE",
    lottie: "https://lottie.host/d3206870-f536-440c-a439-1d2e9ca61511/zHEco8C7fp.lottie",
    actionText: "Join free course",
    actionLink: "/individual/starter",
  },
  consult: {
    badge: "STRATEGIZE",
    lottie: "https://lottie.host/15f7214e-4409-439a-9e16-06c79cbe223b/0rssVCh415.lottie",
    actionText: "Book a call",
    actionLink: "/#contact",
  },
  build: {
    badge: "BUILD",
    lottie: "https://lottie.host/d951ba21-41fa-4d3d-b54b-9dcb49eb4649/Lo4qC7JIvs.lottie",
    actionText: "Book a call",
    actionLink: "/#contact",
  },
};

export function About() {
  const { mode } = useMode();
  const content = modeContent[mode];
  const extras = modeExtras[mode];
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const lottieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Make content visible immediately
    const contentItems = contentRef.current?.querySelectorAll(".content-item");

    if (contentItems) {
      contentItems.forEach(el => (el as HTMLElement).style.opacity = "1");
    }

    if (statsRef.current) {
      statsRef.current.style.opacity = "1";
    }

    if (lottieRef.current) {
      lottieRef.current.style.opacity = "1";
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: contentRef.current?.querySelectorAll(".content-item"),
              translateY: [20, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutCubic",
            });

            // Lottie card animates after text
            anime({
              targets: lottieRef.current,
              translateY: [20, 0],
              delay: 300,
              duration: 400,
              easing: "easeOutCubic",
            });

            // Stats animate after card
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
            }, 600);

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
    <section ref={sectionRef} id="about" className="py-20 sm:py-24 relative border-t border-border/50">
      <Container className="relative z-10">
        {/* Badge + Header */}
        <div ref={contentRef} className="max-w-4xl mx-auto text-center mb-10">
          <Badge
            variant="outline"
            className="content-item mb-6 opacity-0 text-xs border-border text-muted-foreground bg-foreground/5"
          >
            {extras.badge}
          </Badge>
          <h2
            key={content.headline}
            className="content-item text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 opacity-0"
          >
            {content.headline}
          </h2>
          <p
            key={content.description}
            className="content-item text-xl text-muted-foreground mb-8 opacity-0"
          >
            {content.description}
          </p>
          <p
            key={content.mission}
            className="content-item text-lg text-muted-foreground opacity-0 max-w-3xl mx-auto"
          >
            {content.mission}
          </p>
        </div>

        {/* Lottie Animation */}
        <div ref={lottieRef} className="mx-auto mb-10 text-center px-4">
          <div className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] mx-auto">
            <DotLottieReact
              src={extras.lottie}
              loop
              autoplay
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <Link href={extras.actionLink}>
            <Button variant="outline" size="lg" className="group mt-6">
              {extras.actionText}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Stats Row */}
        <div ref={statsRef} className="content-item opacity-0 grid grid-cols-3 gap-2 sm:gap-6 md:gap-12 max-w-5xl mx-auto px-2 sm:px-4">
          {content.stats.map((stat) => (
            <div key={stat.label} className="text-center p-2 sm:p-4 md:p-8">
              <div
                className="stat-value text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-1 sm:mb-3 counter-animate text-foreground"
              >
                0
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
