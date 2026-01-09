"use client";

import { cn } from "@/lib/utils";

interface RadialProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  title?: string;
  description?: string;
  className?: string;
  variant?: "primary" | "accent" | "success" | "warning";
}

const variantColors = {
  primary: "stroke-primary",
  accent: "stroke-accent",
  success: "stroke-success",
  warning: "stroke-warning",
};

export function RadialProgress({
  value,
  max = 100,
  size = 160,
  strokeWidth = 12,
  title,
  description,
  className,
  variant = "primary",
}: RadialProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-4 rounded-xl bg-surface border border-border",
        className
      )}
    >
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg
          className="transform -rotate-90"
          width={size}
          height={size}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
            className="stroke-surface-light"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            className={cn("transition-all duration-500", variantColors[variant])}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
            }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-text-primary">
            {Math.round(percentage)}%
          </span>
          {title && (
            <span className="text-xs text-text-muted mt-1">{title}</span>
          )}
        </div>
      </div>

      {description && (
        <p className="text-sm text-text-secondary mt-3 text-center">
          {description}
        </p>
      )}
    </div>
  );
}
