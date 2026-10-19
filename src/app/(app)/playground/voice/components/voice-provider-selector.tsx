"use client";

import { cn } from "@/lib/utils";
import type { VoiceProvider } from "../page";

interface VoiceProviderSelectorProps {
  selected: VoiceProvider;
  onSelect: (provider: VoiceProvider) => void;
  disabled?: boolean;
  className?: string;
}

const providerConfig: Record<
  VoiceProvider,
  {
    label: string;
    logo: string;
    color: string;
  }
> = {
  vapi: {
    label: "VAPI",
    logo: "/integrations/vapi.svg",
    color: "#10b981",
  },
  livekit: {
    label: "LiveKit",
    logo: "/integrations/livekit.svg",
    color: "#3b426d",
  },
};

export function VoiceProviderSelector({
  selected,
  onSelect,
  disabled = false,
  className,
}: VoiceProviderSelectorProps) {
  return (
    <div
      className={cn(
        "inline-flex rounded-lg border border-border bg-secondary p-0.5",
        disabled && "opacity-50",
        className
      )}
    >
      {(["vapi", "livekit"] as const).map((provider) => {
        const config = providerConfig[provider];
        const isActive = selected === provider;

        return (
          <button
            key={provider}
            onClick={() => !disabled && onSelect(provider)}
            disabled={disabled}
            title={`Switch to ${config.label}`}
            className={cn(
              "flex min-h-[44px] items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-paper text-ink shadow-sm"
                : "text-text-secondary hover:text-text-primary",
              disabled && "cursor-not-allowed"
            )}
          >
            <div
              className="h-6 w-24 transition-colors duration-200"
              style={{
                backgroundColor: isActive ? config.color : "#5e5c6e",
                maskImage: `url(${config.logo})`,
                maskSize: "contain",
                maskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskImage: `url(${config.logo})`,
                WebkitMaskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
              }}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
