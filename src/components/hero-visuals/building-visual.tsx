"use client";

import { useEffect, useRef, useState, useCallback } from "react";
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
  { name: "Next.js", icon: Code2, color: "text-text-primary" },
  { name: "TypeScript", icon: Terminal, color: "text-primary" },
  { name: "Mastra", icon: Box, color: "text-accent" },
  { name: "AI SDK", icon: Zap, color: "text-success" },
];

// Project examples that loop through
const projectExamples = [
  {
    name: "internal-company-tool",
    commands: [
      { text: "Scaffolding Next.js project...", isCommand: false },
      { text: "Setting up admin dashboard...", isCommand: false },
      { text: "Adding user management...", isCommand: false },
      { text: "Configuring role permissions...", isCommand: false },
      { text: "Connecting to PostgreSQL...", isCommand: false },
      { text: "Integrating with Slack...", isCommand: false },
      { text: "Adding email notifications...", isCommand: false },
      { text: "npm run build", isCommand: true },
      { text: "vercel deploy --prod", isCommand: true },
      { text: "✓ Live at internal.company.io", isComplete: true },
    ]
  },
  {
    name: "content-creation-app",
    commands: [
      { text: "Scaffolding Next.js project...", isCommand: false },
      { text: "Setting up media library...", isCommand: false },
      { text: "Adding AI content generation...", isCommand: false },
      { text: "Configuring post scheduling...", isCommand: false },
      { text: "Integrating Twitter API...", isCommand: false },
      { text: "Integrating LinkedIn API...", isCommand: false },
      { text: "Adding analytics dashboard...", isCommand: false },
      { text: "npm run build", isCommand: true },
      { text: "vercel deploy --prod", isCommand: true },
      { text: "✓ Live at content.app", isComplete: true },
    ]
  },
  {
    name: "saas-application",
    commands: [
      { text: "Scaffolding Next.js project...", isCommand: false },
      { text: "Setting up multi-tenancy...", isCommand: false },
      { text: "Adding Stripe subscriptions...", isCommand: false },
      { text: "Configuring OAuth providers...", isCommand: false },
      { text: "Setting up usage analytics...", isCommand: false },
      { text: "Adding team management...", isCommand: false },
      { text: "Configuring webhooks...", isCommand: false },
      { text: "npm run build", isCommand: true },
      { text: "vercel deploy --prod", isCommand: true },
      { text: "✓ Live at app.saas.io", isComplete: true },
    ]
  }
];

// Mobile-specific visual - terminal style build output with looping examples
function MobileBuildingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [showCommand, setShowCommand] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const currentProject = projectExamples[currentProjectIndex];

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
      complete: () => setIsInitialized(true),
    });
  }, []);

  // Looping terminal animation
  useEffect(() => {
    if (!isInitialized) return;

    setVisibleLines(0);
    setShowCommand(false);

    const commandTimeout = setTimeout(() => {
      setShowCommand(true);
    }, 300);

    return () => clearTimeout(commandTimeout);
  }, [currentProjectIndex, isInitialized]);

  // Progress through command outputs
  useEffect(() => {
    if (!isInitialized || !showCommand) return;

    const totalLines = currentProject.commands.length;

    if (visibleLines < totalLines) {
      const timeout = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
      }, 500); // 500ms between each line on mobile

      return () => clearTimeout(timeout);
    } else {
      const nextProjectTimeout = setTimeout(() => {
        setCurrentProjectIndex(prev => (prev + 1) % projectExamples.length);
      }, 2000); // Wait 2s before next project on mobile

      return () => clearTimeout(nextProjectTimeout);
    }
  }, [visibleLines, showCommand, isInitialized, currentProject.commands.length]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-center p-5 text-center"
    >
      {/* Big stat */}
      <div className="animate-item text-4xl font-bold text-primary mb-1">&lt;4 weeks</div>
      <div className="animate-item text-sm text-text-muted mb-5">To Production</div>

      {/* Terminal window */}
      <div className="animate-item w-full max-w-[280px] rounded-lg bg-[#0d0d0d] border border-border overflow-hidden mb-5">
        {/* Terminal header */}
        <div className="flex items-center gap-1.5 px-3 py-2 bg-surface border-b border-border">
          <div className="w-2 h-2 rounded-full bg-destructive/60" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
          <div className="w-2 h-2 rounded-full bg-success/60" />
          <span className="ml-2 text-[10px] text-text-muted font-mono">terminal</span>
          <div className="ml-auto flex items-center gap-1 text-[10px] text-success">
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          </div>
        </div>
        {/* Terminal content */}
        <div className="p-3 font-mono text-left space-y-1.5 min-h-[140px]">
          {/* Main npx create command */}
          {showCommand && (
            <div className="terminal-line flex items-center gap-2 text-[11px] animate-fade-in">
              <span className="text-text-muted">$</span>
              <span className="text-accent">npx create {currentProject.name}</span>
            </div>
          )}

          {/* Output lines */}
          {currentProject.commands.slice(0, visibleLines).map((cmd, i) => (
            <div key={`${currentProjectIndex}-${i}`} className="terminal-line flex items-center gap-2 text-[11px] animate-fade-in">
              {cmd.isComplete ? (
                <span className="text-success">{cmd.text}</span>
              ) : cmd.isCommand ? (
                <>
                  <span className="text-text-muted">$</span>
                  <span className="text-accent">{cmd.text}</span>
                  <CheckCircle2 className="w-3 h-3 text-success ml-auto shrink-0" />
                </>
              ) : (
                <>
                  <span className="text-text-muted pl-3">{cmd.text}</span>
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

// Desktop visual - terminal style build process with looping examples
function DesktopBuildingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [showCommand, setShowCommand] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const currentProject = projectExamples[currentProjectIndex];

  // Initialize the terminal animation after mount
  useEffect(() => {
    // Small delay to let the component mount, then start terminal animation
    const timer = setTimeout(() => setIsInitialized(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Looping terminal animation
  useEffect(() => {
    if (!isInitialized) return;

    // Reset state for new project
    setVisibleLines(0);
    setShowCommand(false);

    // Show the npx create command first
    const commandTimeout = setTimeout(() => {
      setShowCommand(true);
    }, 300);

    return () => clearTimeout(commandTimeout);
  }, [currentProjectIndex, isInitialized]);

  // Progress through command outputs
  useEffect(() => {
    if (!isInitialized || !showCommand) return;

    const totalLines = currentProject.commands.length;

    if (visibleLines < totalLines) {
      const timeout = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
      }, 600); // 600ms between each line

      return () => clearTimeout(timeout);
    } else {
      // All lines shown, wait then move to next project
      const nextProjectTimeout = setTimeout(() => {
        setCurrentProjectIndex(prev => (prev + 1) % projectExamples.length);
      }, 2500); // Wait 2.5s before next project

      return () => clearTimeout(nextProjectTimeout);
    }
  }, [visibleLines, showCommand, isInitialized, currentProject.commands.length]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col justify-between p-4 sm:p-5 lg:p-6"
    >
      {/* Header */}
      <div className="build-header flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">
          Production Build Pipeline
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-success font-medium">
          <Zap className="w-3.5 h-3.5" />
          <span>Fast Delivery</span>
        </div>
      </div>

      {/* Terminal Window */}
      <div className="terminal-window flex-1 my-4 rounded-xl bg-[#0a0a0a] border border-border overflow-hidden">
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
          {/* Main npx create command */}
          {showCommand && (
            <div className="terminal-line space-y-0.5 animate-fade-in">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-primary">❯</span>
                <span className="text-accent">npx create {currentProject.name}</span>
              </div>
            </div>
          )}

          {/* Output lines */}
          {currentProject.commands.slice(0, visibleLines).map((cmd, i) => (
            <div key={`${currentProjectIndex}-${i}`} className="terminal-line space-y-0.5 animate-fade-in">
              {cmd.isComplete ? (
                <div className="text-success text-sm font-medium">{cmd.text}</div>
              ) : cmd.isCommand ? (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-primary">❯</span>
                  <span className="text-accent">{cmd.text}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-success ml-auto shrink-0" />
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-text-muted pl-4">{cmd.text}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-success ml-auto shrink-0" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="tech-stack flex items-center justify-between p-3 rounded-xl bg-surface border border-border">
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
      <div className="speed-indicator flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 mt-3">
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
