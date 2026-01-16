"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import {
  Code2,
  Terminal,
  Box,
  Zap,
  CheckCircle2,
  GitCommit,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

const codeSnippet = `function buildComponent() {
  return <Button />
}`;

const techStack = [
  { name: "React", icon: Code2, color: "text-accent" },
  { name: "TypeScript", icon: Terminal, color: "text-primary" },
  { name: "Tailwind", icon: Box, color: "text-success" },
];

const commits = [
  { message: "feat: Add authentication", time: "2m ago", status: "deployed" },
  { message: "fix: Update API endpoints", time: "15m ago", status: "deployed" },
  { message: "feat: Dashboard UI", time: "1h ago", status: "deployed" },
];

export function BuildingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate code block transformation
    const codeBlock = containerRef.current.querySelector(".code-block");
    anime({
      targets: codeBlock,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
      delay: 200,
      easing: "easeOutExpo",
    });

    // Animate code lines typing effect
    const codeLines = containerRef.current.querySelectorAll(".code-line");
    anime({
      targets: codeLines,
      opacity: [0, 1],
      translateX: [-10, 0],
      delay: anime.stagger(100, { start: 400 }),
      duration: 400,
      easing: "easeOutQuad",
    });

    // Animate arrow transformation
    const arrow = containerRef.current.querySelector(".transform-arrow");
    anime({
      targets: arrow,
      opacity: [0, 1],
      scale: [0.8, 1],
      delay: 800,
      duration: 400,
      easing: "easeOutBack",
    });

    // Pulse animation for arrow
    anime({
      targets: arrow,
      scale: [1, 1.2, 1],
      duration: 1500,
      delay: 1200,
      loop: true,
      easing: "easeInOutQuad",
    });

    // Animate component result
    const component = containerRef.current.querySelector(".component-result");
    anime({
      targets: component,
      opacity: [0, 1],
      scale: [0.9, 1],
      delay: 1000,
      duration: 600,
      easing: "easeOutElastic(1, .6)",
    });

    // Animate tech stack
    const techIcons = containerRef.current.querySelectorAll(".tech-icon");
    anime({
      targets: techIcons,
      opacity: [0, 1],
      scale: [0, 1],
      rotate: [0, 360],
      delay: anime.stagger(100, { start: 1200 }),
      duration: 600,
      easing: "easeOutBack",
    });

    // Animate commits
    const commitItems = containerRef.current.querySelectorAll(".commit-item");
    anime({
      targets: commitItems,
      opacity: [0, 1],
      translateX: [-20, 0],
      delay: anime.stagger(100, { start: 1400 }),
      duration: 500,
      easing: "easeOutQuad",
    });

    // Rocket pulse
    const rocket = containerRef.current.querySelector(".rocket-icon");
    anime({
      targets: rocket,
      translateY: [0, -3, 0],
      duration: 2000,
      delay: 1800,
      loop: true,
      easing: "easeInOutQuad",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col gap-6 p-6 lg:p-8"
    >
      {/* Code to Component Transformation */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text-primary">
            Production-Ready Components
          </h3>
          <div className="flex items-center gap-2 text-xs text-success font-medium">
            <Zap className="w-3 h-3" />
            <span>Fast Build</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Code Block */}
          <div className="code-block opacity-0 flex-1 p-4 rounded-xl bg-surface border border-border font-mono overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-destructive/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <div className="w-2 h-2 rounded-full bg-success/60" />
              </div>
              <span className="text-xs text-text-muted">component.tsx</span>
            </div>
            {codeSnippet.split("\n").map((line, i) => (
              <div
                key={i}
                className="code-line opacity-0 text-xs text-accent mb-1"
              >
                {line}
              </div>
            ))}
          </div>

          {/* Transform Arrow */}
          <div className="transform-arrow opacity-0 flex flex-col items-center gap-1">
            <Zap className="w-6 h-6 text-primary" />
            <span className="text-xs text-text-muted font-medium">Build</span>
          </div>

          {/* Component Result */}
          <div className="component-result opacity-0 flex-1 p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30 flex items-center justify-center">
            <button className="px-6 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
              Button
            </button>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="flex items-center justify-between p-4 rounded-xl bg-surface border border-border">
        <span className="text-sm font-medium text-text-primary">
          Tech Stack:
        </span>
        <div className="flex items-center gap-3">
          {techStack.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className="tech-icon opacity-0 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-light border border-border"
              >
                <Icon className={cn("w-4 h-4", tech.color)} />
                <span className="text-xs font-medium text-text-primary">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Git Timeline */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text-primary">
            Recent Deployments
          </h3>
          <div className="rocket-icon flex items-center gap-1 text-xs text-primary font-medium">
            <Rocket className="w-3 h-3" />
            <span>Live</span>
          </div>
        </div>

        <div className="relative space-y-2">
          {/* Timeline line */}
          <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-primary/20" />

          {commits.map((commit, index) => (
            <div
              key={index}
              className="commit-item opacity-0 flex items-start gap-3 relative"
            >
              <div className="relative z-10 w-4 h-4 rounded-full bg-success border-2 border-success flex items-center justify-center mt-1 shrink-0">
                <GitCommit className="w-2 h-2 text-white" />
              </div>
              <div className="flex-1 p-3 rounded-lg bg-surface border border-border hover:border-success/30 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm text-text-primary font-medium mb-1">
                      {commit.message}
                    </p>
                    <p className="text-xs text-text-muted">{commit.time}</p>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{commit.status}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Speed Indicator */}
      <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
        <div className="flex items-center gap-2 flex-1">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-text-primary">
            Average build time:
          </span>
        </div>
        <span className="text-xl font-bold text-primary">&lt;4 weeks</span>
      </div>
    </div>
  );
}
