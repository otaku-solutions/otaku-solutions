"use client";

import { useMode, type ViewMode } from "@/contexts/mode-context";
import { cn } from "@/lib/utils";
import { BookOpen, Lightbulb, Wrench } from "lucide-react";

interface ModeSelectorProps {
  variant?: "full" | "compact" | "mini";
}

const modeConfig = {
  educate: {
    label: "Educate",
    icon: BookOpen,
  },
  consult: {
    label: "Consult",
    icon: Lightbulb,
  },
  build: {
    label: "Build",
    icon: Wrench,
  },
};

export function ModeSelector({ variant = "compact" }: ModeSelectorProps) {
  const { mode, setMode } = useMode();

  if (variant === "mini") {
    // Mini version: Just current mode indicator (for mobile)
    const Icon = modeConfig[mode].icon;
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0f0f0f] border border-[#1a1a1a]">
        <Icon className="w-3 h-3 text-white" />
        <span className="text-xs font-medium text-white capitalize">
          {mode}
        </span>
      </div>
    );
  }

  if (variant === "full") {
    // Full version: Minimal segmented control for hero
    return (
      <div className="inline-flex bg-[#0f0f0f] rounded-lg p-0.5 border border-[#1a1a1a]">
        {(["educate", "consult", "build"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setMode(item)}
            className={cn(
              "px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 capitalize min-h-[44px]",
              mode === item
                ? "bg-white text-black"
                : "text-[#a0a0a0] hover:text-white"
            )}
          >
            {item}
          </button>
        ))}
      </div>
    );
  }

  // Compact version: Minimal segmented control with icons (for nav)
  return (
    <div className="inline-flex bg-[#0f0f0f] rounded-lg p-0.5 border border-[#1a1a1a]">
      {(["educate", "consult", "build"] as const).map((item) => {
        const Icon = modeConfig[item].icon;
        const isActive = mode === item;

        return (
          <button
            key={item}
            onClick={() => setMode(item)}
            title={`Switch to ${item} mode`}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-all duration-200 min-h-[44px]",
              isActive
                ? "bg-white text-black"
                : "text-[#a0a0a0] hover:text-white"
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline capitalize">{item}</span>
          </button>
        );
      })}
    </div>
  );
}
