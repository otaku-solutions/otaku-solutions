"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import anime from "animejs";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

const AgentsDemo = dynamic(
  () => import("@/components/demos/agents/agents-demo").then((mod) => mod.AgentsDemo),
  {
    ssr: false,
    loading: () => (
      <div className="h-[600px] rounded-2xl bg-surface border border-border flex items-center justify-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    ),
  }
);

export default function AgentsDemoPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    anime({
      targets: containerRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100),
      duration: 600,
      easing: "easeOutExpo",
    });
  }, []);

  return (
    <section className="py-12">
      <Container ref={containerRef} className="max-w-5xl">
        {/* Back Link */}
        <Link
          href="/demos"
          className="animate-item opacity-0 inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Demos
        </Link>

        {/* Header */}
        <div className="animate-item opacity-0 mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            AI Agents Workspace
          </h1>
          <p className="text-text-secondary">
            Multi-agent collaboration demo with specialized AI assistants. Switch between
            threads, interact with different agents, and see how they hand off tasks to each other.
          </p>
        </div>

        {/* Demo */}
        <div className="animate-item opacity-0">
          <AgentsDemo />
        </div>

        {/* Info */}
        <div className="animate-item opacity-0 mt-8 p-6 rounded-2xl bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-3">
            About this demo
          </h3>
          <ul className="space-y-3 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success mt-2" />
              <span>
                <strong className="text-text-primary">Multi-agent system:</strong> Four
                specialized agents (Orchestrator, Research, Writing, Code) work together
                to handle different types of requests.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success mt-2" />
              <span>
                <strong className="text-text-primary">Intelligent routing:</strong> The
                Orchestrator automatically routes requests to the appropriate specialist,
                or you can mention agents directly with @name.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success mt-2" />
              <span>
                <strong className="text-text-primary">Agent handoffs:</strong> Agents
                can hand off conversations to specialists when needed, with visual
                indicators showing the transition.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success mt-2" />
              <span>
                <strong className="text-text-primary">Threaded conversations:</strong> Switch
                between different project threads, each with their own context and active
                agents.
              </span>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
