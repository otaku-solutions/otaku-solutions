"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { ArrowUpRight, TrendingUp, Clock, Users, Zap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { staggerPatterns } from "@/hooks/useAnime";

const projects = [
  {
    title: "HealthAI Platform",
    category: "Healthcare",
    description:
      "AI-powered diagnostic assistant that improved accuracy by 40% and reduced patient wait times by 60%.",
    image: "from-purple-500/20 to-blue-500/20",
    tags: ["Machine Learning", "Healthcare", "Diagnostics"],
    stats: [
      { icon: TrendingUp, value: "40%", label: "Accuracy Boost" },
      { icon: Clock, value: "60%", label: "Faster Diagnosis" },
    ],
    featured: true,
  },
  {
    title: "FinanceBot Pro",
    category: "Finance",
    description:
      "Intelligent trading assistant that processes market data in real-time and provides actionable insights.",
    image: "from-cyan-500/20 to-green-500/20",
    tags: ["NLP", "Finance", "Automation"],
    stats: [
      { icon: Zap, value: "Real-time", label: "Processing" },
    ],
    featured: false,
  },
  {
    title: "RetailVision",
    category: "E-commerce",
    description:
      "Computer vision system for inventory management that reduced stockouts by 75%.",
    image: "from-orange-500/20 to-red-500/20",
    tags: ["Computer Vision", "Retail", "Analytics"],
    stats: [
      { icon: TrendingUp, value: "75%", label: "Less Stockouts" },
    ],
    featured: false,
  },
  {
    title: "EduAssist AI",
    category: "Education",
    description:
      "Personalized learning platform that adapts to student needs and improved engagement by 50%.",
    image: "from-pink-500/20 to-purple-500/20",
    tags: ["EdTech", "Personalization", "ML"],
    stats: [
      { icon: Users, value: "50%", label: "More Engagement" },
    ],
    featured: false,
  },
];

export function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate header items with stagger
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              opacity: [0, 1],
              translateY: [25, 0],
              delay: anime.stagger(100),
              duration: 600,
              easing: "easeOutQuart",
            });

            // Animate cards with scale and grid stagger pattern
            anime({
              targets: cardsRef.current?.children,
              opacity: [0, 1],
              translateY: [35, 0],
              scale: [0.97, 1],
              delay: staggerPatterns.grid(2, 150),
              duration: 700,
              easing: "easeOutQuart",
            });

            // Animate tags inside cards with sequential delay
            setTimeout(() => {
              anime({
                targets: cardsRef.current?.querySelectorAll(".tag-item"),
                opacity: [0, 1],
                translateX: [-10, 0],
                scale: [0.9, 1],
                delay: anime.stagger(40),
                duration: 400,
                easing: "easeOutCubic",
              });
            }, 500);

            // Animate arrow icons
            setTimeout(() => {
              anime({
                targets: cardsRef.current?.querySelectorAll(".arrow-icon"),
                opacity: [0, 1],
                rotate: [-45, 0],
                duration: 500,
                delay: anime.stagger(100),
                easing: "easeOutCubic",
              });
            }, 400);

            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="py-24 relative">
      {/* Subtle background gradient */}
      <div
        className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="glow" className="header-item mb-4 opacity-0">
            Our Work
          </Badge>
          <h2 className="header-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0">
            Case Studies
          </h2>
          <p className="header-item text-lg text-text-secondary opacity-0">
            Real results from real projects. See how we've helped businesses
            transform with AI.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]"
        >
          {/* Featured Project - Large Card spanning 2 columns and 2 rows */}
          <Card
            variant="default"
            hover={true}
            className="group relative overflow-hidden opacity-0 cursor-pointer md:col-span-2 md:row-span-2"
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${projects[0].image} transition-opacity duration-500 group-hover:opacity-80`}
            />
            <div className="absolute inset-0 bg-surface/80 transition-opacity duration-300 group-hover:bg-surface/70" />

            {/* Content */}
            <div className="relative h-full flex flex-col p-8">
              <div className="flex items-center justify-between mb-6">
                <Badge variant="accent" className="text-sm">
                  {projects[0].category}
                </Badge>
                <div className="arrow-icon w-12 h-12 rounded-full bg-surface-light border border-border flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:scale-110 opacity-0">
                  <ArrowUpRight className="w-6 h-6 text-text-secondary group-hover:text-white transition-colors duration-300" />
                </div>
              </div>

              <CardTitle className="text-3xl lg:text-4xl group-hover:text-primary transition-colors mb-4">
                {projects[0].title}
              </CardTitle>
              <CardDescription className="text-lg max-w-xl mb-8">
                {projects[0].description}
              </CardDescription>

              {/* Stats Row */}
              <div className="flex gap-8 mb-8">
                {projects[0].stats.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-text-primary">{stat.value}</div>
                      <div className="text-sm text-text-muted">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-2">
                {projects[0].tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="tag-item opacity-0 text-text-muted border-border group-hover:border-border-light transition-all duration-300"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Secondary Projects - Smaller Cards */}
          {projects.slice(1).map((project, index) => (
            <Card
              key={project.title}
              variant="default"
              hover={true}
              className={`group relative overflow-hidden opacity-0 cursor-pointer ${
                index === 0 ? "lg:row-span-1" : ""
              }`}
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.image} transition-opacity duration-500 group-hover:opacity-80`}
              />
              <div className="absolute inset-0 bg-surface/80 transition-opacity duration-300 group-hover:bg-surface/70" />

              {/* Content */}
              <div className="relative h-full flex flex-col p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="accent" className="text-xs">
                    {project.category}
                  </Badge>
                  <div className="arrow-icon w-8 h-8 rounded-full bg-surface-light border border-border flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:scale-110 opacity-0">
                    <ArrowUpRight className="w-4 h-4 text-text-secondary group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                <CardTitle className="text-xl group-hover:text-primary transition-colors mb-2">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-sm line-clamp-2 mb-4">
                  {project.description}
                </CardDescription>

                {/* Stat */}
                {project.stats[0] && (() => {
                  const StatIcon = project.stats[0].icon;
                  return (
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                        <StatIcon className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-text-primary">{project.stats[0].value}</span>
                        <span className="text-xs text-text-muted ml-1">{project.stats[0].label}</span>
                      </div>
                    </div>
                  );
                })()}

                <div className="mt-auto flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="tag-item opacity-0 text-xs text-text-muted border-border group-hover:border-border-light transition-all duration-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
