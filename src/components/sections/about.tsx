"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Target, Rocket, Shield, Heart } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/ui/container";
import { animateCounter } from "@/hooks/useAnime";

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

const stats = [
  { value: 16, suffix: "", label: "Years of Automation Experience", color: "primary" },
  { value: 4, suffix: "", label: "Years of A.I. Experience", color: "accent" },
  { value: 200, suffix: "+", label: "Clients Served", color: "success" },
];

export function About() {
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
              translateX: [-30, 0],
              delay: anime.stagger(100),
              duration: 700,
              easing: "easeOutCubic",
            });

            anime({
              targets: valuesRef.current?.children,
              opacity: [0, 1],
              translateY: [25, 0],
              scale: [0.98, 1],
              delay: anime.stagger(120, { start: 300 }),
              duration: 600,
              easing: "easeOutCubic",
            });

            setTimeout(() => {
              stats.forEach((stat, index) => {
                const element = statsRef.current?.querySelectorAll(".stat-value")[index];
                if (element) {
                  animateCounter(
                    element as HTMLElement,
                    stat.value,
                    1500,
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
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 relative bg-surface/30 overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <Badge variant="outline" className="content-item mb-4 opacity-0 border-primary/30 bg-primary/5 text-primary">
              Mission Profile
            </Badge>
            <h2 className="content-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0">
              Empowering Through{" "}
              <span className="text-gradient">Automation & AI</span>
            </h2>
            <p className="content-item text-lg text-text-secondary mb-6 opacity-0">
              We help individuals and businesses harness the full power of automation and AI to transform the way they work, scale their operations, and achieve more with less.
            </p>
            <p className="content-item text-text-secondary mb-8 opacity-0">
              With 16 years of automation expertise and 4 years pioneering AI solutions, Otaku Solutions is your trusted partner for unlocking efficiency and innovation. We don&apos;t just implement tools – we design intelligent systems that drive real results and empower your team to thrive in the modern era.
            </p>

            {/* Stats */}
            <Card variant="glass" className="content-item opacity-0">
              <CardContent className="p-6">
                <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                  {stats.map((stat, index) => (
                    <div key={stat.label} className="text-center">
                      <div
                        className="stat-value text-3xl font-bold mb-1 counter-animate"
                        style={{
                          color:
                            stat.color === "primary"
                              ? "var(--primary)"
                              : stat.color === "accent"
                              ? "var(--accent)"
                              : "var(--success)",
                        }}
                      >
                        0
                      </div>
                      <div className="text-sm text-text-muted">{stat.label}</div>
                      {index < stats.length - 1 && (
                        <Separator orientation="vertical" className="absolute right-0 top-1/4 h-1/2 bg-border hidden" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Values Grid - Staggered/Offset Layout */}
          <div ref={valuesRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                variant="default"
                hover={true}
                glow={true}
                className={`opacity-0 group ${
                  index % 2 === 1 ? "sm:translate-y-8" : ""
                }`}
              >
                <CardHeader>
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105 ${
                      index === 0 ? "bg-primary/10 border border-primary/20" :
                      index === 1 ? "bg-accent/10 border border-accent/20" :
                      index === 2 ? "bg-success/10 border border-success/20" :
                      "bg-pink-500/10 border border-pink-500/20"
                    }`}
                  >
                    <value.icon className={`w-6 h-6 ${
                      index === 0 ? "text-primary" :
                      index === 1 ? "text-accent" :
                      index === 2 ? "text-success" :
                      "text-pink-500"
                    }`} />
                  </div>
                  <CardTitle className={`transition-colors ${
                    index === 0 ? "group-hover:text-primary" :
                    index === 1 ? "group-hover:text-accent" :
                    index === 2 ? "group-hover:text-success" :
                    "group-hover:text-pink-500"
                  }`}>
                    {value.title}
                  </CardTitle>
                  <CardDescription>{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
