"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { BarChart3, GitBranch, MessageSquare, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const demos = [
  {
    id: "dashboard",
    title: "Analytics Dashboard",
    description:
      "Real-time metrics, interactive charts, and activity feeds. See how we build data-driven dashboards for monitoring automation performance.",
    icon: BarChart3,
    href: "/demos/dashboard",
    color: "primary",
    features: ["Live KPI tracking", "Recharts integration", "Activity timeline"],
  },
  {
    id: "workflow",
    title: "Workflow Builder",
    description:
      "Visual automation builder inspired by n8n and Make. Drag nodes, connect workflows, and simulate execution.",
    icon: GitBranch,
    href: "/demos/workflow",
    color: "accent",
    features: ["React Flow canvas", "Drag & drop nodes", "Execution simulation"],
  },
  {
    id: "chat",
    title: "AI Chat Interface",
    description:
      "Interactive chat demo showcasing our AI integration capabilities. Ask about automation, voice agents, or training.",
    icon: MessageSquare,
    href: "/demos/chat",
    color: "success",
    features: ["Claude/ChatGPT UI", "Suggested prompts", "Typing indicators"],
  },
];

export default function DemosPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    anime({
      targets: containerRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(100),
      duration: 800,
      easing: "easeOutExpo",
    });
  }, []);

  return (
    <section className="py-24">
      <Container ref={containerRef}>
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-text-secondary">Interactive Demos</span>
          </div>

          <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Experience Our <span className="text-gradient">Solutions</span>
          </h1>

          <p className="animate-item opacity-0 text-lg text-text-secondary max-w-2xl mx-auto">
            Explore interactive demos of our automation dashboards, workflow builders,
            and AI chat interfaces. See the technology in action before you commit.
          </p>
        </div>

        {/* Demo Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {demos.map((demo) => {
            const Icon = demo.icon;
            return (
              <Link
                key={demo.id}
                href={demo.href}
                className="animate-item opacity-0 group"
              >
                <div
                  className={cn(
                    "h-full p-6 rounded-2xl bg-surface border border-border transition-all duration-300",
                    "hover:border-border-light hover:shadow-xl",
                    demo.color === "primary" && "hover:shadow-primary/10",
                    demo.color === "accent" && "hover:shadow-accent/10",
                    demo.color === "success" && "hover:shadow-success/10"
                  )}
                >
                  {/* Icon */}
                  <div
                    className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110",
                      demo.color === "primary" && "bg-primary/10",
                      demo.color === "accent" && "bg-accent/10",
                      demo.color === "success" && "bg-success/10"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-7 h-7",
                        demo.color === "primary" && "text-primary",
                        demo.color === "accent" && "text-accent",
                        demo.color === "success" && "text-success"
                      )}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {demo.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-secondary mb-4">
                    {demo.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {demo.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-[10px] font-medium rounded-full bg-surface-light text-text-muted"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:text-primary-light transition-colors">
                    <span>Try Demo</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="animate-item opacity-0 mt-16 text-center">
          <div className="p-8 rounded-2xl bg-surface border border-border">
            <h2 className="text-2xl font-bold text-text-primary mb-3">
              Ready to build something custom?
            </h2>
            <p className="text-text-secondary mb-6 max-w-lg mx-auto">
              These demos showcase our capabilities. Let&apos;s discuss how we can
              build tailored solutions for your business.
            </p>
            <Link href="/#contact">
              <Button size="lg">Get Started</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
