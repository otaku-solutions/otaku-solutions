"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Navigation } from "@/components/navigation";
import { Container } from "@/components/ui/container";
import { PlaygroundContainer } from "./components/playground-container";
import { AuthGuard } from "./components/auth-guard";
import { PlaygroundErrorBoundary } from "./components/error-boundary";

export default function PlaygroundPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    anime({
      targets: pageRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100),
      duration: 600,
      easing: "easeOutQuart",
    });
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-24 pb-8 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="text-center mb-8">
            <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-4">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-text-secondary">Interactive Demo</span>
            </div>

            <h1 className="animate-item opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              AI <span className="text-gradient">Playground</span>
            </h1>

            <p className="animate-item opacity-0 text-text-secondary max-w-2xl mx-auto">
              Experience our AI capabilities with a 15-minute demo session.
              Chat with different LLM providers and see MCP tools in action.
            </p>
          </div>
        </Container>
      </section>

      {/* Playground Section */}
      <section className="pb-16">
        <Container size="xl">
          <div className="animate-item opacity-0">
            <PlaygroundErrorBoundary>
              <AuthGuard>
                <PlaygroundContainer />
              </AuthGuard>
            </PlaygroundErrorBoundary>
          </div>
        </Container>
      </section>
    </div>
  );
}
