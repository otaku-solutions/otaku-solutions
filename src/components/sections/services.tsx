"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import { ArrowRight, Terminal } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/ui/container";
import { staggerPatterns } from "@/hooks/useAnime";
import { TrainingTerminal, BuilderCanvas, StrategyNetwork } from "./services-interactive";

const services = [
  {
    title: "ACADEMY",
    description: "Expert-led training for individuals and teams. From free starter courses to intensive operator bootcamps.",
    features: ["Individual_Training", "Operator_Bootcamps", "Free_Starter_Course", "Team_Upskilling"],
    badge: "EDUCATE",
    badgeVariant: "default" as const,
    color: "primary",
    diagram: TrainingTerminal },
  {
    title: "SOLUTIONS",
    description: "We build custom AI-driven systems. Agents, automations, and tools designed to optimize your operations.",
    features: ["AI_&_Voice_Agents", "Custom_Automations", "Internal_Tools_&_Portals", "Dashboards_&_Alerts"],
    badge: "BUILD",
    badgeVariant: "success" as const,
    color: "success",
    diagram: BuilderCanvas },
  {
    title: "STRATEGY",
    description: "Operational analysis and AI-First consulting. We identify the vectors where automation drives the most impact.",
    features: ["Operational_Audits", "AI-First_Consulting", "Workflow_Orchestration", "System_Architecture"],
    badge: "STRATEGIZE",
    badgeVariant: "accent" as const,
    color: "accent",
    diagram: StrategyNetwork },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              opacity: [0, 1],
              translateY: [20, 0],
              delay: anime.stagger(100),
              duration: 600,
              easing: "easeOutCubic" });

            anime({
              targets: cardsRef.current?.children,
              opacity: [0, 1],
              translateY: [30, 0],
              scale: [0.98, 1],
              delay: staggerPatterns.fromCenter(120),
              duration: 600,
              easing: "easeOutCubic" });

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
    <section ref={sectionRef} id="services" className="py-24 relative overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid-tech opacity-[0.03] pointer-events-none" />

      <Container className="relative z-10">
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="header-item mb-4 opacity-0 font-mono text-xs tracking-widest border-primary/50 text-primary">
            Core Pillars
          </Badge>
          <h2 className="header-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0 tracking-tight uppercase">
            EDUCATE / STRATEGIZE / BUILD
          </h2>
          <p className="header-item text-lg text-text-secondary opacity-0 font-light max-w-xl mx-auto">
            A comprehensive ecosystem designed to turn AI potential into operational excellence.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6"
        >
          {/* Featured Service - Solutions (spans 4 columns, 2 rows) */}
          <Card
            className="opacity-0 group cursor-pointer md:col-span-2 lg:col-span-4 lg:row-span-2 flex flex-col tech-border bg-surface/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 border-l-4 border-l-success"
          >
            <CardHeader className="pb-4 flex-1">
              <div className="flex items-start justify-between mb-4">
                <Badge variant="secondary" className="font-mono text-[10px] rounded-sm bg-success/10 text-success border-success/20">{services[1].badge}</Badge>
                <Terminal className="w-5 h-5 text-success opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <CardTitle className="text-3xl lg:text-4xl group-hover:text-success transition-colors mb-4 font-mono tracking-tighter">
                {services[1].title}
              </CardTitle>
              <CardDescription className="text-lg max-w-xl font-light">
                {services[1].description}
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-0">
              {/* Workflow diagram illustration */}
              <div className="h-32 mb-6 rounded-sm bg-surface-light/30 border border-dashed border-border overflow-hidden relative">
                <BuilderCanvas />
              </div>

              <Separator className="mb-6 bg-border/50" />
              <div className="grid grid-cols-2 gap-4">
                {services[1].features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-text-secondary font-mono"
                  >
                    <div className="w-1.5 h-1.5 bg-success rounded-none" />
                    {feature}
                  </div>
                ))}
              </div>
            </CardContent>

            <CardFooter className="pt-4">
              <Link href="/#contact" className="w-full sm:w-auto">
                <Button className="group/btn w-full sm:w-auto font-mono text-xs rounded-none bg-success/10 text-success border border-success/20 hover:bg-success hover:text-white transition-all">
                  Book a strategy call
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Academy - Right side top */}
          <Card
            className="opacity-0 group cursor-pointer lg:col-span-2 flex flex-col tech-border bg-surface/50 backdrop-blur-sm border-l-4 border-l-primary"
          >
            <CardHeader className="pb-2 flex-1">
              <div className="flex items-start justify-between mb-3">
                 <Badge variant="secondary" className="font-mono text-[10px] rounded-sm bg-primary/10 text-primary border-primary/20">{services[0].badge}</Badge>
              </div>
              <CardTitle className="text-xl group-hover:text-primary transition-colors font-mono tracking-tight">
                {services[0].title}
              </CardTitle>
              <CardDescription className="text-sm line-clamp-2">
                {services[0].description}
              </CardDescription>
            </CardHeader>

            <CardContent className="py-2">
              <div className="h-24 rounded-sm bg-surface-light/30 border border-dashed border-border overflow-hidden">
                <TrainingTerminal />
              </div>
            </CardContent>

            <CardFooter className="pt-2">
              <Link href="/individual/starter" className="w-full">
                <Button variant="ghost" size="sm" className="w-full group/btn justify-between font-mono text-xs text-text-muted hover:text-primary">
                  Join free course
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Strategy - Right side bottom */}
          <Card
            className="opacity-0 group cursor-pointer lg:col-span-2 flex flex-col tech-border bg-surface/50 backdrop-blur-sm border-l-4 border-l-accent"
          >
            <CardHeader className="pb-2 flex-1">
              <div className="flex items-start justify-between mb-3">
                 <Badge variant="secondary" className="font-mono text-[10px] rounded-sm bg-accent/10 text-accent border-accent/20">{services[2].badge}</Badge>
              </div>
              <CardTitle className="text-xl group-hover:text-accent transition-colors font-mono tracking-tight">
                {services[2].title}
              </CardTitle>
              <CardDescription className="text-sm line-clamp-2">
                {services[2].description}
              </CardDescription>
            </CardHeader>

            <CardContent className="py-2">
              <div className="h-24 rounded-sm bg-surface-light/30 border border-dashed border-border overflow-hidden">
                <StrategyNetwork />
              </div>
            </CardContent>

            <CardFooter className="pt-2">
              <Link href="/#contact" className="w-full">
                <Button variant="ghost" size="sm" className="w-full group/btn justify-between font-mono text-xs text-text-muted hover:text-accent">
                   Book a call
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </Container>
    </section>
  );
}