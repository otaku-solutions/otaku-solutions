"use client";

import { cn } from "@/lib/utils";
import { Clock, AlertTriangle } from "lucide-react";
import type { TimerState } from "@/hooks/useSessionTimer";

interface SessionTimerProps {
  formattedTime: string;
  timerState: TimerState;
  progress: number;
  isExpired: boolean;
  className?: string;
}

export function SessionTimer({
  formattedTime,
  timerState,
  progress,
  isExpired,
  className,
}: SessionTimerProps) {
  const stateStyles = {
    normal: {
      text: "text-success",
      bg: "bg-success",
      border: "border-success/30",
      glow: "",
    },
    warning: {
      text: "text-yellow-400",
      bg: "bg-yellow-400",
      border: "border-yellow-400/30",
      glow: "shadow-[0_0_12px_rgba(250,204,21,0.3)]",
    },
    urgent: {
      text: "text-red-400",
      bg: "bg-red-400",
      border: "border-red-400/30",
      glow: "shadow-[0_0_16px_rgba(248,113,113,0.4)]",
    },
  };

  const styles = stateStyles[timerState];

  if (isExpired) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30",
          className
        )}
      >
        <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />
        <span className="text-sm font-medium text-red-400">Session Expired</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg bg-surface border transition-all duration-300",
        styles.border,
        styles.glow,
        className
      )}
    >
      <Clock
        className={cn(
          "w-4 h-4 transition-colors",
          styles.text,
          timerState === "urgent" && "animate-pulse"
        )}
      />

      <div className="flex flex-col gap-1">
        <span
          className={cn(
            "text-sm font-mono font-semibold transition-colors",
            styles.text
          )}
        >
          {formattedTime}
        </span>

        {/* Progress bar */}
        <div className="w-20 h-1 rounded-full bg-surface-light overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-1000",
              styles.bg
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {timerState !== "normal" && (
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-wide",
            styles.text
          )}
        >
          {timerState === "warning" ? "Low Time" : "Ending Soon"}
        </span>
      )}
    </div>
  );
}

export default SessionTimer;
