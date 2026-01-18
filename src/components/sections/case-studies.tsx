"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { ArrowUpRight, TrendingUp, Clock, Users, Zap, Target, Rocket } from "lucide-react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { staggerPatterns } from "@/hooks/useAnime";
import { useMode, type ViewMode } from "@/contexts/mode-context";

const projects = [
  {
    title: "HealthAI Platform",
    category: "Healthcare",
    description:
      "AI-powered diagnostic assistant that improved accuracy by 40% and reduced patient wait times by 60%.",
    tags: ["Machine Learning", "Healthcare", "Diagnostics"],
    stats: [
      { icon: TrendingUp, value: "40%", label: "Accuracy Boost" },
      { icon: Clock, value: "60%", label: "Faster Diagnosis" },
    ],
    mode: "build" as ViewMode,
    featured: true
  },
  {
    title: "Workflow Automation Suite",
    category: "Enterprise",
    description:
      "Custom automation platform that streamlined operations and reduced manual processing by 85%.",
    tags: ["Automation", "Integration", "Enterprise"],
    stats: [
      { icon: Zap, value: "85%", label: "Less Manual Work" },
    ],
    mode: "build" as ViewMode,
    featured: false
  },
  {
    title: "Tech Stack Optimization",
    category: "SaaS Consulting",
    description:
      "Strategic tech audit that identified $200K in savings and improved system efficiency by 55%.",
    tags: ["Consulting", "Optimization", "ROI"],
    stats: [
      { icon: Target, value: "$200K", label: "Annual Savings" },
    ],
    mode: "consult" as ViewMode,
    featured: false
  },
  {
    title: "RetailVision",
    category: "E-commerce",
    description:
      "Computer vision system for inventory management that reduced stockouts by 75%.",
    tags: ["Computer Vision", "Retail", "Analytics"],
    stats: [
      { icon: TrendingUp, value: "75%", label: "Less Stockouts" },
    ],
    mode: "consult" as ViewMode,
    featured: false
  },
  {
    title: "AI Mastery Program",
    category: "Corporate Training",
    description:
      "Comprehensive AI training program that upskilled 200+ employees and increased team productivity by 45%.",
    tags: ["Training", "AI Skills", "Team Development"],
    stats: [
      { icon: Users, value: "200+", label: "Employees Trained" },
    ],
    mode: "educate" as ViewMode,
    featured: false
  },
  {
    title: "Automation Academy",
    category: "Online Education",
    description:
      "Hands-on automation course with 95% completion rate and 500+ students learning no-code tools.",
    tags: ["EdTech", "No-code", "Automation"],
    stats: [
      { icon: Rocket, value: "95%", label: "Completion Rate" },
    ],
    mode: "educate" as ViewMode,
    featured: false
  },
];

export function CaseStudies() {
  const { mode } = useMode();
  const filteredProjects = projects.filter(project => project.mode === mode);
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
              translateY: [15, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutCubic"
            });

            anime({
              targets: cardsRef.current?.children,
              opacity: [0, 1],
              translateY: [20, 0],
              delay: staggerPatterns.sequential(100),
              duration: 400,
              easing: "easeOutCubic"
            });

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
    <section ref={sectionRef} id="work" className="py-20 sm:py-24 relative border-t border-border/50">
      <Container className="relative z-10">
        {/* Section Header - minimal */}
        <div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="header-item text-5xl sm:text-6xl font-bold text-foreground mb-6 opacity-0">
            Case Studies
          </h2>
          <p className="header-item text-lg text-muted-foreground opacity-0">
            Real results from real projects. See how we&apos;ve helped businesses
            transform with AI.
          </p>
        </div>

        {/* Bento Grid Layout - minimal styling */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]"
        >
          {/* Featured Project - Large Card */}
          <Card
            variant="default"
            className="group relative overflow-hidden opacity-0 cursor-pointer md:col-span-2 md:row-span-2 transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="relative h-full flex flex-col p-8">
              <div className="flex items-center justify-between mb-6">
                <Badge variant="outline" className="text-sm bg-card text-muted-foreground border-border">
                  {filteredProjects[0].category}
                </Badge>
                <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center transition-colors duration-200 group-hover:border-border/80">
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>

              <CardTitle className="text-3xl lg:text-4xl text-foreground mb-4">
                {filteredProjects[0].title}
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground max-w-xl mb-8">
                {filteredProjects[0].description}
              </CardDescription>

              {/* Stats Row */}
              <div className="flex gap-8 mb-8">
                {filteredProjects[0].stats.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-2">
                {filteredProjects[0].tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-muted-foreground border-border bg-transparent"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Secondary Projects - Smaller Cards */}
          {filteredProjects.slice(1).map((project, index) => (
            <Card
              key={project.title}
              variant="default"
              className={`group relative overflow-hidden opacity-0 cursor-pointer transition-transform duration-200 hover:-translate-y-1 ${
                index === 0 ? "lg:row-span-1" : ""
              }`}
            >
              <div className="relative h-full flex flex-col p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-xs bg-card text-muted-foreground border-border">
                    {project.category}
                  </Badge>
                  <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center transition-colors duration-200 group-hover:border-border/80">
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>

                <CardTitle className="text-xl text-foreground mb-2">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {project.description}
                </CardDescription>

                {/* Stat */}
                {project.stats[0] && (() => {
                  const StatIcon = project.stats[0].icon;
                  return (
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center">
                        <StatIcon className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-foreground">{project.stats[0].value}</span>
                        <span className="text-xs text-muted-foreground ml-1">{project.stats[0].label}</span>
                      </div>
                    </div>
                  );
                })()}

                <div className="mt-auto flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-xs text-muted-foreground border-border bg-transparent"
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
