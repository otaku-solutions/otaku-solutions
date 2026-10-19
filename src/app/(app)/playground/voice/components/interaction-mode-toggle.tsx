"use client";

import { cn } from "@/lib/utils";
import { Globe, Phone } from "lucide-react";
import type { InteractionMode } from "../page";

interface InteractionModeToggleProps {
  selected: InteractionMode;
  onSelect: (mode: InteractionMode) => void;
  disabled?: boolean;
  className?: string;
}

const modeConfig: Record<
  InteractionMode,
  {
    label: string;
    icon: typeof Globe;
    description: string;
  }
> = {
  web: {
    label: "Web",
    icon: Globe,
    description: "Browser-based voice chat",
  },
  phone: {
    label: "Phone",
    icon: Phone,
    description: "Receive a phone call",
  },
};

export function InteractionModeToggle({
  selected,
  onSelect,
  disabled = false,
  className,
}: InteractionModeToggleProps) {
  return (
    <div
      className={cn(
        "inline-flex rounded-lg border border-border bg-secondary p-0.5",
        disabled && "opacity-50",
        className
      )}
    >
      {(["web", "phone"] as const).map((mode) => {
        const config = modeConfig[mode];
        const Icon = config.icon;
        const isActive = selected === mode;

        return (
          <button
            key={mode}
            onClick={() => !disabled && onSelect(mode)}
            disabled={disabled}
            title={config.description}
            className={cn(
              "flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2 text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-paper text-ink shadow-sm"
                : "text-text-secondary hover:text-text-primary",
              disabled && "cursor-not-allowed"
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{config.label}</span>
          </button>
        );
      })}
    </div>
  );
}
