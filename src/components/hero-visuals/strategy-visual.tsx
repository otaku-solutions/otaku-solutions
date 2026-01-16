"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import {
  Search,
  BarChart3,
  Map,
  Rocket,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProcessStep {
  label: string;
  icon: typeof Search;
  status: "completed" | "active" | "pending";
}

const processSteps: ProcessStep[] = [
  { label: "Audit", icon: Search, status: "completed" },
  { label: "Analysis", icon: BarChart3, status: "completed" },
  { label: "Roadmap", icon: Map, status: "active" },
  { label: "Implementation", icon: Rocket, status: "pending" },
];

const metrics = [
  {
    label: "Efficiency",
    before: 45,
    after: 89,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Cost Savings",
    before: 32,
    after: 78,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const checklist = [
  "Process documentation complete",
  "Tool stack optimized",
  "Automation opportunities identified",
  "ROI projections validated",
];

export function StrategyVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate process flow
    const steps = containerRef.current.querySelectorAll(".process-step");
    anime({
      targets: steps,
      opacity: [0, 1],
      translateX: [-30, 0],
      delay: anime.stagger(200, { start: 200 }),
      duration: 600,
      easing: "easeOutExpo",
    });

    // Animate arrows
    const arrows = containerRef.current.querySelectorAll(".arrow-icon");
    anime({
      targets: arrows,
      opacity: [0, 1],
      translateX: [-10, 0],
      delay: anime.stagger(200, { start: 400 }),
      duration: 400,
      easing: "easeOutQuad",
    });

    // Animate metrics with counter effect
    const metricBars = containerRef.current.querySelectorAll(".metric-bar");
    anime({
      targets: metricBars,
      width: ["0%", "100%"],
      delay: anime.stagger(150, { start: 1000 }),
      duration: 1200,
      easing: "easeOutExpo",
    });

    // Animate checklist items
    const checkItems = containerRef.current.querySelectorAll(".check-item");
    anime({
      targets: checkItems,
      opacity: [0, 1],
      translateX: [-20, 0],
      delay: anime.stagger(100, { start: 1400 }),
      duration: 500,
      easing: "easeOutQuad",
    });

    // Pulse animation for active step
    const activeStep = containerRef.current.querySelector(".active-step");
    anime({
      targets: activeStep,
      scale: [1, 1.05, 1],
      duration: 2000,
      delay: 1000,
      loop: true,
      easing: "easeInOutQuad",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col gap-6 p-6 lg:p-8"
    >
      {/* Process Flow */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-text-primary mb-4">
          Strategic Process
        </h3>
        <div className="flex items-center gap-2">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.status === "active";
            const isCompleted = step.status === "completed";

            return (
              <div key={step.label} className="flex items-center gap-2 flex-1">
                <div
                  className={cn(
                    "process-step opacity-0 flex-1 p-3 rounded-xl border transition-all",
                    isActive &&
                      "active-step bg-primary/10 border-primary shadow-lg shadow-primary/20",
                    isCompleted && "bg-success/5 border-success/30",
                    !isActive &&
                      !isCompleted &&
                      "bg-surface border-border opacity-50"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                        isActive && "bg-primary/20",
                        isCompleted && "bg-success/20",
                        !isActive && !isCompleted && "bg-surface-light"
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      ) : (
                        <Icon
                          className={cn(
                            "w-4 h-4",
                            isActive && "text-primary",
                            !isActive && !isCompleted && "text-text-muted"
                          )}
                        />
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium",
                        isActive && "text-primary",
                        isCompleted && "text-success",
                        !isActive && !isCompleted && "text-text-muted"
                      )}
                    >
                      {step.label}
                    </span>
                  </div>
                </div>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="arrow-icon opacity-0 w-4 h-4 text-border shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics Comparison */}
      <div className="space-y-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-text-primary">
            Performance Improvements
          </h3>
          <div className="flex items-center gap-1 text-xs text-success font-medium">
            <TrendingUp className="w-3 h-3" />
            <span>+84% avg</span>
          </div>
        </div>

        {metrics.map((metric) => (
          <div key={metric.label} className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-primary font-medium">
                {metric.label}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-text-muted">Before: {metric.before}%</span>
                <span className={cn("font-bold", metric.color)}>
                  After: {metric.after}%
                </span>
              </div>
            </div>
            <div className="relative h-8 rounded-lg bg-surface border border-border overflow-hidden">
              {/* Before bar */}
              <div
                className="absolute top-0 left-0 h-full bg-text-muted/20"
                style={{ width: `${metric.before}%` }}
              />
              {/* After bar (animated) */}
              <div
                className={cn("metric-bar absolute top-0 left-0 h-full", metric.bgColor)}
                style={{ width: `${metric.after}%` }}
              />
              {/* Value label */}
              <div className="absolute inset-0 flex items-center justify-end pr-3">
                <span className={cn("text-xs font-bold", metric.color)}>
                  {metric.after}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strategic Checklist */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-text-primary mb-3">
          Strategic Deliverables
        </h3>
        <div className="space-y-2">
          {checklist.map((item, index) => (
            <div
              key={index}
              className="check-item opacity-0 flex items-start gap-3 p-3 rounded-lg bg-surface border border-border hover:border-success/30 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <span className="text-sm text-text-secondary">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
