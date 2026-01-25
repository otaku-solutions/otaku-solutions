"use client";

import { cn } from "@/lib/utils";
import { Phone, PhoneOff, Loader2, AlertCircle, CheckCircle } from "lucide-react";

export type CallState = "idle" | "connecting" | "ringing" | "connected" | "ended" | "error";

interface CallStatusProps {
  state: CallState;
  className?: string;
}

const stateConfig: Record<
  CallState,
  {
    label: string;
    icon: typeof Phone;
    color: string;
    bgColor: string;
    animate?: boolean;
  }
> = {
  idle: {
    label: "Ready",
    icon: Phone,
    color: "text-text-secondary",
    bgColor: "bg-surface",
  },
  connecting: {
    label: "Connecting...",
    icon: Loader2,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    animate: true,
  },
  ringing: {
    label: "Ringing...",
    icon: Phone,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    animate: true,
  },
  connected: {
    label: "Connected",
    icon: CheckCircle,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  ended: {
    label: "Call Ended",
    icon: PhoneOff,
    color: "text-text-secondary",
    bgColor: "bg-surface",
  },
  error: {
    label: "Error",
    icon: AlertCircle,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
};

export function CallStatus({ state, className }: CallStatusProps) {
  const config = stateConfig[state];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium",
        config.bgColor,
        config.color,
        className
      )}
    >
      <Icon
        className={cn("h-4 w-4", config.animate && "animate-spin")}
      />
      <span>{config.label}</span>
      {(state === "connected" || state === "ringing") && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
      )}
    </div>
  );
}
