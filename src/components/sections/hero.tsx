"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import { ArrowRight, Sparkles, Users, Zap, BookOpen, Play, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { createTimeline, animateCounter } from "@/hooks/useAnime";

const stats = [
  { value: 5000, display: "5,000+", label: "Professionals Trained", icon: Users },
  { value: 98, display: "98%", label: "Success Rate", icon: Zap, suffix: "%" },
  { value: 50, display: "50+", label: "Course Modules", icon: BookOpen, suffix: "+" },
];

const features = [
  "No-code automation tools",
  "AI assistant mastery",
  "Real-world projects",
];

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Main entrance timeline with refined animations
    const tl = createTimeline({ easing: "easeOutQuart" });

    // Badge - scale and blur entrance
    tl.add({
      targets: badgeRef.current,
      opacity: [0, 1],
      scale: [0.9, 1],
      filter: ["blur(8px)", "blur(0px)"],
      duration: 700,
    })
      // Title words - smooth staggered reveal with slide up and blur
      .add(
        {
          targets: titleRef.current?.querySelectorAll(".word"),
          opacity: [0, 1],
          translateY: [40, 0],
          filter: ["blur(10px)", "blur(0px)"],
          delay: anime.stagger(100),
          duration: 800,
          easing: "easeOutCubic",
        },
        "-=400"
      )
      // Subtitle - blur clear effect
      .add(
        {
          targets: subtitleRef.current,
          opacity: [0, 1],
          translateY: [20, 0],
          filter: ["blur(6px)", "blur(0px)"],
          duration: 700,
        },
        "-=500"
      )
      // Feature list items
      .add(
        {
          targets: buttonsRef.current?.querySelectorAll("li"),
          opacity: [0, 1],
          translateX: [-20, 0],
          delay: anime.stagger(80),
          duration: 500,
        },
        "-=400"
      )
      // Buttons - slide up with stagger
      .add(
        {
          targets: buttonsRef.current?.querySelectorAll("a"),
          opacity: [0, 1],
          translateY: [20, 0],
          scale: [0.95, 1],
          delay: anime.stagger(100),
          duration: 600,
        },
        "-=300"
      )
      // Stats - scale and fade entrance
      .add(
        {
          targets: statsRef.current?.querySelectorAll(".stat-item"),
          opacity: [0, 1],
          scale: [0.9, 1],
          translateY: [15, 0],
          delay: anime.stagger(120),
          duration: 600,
        },
        "-=300"
      )
      // Scroll indicator - fade in last
      .add(
        {
          targets: scrollRef.current,
          opacity: [0, 0.6],
          translateY: [15, 0],
          duration: 500,
        },
        "-=200"
      );

    // Animate stat counters after entrance
    setTimeout(() => {
      stats.forEach((stat, index) => {
        const element = statsRef.current?.querySelectorAll(".stat-value")[index];
        if (element) {
          animateCounter(
            element as HTMLElement,
            stat.value,
            1500,
            "",
            stat.suffix || "+"
          );
        }
      });
    }, 1000);

    // Floating orbs - gentle breathing animation
    anime({
      targets: orbsRef.current?.querySelectorAll(".orb"),
      translateY: [-15, 15],
      translateX: [-8, 8],
      scale: [1, 1.05],
      opacity: [0.25, 0.4],
      duration: 5000,
      direction: "alternate",
      loop: true,
      easing: "easeInOutSine",
      delay: anime.stagger(800),
    });
  }, []);

  // Subtle mouse parallax for orbs
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!orbsRef.current) return;

      const orbs = orbsRef.current.querySelectorAll(".orb");
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      orbs.forEach((orb, i) => {
        const element = orb as HTMLElement;
        const intensity = 0.015 + i * 0.008;
        const x = (e.clientX - centerX) * intensity;
        const y = (e.clientY - centerY) * intensity;

        anime({
          targets: element,
          translateX: `+=${x * 0.1}`,
          translateY: `+=${y * 0.1}`,
          duration: 1200,
          easing: "easeOutQuad",
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `
          linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }} />

      <div ref={orbsRef} className="absolute inset-0 pointer-events-none">
        <div className="orb absolute top-[15%] left-[20%] w-[500px] h-[500px] rounded-full blur-[150px]"
          style={{ background: "radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%)" }}
        />
        <div className="orb absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, transparent 70%)" }}
        />
        <div className="orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[180px]"
          style={{ background: "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)" }}
        />
      </div>

      <Container className="relative z-10">
        {/* Main Grid Layout - Asymmetric Bento Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content - Main CTA (spans 7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Badge */}
            <div ref={badgeRef} className="opacity-0">
              <Badge variant="glow" className="px-4 py-2 text-sm backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-accent" />
                Master Automation & AI
              </Badge>
            </div>

            {/* Title */}
            <h1
              ref={titleRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1]"
            >
              <span className="word inline-block opacity-0 will-animate-filter">Learn</span>{" "}
              <span className="word inline-block opacity-0 text-gradient-animated will-animate-filter">
                Automation & AI
              </span>
              <br />
              <span className="word inline-block opacity-0 will-animate-filter">Work Smarter,</span>{" "}
              <span className="word inline-block opacity-0 will-animate-filter">Not Harder</span>
            </h1>

            {/* Subtitle */}
            <p
              ref={subtitleRef}
              className="text-lg lg:text-xl text-text-secondary max-w-xl opacity-0 will-animate-filter"
            >
              Master no-code tools, AI assistants, and automation workflows.
              Join thousands of professionals who have transformed their productivity.
            </p>

            {/* Feature List */}
            <div ref={buttonsRef} className="space-y-6">
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="opacity-0 flex items-center gap-3 text-text-secondary">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/individual/starter" className="opacity-0">
                  <Button size="lg" className="group w-full sm:w-auto">
                    Start Free Course
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </Link>
                <Link href="/individual" className="opacity-0">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                    <Play className="w-4 h-4" />
                    Watch Demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Content - Stats Cards (spans 5 columns) */}
          <div className="lg:col-span-5">
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {/* Featured Stat Card - Large */}
              <Card
                variant="glass"
                hover={true}
                className="stat-item col-span-2 p-6 opacity-0 border-primary/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="accent">Growing</Badge>
                </div>
                <div className="stat-value text-4xl font-bold text-text-primary counter-animate mb-1">
                  0
                </div>
                <div className="text-text-muted">Professionals Trained</div>
              </Card>

              {/* Smaller Stat Cards */}
              <Card
                variant="glass"
                hover={true}
                className="stat-item p-5 opacity-0 border-accent/20"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <div className="stat-value text-2xl font-bold text-text-primary counter-animate">
                  0
                </div>
                <div className="text-sm text-text-muted">Success Rate</div>
              </Card>

              <Card
                variant="glass"
                hover={true}
                className="stat-item p-5 opacity-0 border-success/20"
              >
                <div className="w-10 h-10 rounded-lg bg-success/10 border border-success/20 flex items-center justify-center mb-3">
                  <BookOpen className="w-5 h-5 text-success" />
                </div>
                <div className="stat-value text-2xl font-bold text-text-primary counter-animate">
                  0
                </div>
                <div className="text-sm text-text-muted">Course Modules</div>
              </Card>

              {/* Trust Indicators */}
              <Card
                variant="default"
                className="stat-item col-span-2 p-4 opacity-0 flex items-center justify-between"
              >
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-surface flex items-center justify-center text-xs font-medium text-text-muted"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-text-primary">Join 5,000+ learners</div>
                  <div className="text-xs text-text-muted">Started this month</div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0"
      >
        <div className="w-6 h-10 rounded-full border-2 border-border/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-text-muted/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
