"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import anime from "animejs";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

const WorkflowDemo = dynamic(
  () => import("@/components/demos/workflow/workflow-demo").then((mod) => mod.WorkflowDemo),
  {
    ssr: false,
    loading: () => (
      <div className="h-[600px] rounded-2xl bg-surface border border-border flex items-center justify-center">
        <div className="text-text-muted">Loading workflow builder...</div>
      </div>
    ),
  }
);

export default function WorkflowDemoPage() {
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
      <Container ref={containerRef} className="max-w-6xl">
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
            Workflow Builder Demo
          </h1>
          <p className="text-text-secondary">
            Visual automation builder powered by React Flow. Drag nodes from the palette,
            connect them to create workflows, and simulate execution.
          </p>
        </div>

        {/* Demo */}
        <div className="animate-item opacity-0">
          <WorkflowDemo />
        </div>

        {/* Info */}
        <div className="animate-item opacity-0 mt-8 p-6 rounded-2xl bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-3">
            How to use this demo
          </h3>
          <ul className="grid md:grid-cols-2 gap-3 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
              <span>Click &quot;Templates&quot; to browse 5 pre-built workflow examples</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
              <span>Drag nodes from the left palette onto the canvas</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
              <span>Connect nodes by dragging from one handle to another</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
              <span>Click &quot;Execute&quot; to simulate workflow execution</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
              <span>Use mouse wheel to zoom, drag canvas to pan</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
              <span>Click reset to restore the default workflow</span>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
