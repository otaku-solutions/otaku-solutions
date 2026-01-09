"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import anime from "animejs";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Metric } from "@/lib/demo-data/dashboard";

interface MetricCardProps {
  metric: Metric;
  animate?: boolean;
  className?: string;
}

export function MetricCard({ metric, animate = true, className }: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(animate ? 0 : metric.value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!animate || hasAnimated.current) return;
    hasAnimated.current = true;

    anime({
      targets: { val: 0 },
      val: metric.value,
      round: 1,
      easing: "easeOutExpo",
      duration: 1500,
      update: function (anim) {
        setDisplayValue(parseInt(anim.animations[0].currentValue));
      },
    });
  }, [animate, metric.value]);

  // Format value based on type
  const formattedValue = () => {
    const val = displayValue;
    if (metric.format === "currency") {
      return `${metric.prefix || "$"}${val.toLocaleString()}`;
    }
    if (metric.format === "percentage") {
      return `${val}%`;
    }
    return val.toLocaleString();
  };

  const isPositive = metric.trend > 0;

  // Generate sparkline heights once
  const sparklineHeights = useMemo(() =>
    Array.from({ length: 12 }, () => 20 + Math.random() * 80),
    []
  );

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-surface border border-border transition-all duration-300",
        "hover:border-border-light hover:shadow-lg hover:shadow-primary/5",
        className
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
          {metric.label}
        </span>
        <div
          className={cn(
            "flex items-center gap-0.5 text-xs font-medium",
            isPositive ? "text-success" : "text-destructive"
          )}
        >
          {isPositive ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{Math.abs(metric.trend).toFixed(1)}%</span>
        </div>
      </div>

      <div className="text-2xl font-bold text-text-primary">{formattedValue()}</div>

      {/* Mini sparkline placeholder */}
      <div className="mt-3 h-8 flex items-end gap-0.5">
        {sparklineHeights.map((height, i) => (
          <div
            key={i}
            className="flex-1 bg-primary/20 rounded-sm"
            style={{
              height: `${height}%`,
              opacity: 0.3 + (i / 12) * 0.7,
            }}
          />
        ))}
      </div>
    </div>
  );
}
