"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import anime from "animejs";
import { Terminal as TerminalIcon, Zap, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { createTimeline } from "@/hooks/useAnime";
import { WorkflowCanvas } from "@/components/ui/workflow-canvas";
import { PageBackground } from "@/components/ui/page-background";
import { cn } from "@/lib/utils";

const _features = [
  "Autonomous Agent Architectures",
  "Mastra Workflow Orchestration",
  "Vector Database Integration",
  "Human-in-the-loop Systems",
];

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Dashboard State
  const [activeStep, setActiveStep] = useState<string>("start");
  const [logs, setLogs] = useState<Array<{ id: string; timestamp: string; level: string; message: string; source: string }>>([
    { id: "1", timestamp: "10:00:01", level: "info", message: "Kernel initialized", source: "SYSTEM" }
  ]);

  useEffect(() => {
    let stepIndex = 0;
    const steps = [
      { id: "start", msg: "Scanning operations...", source: "AUDITOR" },
      { id: "classify", msg: "Identified 14 automation vectors", source: "STRATEGIST" },
      { id: "router", msg: "Initializing Voice Agent cluster", source: "BUILDER" },
      { id: "research", msg: "Training Academy Cohort #04", source: "ACADEMY" },
      { id: "review", msg: "Deploying Custom Dashboard v2", source: "SOLUTIONS" },
      { id: "end", msg: "System optimized. ROI +420%", source: "SYSTEM", level: "success" }
    ];

    const interval = setInterval(() => {
      const step = steps[stepIndex];
      setActiveStep(step.id);
      const newLog = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        level: step.level || "info",
        message: step.msg,
        source: step.source
      };
      setLogs(prev => [...prev.slice(-6), newLog]);
      stepIndex = (stepIndex + 1) % steps.length;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const tl = createTimeline({ easing: "easeOutQuart" });

    tl.add({
      targets: badgeRef.current,
      opacity: [0, 1],
      translateY: [-10, 0],
      duration: 600 })
    .add({
      targets: titleRef.current?.querySelectorAll(".word"),
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(80),
      duration: 800 }, "-=400")
    .add({
      targets: subtitleRef.current,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600 }, "-=600")
    .add({
      targets: ".pillar-item",
      opacity: [0, 1],
      translateX: [-20, 0],
      delay: anime.stagger(100),
      duration: 500 }, "-=400")
    .add({
      targets: ".cta-button",
      opacity: [0, 1],
      scale: [0.95, 1],
      delay: anime.stagger(100),
      duration: 500 }, "-=300")
    .add({
      targets: ".visual-element",
      opacity: [0, 1],
      scale: [0.98, 1],
      duration: 1000 }, "-=800");
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-40">
        <PageBackground />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-16 xl:gap-24 items-start">
          
          {/* CONTENT COLUMN */}
          <div className="flex-1 space-y-12">
            {/* Status Badge */}
            <div ref={badgeRef} className="opacity-0 flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-none">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                </div>
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-primary uppercase">
                  Online Since
                </span>
              </div>
              <div className="h-[1px] w-12 bg-border" />
              <span className="text-[10px] font-mono text-text-muted tracking-widest uppercase">
                EST. 2020
              </span>
            </div>

            {/* Headline */}
            <h1
              ref={titleRef}
              className="text-6xl sm:text-7xl xl:text-[100px] font-black leading-[0.85] tracking-tighter uppercase"
            >
              <span className="word inline-block opacity-0">Upskill.</span><br />
              <span className="word inline-block opacity-0">Strategize.</span><br />
              <span className="word inline-block opacity-0 text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x">Build.</span>
            </h1>

            {/* Value Proposition */}
            <div className="space-y-6 max-w-xl">
              <p
                ref={subtitleRef}
                className="text-lg xl:text-xl text-text-secondary font-light leading-relaxed opacity-0"
              >
                The one-stop shop to master the modern AI stack. We turn manual operations into autonomous systems, helping your team move <span className="text-text-primary font-medium">10x faster</span>.
              </p>

              {/* Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "ACADEMY", desc: "Upskill Teams", icon: BookOpen },
                  { label: "STRATEGY", desc: "AI Audits", icon: Zap },
                  { label: "SOLUTIONS", desc: "Build Agents", icon: TerminalIcon },
                ].map((pillar) => (
                  <div key={pillar.label} className="pillar-item opacity-0 group p-4 border border-border dark:border-zinc-800/50 bg-surface dark:bg-zinc-900/20 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-default">
                    <pillar.icon className="w-4 h-4 text-primary/40 group-hover:text-primary mb-3 transition-colors" />
                    <div className="text-[10px] font-mono text-primary mb-1 tracking-widest">{pillar.label}</div>
                    <div className="text-xs text-text-muted group-hover:text-text-primary transition-colors uppercase font-medium">{pillar.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/individual/starter" className="cta-button opacity-0">
                <Button size="lg" className="rounded-none bg-primary hover:bg-primary/90 text-white font-mono tracking-widest px-8 h-14 w-full sm:w-auto text-sm border-r-4 border-b-4 border-accent">
                  Join free course
                </Button>
              </Link>
              <Link href="/#contact" className="cta-button opacity-0">
                <Button variant="outline" size="lg" className="rounded-none border-border dark:border-zinc-800 hover:border-primary text-text-secondary hover:text-text-primary font-mono tracking-widest px-8 h-14 w-full sm:w-auto text-sm">
                  Book a call
                </Button>
              </Link>
            </div>
          </div>

          {/* VISUAL COLUMN */}
          <div className="visual-element opacity-0 flex-1 w-full lg:max-w-[500px] xl:max-w-[600px] hidden lg:block self-stretch">
            <div className="relative h-full tech-border bg-surface/60 dark:bg-black/40 backdrop-blur-xl p-1 shadow-2xl flex flex-col">
              {/* Decorative Window UI */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-border dark:border-zinc-800/50">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-surface-light dark:bg-zinc-800" />
                  <div className="w-2 h-2 rounded-full bg-surface-light dark:bg-zinc-800" />
                  <div className="w-2 h-2 rounded-full bg-surface-light dark:bg-zinc-800" />
                </div>
                <div className="text-[9px] font-mono text-text-muted dark:text-zinc-600 tracking-[0.3em]">OTAKU_CORE_v2.0</div>
              </div>

              {/* Main Visual: Simulated Agent Activity */}
              <div className="p-4 space-y-4 flex-1 flex flex-col">
                <div className="flex-1 min-h-[400px] border border-border dark:border-zinc-800/30 bg-surface-light dark:bg-zinc-900/20 rounded-sm relative overflow-hidden">
                  <WorkflowCanvas activeStep={activeStep} />
                  <div className="absolute top-2 right-2 px-2 py-0.5 border border-primary/30 bg-primary/5 text-[8px] font-mono text-primary animate-pulse uppercase">
                    Execution_Mode
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-[9px] font-mono text-text-muted uppercase tracking-widest">Active_Threads</div>
                    <div className="h-1 bg-surface-light dark:bg-zinc-800 w-full overflow-hidden">
                      <div className="h-full bg-primary animate-[shimmer_2s_infinite]" style={{ width: '65%' }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-[9px] font-mono text-text-muted uppercase tracking-widest">Automation_ROI</div>
                    <div className="text-xl font-mono text-success tracking-tighter">+420%</div>
                  </div>
                </div>

                {/* Mini Terminal */}
                <div className="bg-surface dark:bg-zinc-950 p-3 font-mono text-[10px] border border-border dark:border-zinc-900">
                  <div className="flex items-center gap-2 mb-2 text-text-muted dark:text-zinc-600 border-b border-border dark:border-zinc-900 pb-2">
                    <TerminalIcon className="w-3 h-3" />
                    <span>PROCESS_LOGS</span>
                  </div>
                  <div className="space-y-1">
                    {logs.map((log) => (
                      <div key={log.id} className="flex gap-2 whitespace-nowrap overflow-hidden">
                        <span className="text-text-muted dark:text-zinc-600">[{log.timestamp}]</span>
                        <span className={cn(
                          log.level === 'success' ? 'text-success' : 'text-primary'
                        )}>[{log.source}]</span>
                        <span className="text-text-secondary dark:text-zinc-400 truncate">{log.message}</span>
                      </div>
                    ))}
                    <div className="animate-pulse inline-block w-1.5 h-3 bg-primary ml-1 align-middle" />
                  </div>
                </div>
              </div>

              {/* Corner Accents */}
              <div className="absolute -top-1 -left-1 w-4 h-4 border-l-2 border-t-2 border-primary" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-r-2 border-b-2 border-primary" />
            </div>
          </div>

        </div>
      </Container>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0"
      >
        <div className="flex flex-col items-center gap-2">
           <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest animate-pulse">Scroll</span>
           <div className="h-12 w-[1px] bg-gradient-to-b from-transparent via-primary to-transparent" />
        </div>
      </div>
    </section>
  );
}
