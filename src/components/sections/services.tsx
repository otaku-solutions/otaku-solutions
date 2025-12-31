"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { ArrowRight, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/ui/container";
import { staggerPatterns } from "@/hooks/useAnime";

// Mastra-style workflow diagram components
function TrainingDiagram() {
  return (
    <svg viewBox="0 0 200 100" className="w-full h-full">
      {/* Learning path - sequential steps */}
      <g className="text-primary">
        {/* Step boxes */}
        <rect x="10" y="35" width="35" height="30" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="55" y="35" width="35" height="30" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="100" y="35" width="35" height="30" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="145" y="35" width="45" height="30" rx="4" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeOpacity="0.5" />

        {/* Connection lines */}
        <line x1="45" y1="50" x2="55" y2="50" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 2" className="animate-dash-slow" />
        <line x1="90" y1="50" x2="100" y2="50" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 2" className="animate-dash-slow" />
        <line x1="135" y1="50" x2="145" y2="50" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 2" className="animate-dash-slow" />

        {/* Labels */}
        <text x="27" y="53" fontSize="8" fill="currentColor" fillOpacity="0.6" textAnchor="middle">101</text>
        <text x="72" y="53" fontSize="8" fill="currentColor" fillOpacity="0.6" textAnchor="middle">201</text>
        <text x="117" y="53" fontSize="8" fill="currentColor" fillOpacity="0.6" textAnchor="middle">301</text>
        <text x="167" y="53" fontSize="8" fill="currentColor" fillOpacity="0.8" textAnchor="middle">Cert</text>

        {/* Progress indicator */}
        <circle cx="167" cy="75" r="3" fill="currentColor" fillOpacity="0.8" />
      </g>
    </svg>
  );
}

function ConsultingDiagram() {
  return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      {/* Strategy branching diagram */}
      <g className="text-accent">
        {/* Central node */}
        <circle cx="60" cy="40" r="12" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeOpacity="0.4" />
        <circle cx="60" cy="40" r="4" fill="currentColor" fillOpacity="0.6" />

        {/* Branch lines */}
        <line x1="48" y1="40" x2="20" y2="20" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />
        <line x1="48" y1="40" x2="20" y2="60" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />
        <line x1="72" y1="40" x2="100" y2="20" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />
        <line x1="72" y1="40" x2="100" y2="60" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />

        {/* End nodes */}
        <rect x="8" y="12" width="16" height="16" rx="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="8" y="52" width="16" height="16" rx="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="92" y="12" width="16" height="16" rx="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="92" y="52" width="16" height="16" rx="3" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeOpacity="0.5" />
      </g>
    </svg>
  );
}

function ProductsDiagram() {
  return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      {/* Parallel processing diagram */}
      <g className="text-success">
        {/* Input node */}
        <rect x="8" y="30" width="20" height="20" rx="4" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeOpacity="0.4" />

        {/* Parallel paths */}
        <line x1="28" y1="40" x2="40" y2="40" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="40" y1="40" x2="50" y2="20" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />
        <line x1="40" y1="40" x2="50" y2="40" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />
        <line x1="40" y1="40" x2="50" y2="60" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />

        {/* Process boxes */}
        <rect x="50" y="10" width="24" height="20" rx="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="50" y="30" width="24" height="20" rx="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />
        <rect x="50" y="50" width="24" height="20" rx="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.3" />

        {/* Converge lines */}
        <line x1="74" y1="20" x2="84" y2="40" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />
        <line x1="74" y1="40" x2="84" y2="40" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />
        <line x1="74" y1="60" x2="84" y2="40" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 2" />

        {/* Output node */}
        <rect x="88" y="28" width="24" height="24" rx="4" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeOpacity="0.5" />
        <circle cx="100" cy="40" r="4" fill="currentColor" fillOpacity="0.6" />
      </g>
    </svg>
  );
}

const services = [
  {
    title: "AI Training",
    description:
      "Empower your teams with comprehensive AI education programs. From fundamentals to advanced techniques.",
    features: [
      "Custom curriculum design",
      "Hands-on workshops",
      "Certification programs",
      "Ongoing support",
    ],
    badge: "Popular",
    badgeVariant: "default" as const,
    color: "primary",
    diagram: TrainingDiagram,
  },
  {
    title: "AI Consulting",
    description:
      "Strategic guidance to integrate AI into your business operations. We identify opportunities and develop roadmaps.",
    badge: "Strategic",
    badgeVariant: "accent" as const,
    color: "accent",
    diagram: ConsultingDiagram,
  },
  {
    title: "AI Products",
    description:
      "Cutting-edge AI solutions built for your specific needs. From intelligent automation to predictive analytics.",
    badge: "Enterprise",
    badgeVariant: "success" as const,
    color: "success",
    diagram: ProductsDiagram,
  },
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
              easing: "easeOutCubic",
            });

            anime({
              targets: cardsRef.current?.children,
              opacity: [0, 1],
              translateY: [30, 0],
              scale: [0.98, 1],
              delay: staggerPatterns.fromCenter(120),
              duration: 600,
              easing: "easeOutCubic",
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
    <section ref={sectionRef} id="services" className="py-24 relative">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px] pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="glow" className="header-item mb-4 opacity-0">
            Our Services
          </Badge>
          <h2 className="header-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0">
            Comprehensive AI Solutions
          </h2>
          <p className="header-item text-lg text-text-secondary opacity-0">
            From training to deployment, we provide end-to-end AI services that
            transform how businesses operate and compete.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          {/* Featured Service - AI Training (spans 4 columns, 2 rows) */}
          <Card
            variant="default"
            hover={true}
            glow={true}
            className="opacity-0 group cursor-pointer lg:col-span-4 lg:row-span-2 flex flex-col"
          >
            <CardHeader className="pb-4 flex-1">
              <div className="flex items-start justify-between mb-4">
                <Badge variant="default">{services[0].badge}</Badge>
              </div>
              <CardTitle className="text-3xl lg:text-4xl group-hover:text-primary transition-colors mb-4">
                {services[0].title}
              </CardTitle>
              <CardDescription className="text-lg max-w-xl">
                {services[0].description}
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-0">
              {/* Workflow diagram illustration */}
              <div className="h-24 mb-6 rounded-xl bg-surface-light/50 border border-border/50 p-4 overflow-hidden">
                <TrainingDiagram />
              </div>

              <Separator className="mb-6 bg-border" />
              <div className="grid grid-cols-2 gap-4">
                {(services[0]?.features ?? []).map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-text-secondary"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>
            </CardContent>

            <CardFooter className="pt-4">
              <Button className="group/btn">
                Start Learning
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Button>
            </CardFooter>
          </Card>

          {/* AI Consulting - Right side top */}
          <Card
            variant="default"
            hover={true}
            glow={true}
            className="opacity-0 group cursor-pointer lg:col-span-2 flex flex-col"
          >
            <CardHeader className="pb-2 flex-1">
              <div className="flex items-start justify-between mb-3">
                <Badge variant="accent">{services[1].badge}</Badge>
              </div>
              <CardTitle className="text-xl group-hover:text-accent transition-colors">
                {services[1].title}
              </CardTitle>
              <CardDescription className="text-sm line-clamp-2">
                {services[1].description}
              </CardDescription>
            </CardHeader>

            <CardContent className="py-2">
              {/* Workflow diagram */}
              <div className="h-20 rounded-lg bg-surface-light/50 border border-border/50 p-2">
                <ConsultingDiagram />
              </div>
            </CardContent>

            <CardFooter className="pt-2">
              <Button variant="ghost" size="sm" className="w-full group/btn justify-between">
                Learn More
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Button>
            </CardFooter>
          </Card>

          {/* AI Products - Right side bottom */}
          <Card
            variant="default"
            hover={true}
            glow={true}
            className="opacity-0 group cursor-pointer lg:col-span-2 flex flex-col"
          >
            <CardHeader className="pb-2 flex-1">
              <div className="flex items-start justify-between mb-3">
                <Badge variant="success">{services[2].badge}</Badge>
              </div>
              <CardTitle className="text-xl group-hover:text-success transition-colors">
                {services[2].title}
              </CardTitle>
              <CardDescription className="text-sm line-clamp-2">
                {services[2].description}
              </CardDescription>
            </CardHeader>

            <CardContent className="py-2">
              {/* Workflow diagram */}
              <div className="h-20 rounded-lg bg-surface-light/50 border border-border/50 p-2">
                <ProductsDiagram />
              </div>
            </CardContent>

            <CardFooter className="pt-2">
              <Button variant="ghost" size="sm" className="w-full group/btn justify-between">
                Learn More
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </Container>

      <style jsx>{`
        @keyframes dash-slow {
          to {
            stroke-dashoffset: -10;
          }
        }
        :global(.animate-dash-slow) {
          animation: dash-slow 2s linear infinite;
        }
      `}</style>
    </section>
  );
}
