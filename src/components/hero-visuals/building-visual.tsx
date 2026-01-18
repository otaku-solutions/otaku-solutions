"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import {
  Code2,
  Terminal,
  Box,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

const techStack = [
  { name: "React", icon: Code2, color: "text-accent" },
  { name: "TypeScript", icon: Terminal, color: "text-primary" },
  { name: "Tailwind", icon: Box, color: "text-success" },
];

// Terminal commands for build animation
const terminalCommands = [
  { command: "Setting up frontend", status: "success" },
  { command: "Adding authentication", status: "success" },
  { command: "Integrating Stripe", status: "success" },
  { command: "Configuring database", status: "success" },
  { command: "npm run build", status: "success" },
  { command: "Deploying to prod", status: "success" },
  { command: "✓ Live at app.io", status: "complete" },
];

// Mobile-specific visual - terminal style build output
function MobileBuildingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Simple staggered entrance animation
    const elements = containerRef.current.querySelectorAll(".animate-item");
    anime({
      targets: elements,
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(80),
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate terminal lines with typewriter effect delay
    const terminalLines = containerRef.current.querySelectorAll(".terminal-line");
    anime({
      targets: terminalLines,
      opacity: [0, 1],
      translateX: [-10, 0],
      delay: anime.stagger(150, { start: 400 }),
      duration: 300,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-center p-5 text-center"
    >
      {/* Big stat */}
      <div className="animate-item text-4xl font-bold text-primary mb-1">&lt;4 weeks</div>
      <div className="animate-item text-sm text-text-muted mb-5">To Production</div>

      {/* Terminal window */}
      <div className="animate-item w-full max-w-[260px] rounded-lg bg-[#0d0d0d] border border-border overflow-hidden mb-5">
        {/* Terminal header */}
        <div className="flex items-center gap-1.5 px-3 py-2 bg-surface border-b border-border">
          <div className="w-2 h-2 rounded-full bg-destructive/60" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
          <div className="w-2 h-2 rounded-full bg-success/60" />
          <span className="ml-2 text-[10px] text-text-muted font-mono">terminal</span>
        </div>
        {/* Terminal content */}
        <div className="p-3 font-mono text-left space-y-1.5">
          {terminalCommands.map((cmd, i) => (
            <div key={i} className="terminal-line flex items-center gap-2 text-[11px]">
              {cmd.status === "complete" ? (
                <span className="text-success">{cmd.command}</span>
              ) : (
                <>
                  <span className="text-text-muted">$</span>
                  <span className="text-accent">{cmd.command}</span>
                  <CheckCircle2 className="w-3 h-3 text-success ml-auto shrink-0" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tech stack badges */}
      <div className="animate-item flex gap-2">
        {techStack.map((tech) => {
          const Icon = tech.icon;
          return (
            <span
              key={tech.name}
              className="px-3 py-1.5 rounded-full bg-surface border border-border flex items-center gap-1.5"
            >
              <Icon className={cn("w-4 h-4", tech.color)} />
            </span>
          );
        })}
      </div>
    </div>
  );
}

// Desktop terminal commands - more detailed
const desktopTerminalCommands = [
  { command: "npx create-next-app@latest", output: "Creating new Next.js app...", status: "success" },
  { command: "npm install @prisma/client", output: "Installing database ORM...", status: "success" },
  { command: "npm install stripe", output: "Adding payment processing...", status: "success" },
  { command: "npx prisma generate", output: "Generating Prisma client...", status: "success" },
  { command: "npm install next-auth", output: "Setting up authentication...", status: "success" },
  { command: "npm run build", output: "Creating optimized build...", status: "success" },
  { command: "vercel deploy --prod", output: "Deploying to production...", status: "success" },
  { command: "", output: "✓ Deployed to https://app.vercel.app", status: "complete" },
];

// Desktop visual - terminal style build process
function DesktopBuildingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate header
    const header = containerRef.current.querySelector(".build-header");
    anime({
      targets: header,
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate terminal window
    const terminal = containerRef.current.querySelector(".terminal-window");
    anime({
      targets: terminal,
      opacity: [0, 1],
      translateY: [15, 0],
      duration: 400,
      delay: 100,
      easing: "easeOutCubic",
    });

    // Animate terminal lines with typewriter effect
    const terminalLines = containerRef.current.querySelectorAll(".terminal-line");
    anime({
      targets: terminalLines,
      opacity: [0, 1],
      translateX: [-10, 0],
      delay: anime.stagger(100, { start: 300 }),
      duration: 300,
      easing: "easeOutCubic",
    });

    // Animate tech stack
    const techStackEl = containerRef.current.querySelector(".tech-stack");
    anime({
      targets: techStackEl,
      opacity: [0, 1],
      translateY: [10, 0],
      delay: 1200,
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate speed indicator
    const speedIndicator = containerRef.current.querySelector(".speed-indicator");
    anime({
      targets: speedIndicator,
      opacity: [0, 1],
      translateY: [10, 0],
      scale: [0.95, 1],
      delay: 1400,
      duration: 450,
      easing: "easeOutBack",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col justify-between p-4 sm:p-5 lg:p-6"
    >
      {/* Header */}
      <div className="build-header flex items-center justify-between opacity-0">
        <h3 className="text-sm font-semibold text-text-primary">
          Production Build Pipeline
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-success font-medium">
          <Zap className="w-3.5 h-3.5" />
          <span>Fast Delivery</span>
        </div>
      </div>

      {/* Terminal Window */}
      <div className="terminal-window flex-1 my-4 rounded-xl bg-[#0a0a0a] border border-border overflow-hidden opacity-0">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-surface border-b border-border">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-success/60" />
          </div>
          <span className="ml-2 text-xs text-text-muted font-mono">~/project</span>
          <div className="ml-auto flex items-center gap-1.5 text-xs text-success">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>building</span>
          </div>
        </div>
        {/* Terminal content */}
        <div className="p-4 font-mono text-left space-y-2 overflow-y-auto max-h-[320px]">
          {desktopTerminalCommands.map((cmd, i) => (
            <div key={i} className="terminal-line space-y-0.5 opacity-0">
              {cmd.status === "complete" ? (
                <div className="text-success text-sm font-medium">{cmd.output}</div>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-primary">❯</span>
                    <span className="text-accent">{cmd.command}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-success ml-auto shrink-0" />
                  </div>
                  <div className="text-text-muted text-xs pl-5">{cmd.output}</div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="tech-stack flex items-center justify-between p-3 rounded-xl bg-surface border border-border opacity-0">
        <span className="text-sm font-medium text-text-primary">
          Tech Stack:
        </span>
        <div className="flex items-center gap-2">
          {techStack.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-light border border-border"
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

      {/* Speed Indicator */}
      <div className="speed-indicator flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 mt-3 opacity-0">
        <div className="flex items-center gap-2 flex-1">
          <Zap className="w-4 h-4 text-primary shrink-0" />
          <span className="text-sm font-medium text-text-primary">
            Average delivery time:
          </span>
        </div>
        <span className="text-xl font-bold text-primary">&lt;4 weeks</span>
      </div>
    </div>
  );
}

export function BuildingVisual() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <MobileBuildingVisual />;
  }

  return <DesktopBuildingVisual />;
}
