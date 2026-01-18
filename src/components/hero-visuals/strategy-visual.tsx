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
import { useIsMobile } from "@/hooks/use-mobile";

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

// Mobile metrics for display
const mobileMetrics = [
  { label: "AI Audit", value: 92, color: "bg-primary" },
  { label: "Automation Audit", value: 87, color: "bg-accent" },
  { label: "Efficiency Gain", value: 78, color: "bg-success" },
];

// Mobile-specific visual - enhanced with multiple bars
function MobileStrategyVisual() {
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

    // Animate progress bars from 0 to their values
    const progressBars = containerRef.current.querySelectorAll(".progress-bar-fill");
    progressBars.forEach((bar, index) => {
      const targetWidth = bar.getAttribute("data-value") || "0";
      anime({
        targets: bar,
        width: [`0%`, `${targetWidth}%`],
        delay: 400 + (index * 100),
        duration: 600,
        easing: "easeOutCubic",
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
    >
      {/* Big stat */}
      <div className="animate-item text-5xl font-bold text-primary mb-1">+84%</div>
      <div className="animate-item text-sm text-text-muted mb-6">Avg. Improvement</div>

      {/* Multiple efficiency bars */}
      <div className="animate-item w-full max-w-[220px] space-y-3 mb-6">
        {mobileMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-text-primary font-medium">{metric.label}</span>
              <span className="text-text-primary font-bold">{metric.value}%</span>
            </div>
            <div className="h-2 rounded-full bg-surface border border-border overflow-hidden">
              <div
                className={cn("progress-bar-fill h-full rounded-full", metric.color)}
                data-value={metric.value}
                style={{ width: 0 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Process step dots */}
      <div className="animate-item flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-success" />
        <div className="w-3 h-3 rounded-full bg-success" />
        <div className="w-3 h-3 rounded-full bg-success" />
        <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
      </div>
      <div className="animate-item text-xs text-text-muted mt-2">Implementation in progress</div>
    </div>
  );
}

// Desktop visual - detailed strategy dashboard
function DesktopStrategyVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate section header
    const header = containerRef.current.querySelector(".section-header");
    anime({
      targets: header,
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate process flow steps
    const steps = containerRef.current.querySelectorAll(".process-step");
    anime({
      targets: steps,
      opacity: [0, 1],
      translateX: [-15, 0],
      delay: anime.stagger(80, { start: 100 }),
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate arrows
    const arrows = containerRef.current.querySelectorAll(".arrow-icon");
    anime({
      targets: arrows,
      opacity: [0, 1],
      delay: anime.stagger(80, { start: 200 }),
      duration: 300,
      easing: "easeOutCubic",
    });

    // Animate metrics section
    const metricsHeader = containerRef.current.querySelector(".metrics-header");
    anime({
      targets: metricsHeader,
      opacity: [0, 1],
      translateY: [10, 0],
      delay: 450,
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate metric bars
    const metricBars = containerRef.current.querySelectorAll(".metric-bar");
    anime({
      targets: metricBars,
      width: ["0%", "100%"],
      delay: anime.stagger(100, { start: 550 }),
      duration: 800,
      easing: "easeOutCubic",
    });

    // Animate checklist items
    const checkItems = containerRef.current.querySelectorAll(".check-item");
    anime({
      targets: checkItems,
      opacity: [0, 1],
      translateX: [-10, 0],
      delay: anime.stagger(80, { start: 750 }),
      duration: 400,
      easing: "easeOutCubic",
    });

    // Final completion signal on last checklist item
    const lastCheck = containerRef.current.querySelector(".check-item:last-child");
    anime({
      targets: lastCheck,
      scale: [0.95, 1],
      delay: 1100,
      duration: 450,
      easing: "easeOutBack",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col justify-between p-4 sm:p-5 lg:p-6"
    >
      {/* Process Flow */}
      <div className="space-y-2">
        <h3 className="section-header text-xs sm:text-sm font-semibold text-text-primary opacity-0">
          Strategic Process
        </h3>
        <div className="flex items-center gap-1 sm:gap-2">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.status === "active";
            const isCompleted = step.status === "completed";

            return (
              <div key={step.label} className="flex items-center gap-1 sm:gap-2 flex-1">
                <div
                  className={cn(
                    "process-step flex-1 p-2 sm:p-3 rounded-lg sm:rounded-xl border transition-all opacity-0",
                    isActive && "bg-primary/10 border-primary",
                    isCompleted && "bg-success/5 border-success/30",
                    !isActive && !isCompleted && "bg-surface border-border"
                  )}
                >
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div
                      className={cn(
                        "w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg flex items-center justify-center shrink-0",
                        isActive && "bg-primary/20",
                        isCompleted && "bg-success/20",
                        !isActive && !isCompleted && "bg-surface-light"
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-success" />
                      ) : (
                        <Icon
                          className={cn(
                            "w-3 h-3 sm:w-4 sm:h-4",
                            isActive && "text-primary",
                            !isActive && !isCompleted && "text-text-muted"
                          )}
                        />
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-[10px] sm:text-xs font-medium hidden sm:inline",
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
                  <ArrowRight className="arrow-icon w-3 h-3 sm:w-4 sm:h-4 text-border shrink-0 opacity-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics Comparison */}
      <div className="space-y-2 sm:space-y-3">
        <div className="metrics-header flex items-center justify-between opacity-0">
          <h3 className="text-xs sm:text-sm font-semibold text-text-primary">
            Performance Improvements
          </h3>
          <div className="flex items-center gap-1 text-[10px] sm:text-xs text-success font-medium">
            <TrendingUp className="w-3 h-3" />
            <span>+84% avg</span>
          </div>
        </div>

        {metrics.map((metric) => (
          <div key={metric.label} className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center justify-between text-[10px] sm:text-xs">
              <span className="text-text-primary font-medium">
                {metric.label}
              </span>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-text-muted hidden sm:inline">Before: {metric.before}%</span>
                <span className={cn("font-bold", metric.color)}>
                  {metric.after}%
                </span>
              </div>
            </div>
            <div className="relative h-6 sm:h-8 rounded-md sm:rounded-lg bg-surface border border-border overflow-hidden">
              {/* After bar (animated) */}
              <div
                className={cn("metric-bar absolute top-0 left-0 h-full", metric.bgColor)}
                style={{ width: `${metric.after}%` }}
              />
              {/* Value label */}
              <div className="absolute inset-0 flex items-center justify-end pr-2 sm:pr-3">
                <span className={cn("text-[10px] sm:text-xs font-bold", metric.color)}>
                  {metric.after}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strategic Checklist */}
      <div className="space-y-1.5 sm:space-y-2">
        <h3 className="text-xs sm:text-sm font-semibold text-text-primary">
          Strategic Deliverables
        </h3>
        <div className="space-y-1.5 sm:space-y-2">
          {checklist.map((item, index) => (
            <div
              key={index}
              className="check-item flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-md sm:rounded-lg bg-surface border border-border opacity-0"
            >
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-success shrink-0" />
              <span className="text-xs sm:text-sm text-text-secondary">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StrategyVisual() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <MobileStrategyVisual />;
  }

  return <DesktopStrategyVisual />;
}
