"use client";

import { cn } from "@/lib/utils";
import { Target, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ProgressCardProps {
  current: number;
  goal: number;
  percentage: number;
  daysRemaining: number;
  title?: string;
  className?: string;
}

export function ProgressCard({
  current,
  goal,
  percentage,
  daysRemaining,
  title = "Your target is incomplete",
  className,
}: ProgressCardProps) {
  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  return (
    <div
      className={cn(
        "p-5 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{title}</h3>
            <p className="text-sm text-text-muted">
              {formatCurrency(current)} of {formatCurrency(goal)}
            </p>
          </div>
        </div>
        <span className="text-2xl font-bold text-primary">{percentage}%</span>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <Progress value={percentage} className="h-2" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Clock className="w-4 h-4" />
          <span>{daysRemaining} days remaining</span>
        </div>
        <span className="text-sm font-medium text-text-primary">
          {formatCurrency(goal - current)} to go
        </span>
      </div>
    </div>
  );
}
